<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents Repositório nº 1 do dia" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents: Rumo à pesquisa financeira agêntica</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents pesquisando uma pergunta no terminal" width="100%">
</p>

## Início rápido

**1. Obtenha uma chave de API**

- Crie sua conta em [Tauric Research](https://tauric.ai/signup).
- Gere sua [Tauric API key](https://tauric.ai/settings/api-keys).

**2. Instale**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

Ou via npm: `npm i -g @tauric/tradingagents`

**3. Execute**

```bash
tradingagents
```

Comece sua pesquisa financeira agêntica com a Tauric!

## Modelos

| Provedor                                        | Requisitos                                 |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | a respectiva chave de API                  |
| Modelos auto-hospedados (vLLM, Ollama)          | endereço do servidor e modelo              |
| Assinaturas de IA (ChatGPT)                     | `tradingagents login chatgpt`              |

Ao usar outro provedor, `/login` adiciona uma chave de API da Tauric para acessar documentos regulatórios, demonstrações financeiras e notícias. Consulte [docs/models.md](docs/models.md).

## Uso

Digite uma pergunta e pressione Enter. Cada número na resposta é marcado com sua fonte, seguido por uma lista numerada de fontes.

| Comando   | O que faz                                                              |
| --------- | ---------------------------------------------------------------------- |
| `/`       | Abre os comandos                                                       |
| `/model`  | Escolhe o modelo e o nível de raciocínio                               |
| `/resume` | Retoma uma sessão anterior                                             |
| `/export` | Salva a última resposta como relatório PDF ou a sessão em Markdown     |
| `/copy`   | Copia a última resposta                                                |
| `/help`   | Lista todos os comandos e atalhos                                      |

Shift+Tab alterna para o modo de planejamento, no qual o agente propõe primeiro um plano de pesquisa.

## Arquitetura

<p align="center">
  <img src="assets/taxonomy.svg" alt="O que o TradingAgents pode acionar: ferramentas do agente principal, ferramentas de dados e cálculo, agentes especializados e skills" width="100%">
</p>

## Agentes e skills

O agente principal planeja a pesquisa, lê o que a pergunta exige com suas ferramentas de dados e processa os números com suas ferramentas de cálculo. Para maior profundidade, aciona agentes especialistas, cada um em seu próprio contexto:

| Agente                  | Cobertura                                                                           |
| ----------------------- | ----------------------------------------------------------------------------------- |
| Pesquisa de Ações       | demonstrações financeiras, registros regulatórios, estimativas, valuation, estrutura acionária e notícias de uma empresa |
| Estratégia Macro        | crescimento, inflação, juros e curva de juros, crédito, setores e movimentos entre ativos |
| Pesquisa Quantitativa   | retornos, volatilidade, drawdowns, correlação e beta, indicadores técnicos          |
| Análise de Risco        | o que poderia fazer uma posição perder valor e quais sinais indicariam isso cedo    |

Para tipos conhecidos de pesquisa, ele segue um skill:

| Área      | Skills                                                                                      |
| --------- | ------------------------------------------------------------------------------------------- |
| Empresas  | resumo da empresa, prévia e revisão de resultados, revisão de registros, análise completa   |
| Valuation | DCF, valuation relativo, análise de cenários                                                |
| Mercados  | panorama macro, resumo de mercado, comparação de desempenho, revisão setorial, análise técnica |
| Risco     | revisão de portfólio, avaliação de risco, revisão de tese                                   |

Você pode adicionar seus próprios agentes e skills como arquivos Markdown ([docs/usage.md](docs/usage.md)). O TradingAgents pesquisa e responde; ele não executa negociações.

## Documentação

- [Instalação](docs/install.md): instalador, npm, arquivos de release e atualizações.
- [Uso](docs/usage.md): terminal, perguntas pontuais, sessões, agentes e skills, fontes, sincronização e limites.
- [Modelos](docs/models.md): provedores, chaves, raciocínio e servidores compatíveis com OpenAI.
- [Configuração](docs/configuration.md): arquivos e variáveis de ambiente.

Para relatar um problema ou abrir um pull request, consulte [CONTRIBUTING.md](CONTRIBUTING.md); para relatar uma falha de segurança, consulte [SECURITY.md](SECURITY.md).

## Citação

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## Licença

Apache-2.0. Consulte [LICENSE](LICENSE).
