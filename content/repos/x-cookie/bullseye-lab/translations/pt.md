<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: Framework multiagente com LLM para trading financeiro


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## Novidades
- [2026-03] **Bullseye v0.2.3** lançado com suporte multilíngue, modelos da família GPT-5.4, catálogo unificado de modelos, fidelidade de datas no backtesting e suporte a proxy.
- [2026-03] **Bullseye v0.2.2** lançado com cobertura dos modelos GPT-5.4/Gemini 3.1/Claude 4.6, escala de classificação de cinco níveis, OpenAI Responses API, controle de esforço da Anthropic e estabilidade multiplataforma.
- [2026-02] **Bullseye v0.2.0** lançado com suporte a múltiplos provedores de LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) e arquitetura de sistema aprimorada.
- [2026-01] **Trading-R1** Terminal previsto para ser lançado em breve.


> 🎉 **Bullseye** lançado oficialmente! Recebemos inúmeras consultas sobre este trabalho e gostaríamos de agradecer pelo entusiasmo da nossa comunidade.
>
> Por isso, decidimos disponibilizar o framework totalmente em código aberto. Esperamos construir projetos de grande impacto com vocês!

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [Instalação e CLI](#installation-and-cli) | 📦 [Uso do pacote](#bullseye-package) | 🤝 [Contribuir](#contributing) | 📄 [Citação](#citation)

</div>

## Framework Bullseye

Bullseye é um framework de trading multiagente que espelha a dinâmica das empresas de trading do mundo real. Ao implantar agentes especializados baseados em LLM — desde analistas fundamentalistas, especialistas em sentimento e analistas técnicos até o trader e a equipe de gestão de riscos — a plataforma avalia colaborativamente as condições de mercado e fundamenta decisões de trading. Além disso, esses agentes participam de discussões dinâmicas para identificar a estratégia ideal.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## Recursos

- **Arquitetura multiagente**: Agentes LLM especializados (analistas fundamentalistas, de sentimento, de notícias e técnicos) colaboram como uma firma de trading real
- **Debates Bull vs. Bear**: Pesquisadores otimistas e pessimistas realizam rodadas adversariais estruturadas antes de qualquer decisão de operação
- **Suporte a múltiplos provedores de LLM**: Conecte OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter ou modelos locais Ollama — troque com uma linha de configuração
- **Roteamento LLM de dupla velocidade**: Atribua um `deep_think_llm` poderoso para raciocínio complexo e um `quick_think_llm` mais leve para tarefas rápidas — equilibrando qualidade e custo
- **Fornecedores de dados flexíveis**: Alterne entre `yfinance` e Alpha Vantage por categoria de dados (fundamentos, notícias, indicadores técnicos) sem alterar o código
- **Motor de backtesting**: Reproduza decisões contra dados históricos de mercado com fidelidade exata de datas via integração com Backtrader
- **CLI e TUI interativas**: Interface de terminal rica permite selecionar tickers, datas, provedor de LLM e profundidade de pesquisa de forma interativa
- **Camada de gestão de riscos**: Equipe dedicada de riscos avalia volatilidade e liquidez antes que um Gestor de Portfólio dê a aprovação final da operação
- **Suporte a Docker e Ollama**: Execute totalmente em contêineres, com um perfil Ollama dedicado para operação 100% local e offline
- **Suporte a provedores corporativos**: Azure OpenAI e AWS Bedrock via configuração `.env.enterprise`
- **Nível de pesquisa e citável**: Baseado em artigo arXiv revisado por pares (2412.20138) com código-fonte totalmente aberto

> O framework Bullseye foi desenvolvido para fins de pesquisa. O desempenho de trading pode variar de acordo com muitos fatores, incluindo os modelos de linguagem escolhidos, a temperatura do modelo, os períodos de negociação, a qualidade dos dados e outros fatores não determinísticos. [Não se destina a ser aconselhamento financeiro, de investimento ou de trading.](https://cookie-may.ai/disclaimer/)

Nosso framework decompõe tarefas complexas de trading em papéis especializados. Isso garante que o sistema alcance uma abordagem robusta e escalável para análise de mercado e tomada de decisões.

### Equipe de Analistas
- Analista Fundamentalista: Avalia finanças e métricas de desempenho das empresas, identificando valores intrínsecos e possíveis sinais de alerta.
- Analista de Sentimento: Analisa mídias sociais e o sentimento público usando algoritmos de pontuação de sentimento para medir o humor do mercado no curto prazo.
- Analista de Notícias: Monitora notícias globais e indicadores macroeconômicos, interpretando o impacto dos eventos nas condições de mercado.
- Analista Técnico: Utiliza indicadores técnicos (como MACD e RSI) para detectar padrões de negociação e prever movimentos de preços.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipe de Pesquisadores
- Composta por pesquisadores otimistas (bullish) e pessimistas (bearish) que avaliam criticamente os insights fornecidos pela Equipe de Analistas. Por meio de debates estruturados, equilibram ganhos potenciais contra riscos inerentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente Trader
- Consolida relatórios dos analistas e pesquisadores para tomar decisões de trading fundamentadas. Ele determina o momento e a magnitude das operações com base em insights abrangentes de mercado.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestão de Riscos e Gestor de Portfólio
- Avalia continuamente o risco do portfólio analisando volatilidade de mercado, liquidez e outros fatores de risco. A equipe de gestão de riscos avalia e ajusta estratégias de trading, fornecendo relatórios de avaliação ao Gestor de Portfólio para a decisão final.
- O Gestor de Portfólio aprova ou rejeita a proposta de transação. Se aprovada, a ordem é enviada à bolsa simulada e executada.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalação e CLI

### Instalação

Clone o Bullseye:
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

Crie um ambiente virtual no gerenciador de ambientes de sua preferência:
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

Instale o pacote e suas dependências:
```bash
pip install .
```

### Docker

Como alternativa, execute com Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Para modelos locais com Ollama:
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### APIs necessárias

O Bullseye oferece suporte a múltiplos provedores de LLM. Defina a chave de API para o provedor escolhido:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para provedores corporativos (ex.: Azure OpenAI, AWS Bedrock), copie `.env.enterprise.example` para `.env.enterprise` e preencha suas credenciais.

Para modelos locais, configure o Ollama com `llm_provider: "ollama"` na sua configuração.

Como alternativa, copie `.env.example` para `.env` e preencha suas chaves:
```bash
cp .env.example .env
```

### Uso da CLI

Inicie a CLI interativa:
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
Você verá uma tela onde poderá selecionar os tickers desejados, data de análise, provedor de LLM, profundidade de pesquisa e muito mais.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Uma interface aparecerá exibindo os resultados conforme são carregados, permitindo acompanhar o progresso do agente durante a execução.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Pacote Bullseye

### Detalhes de implementação

Construímos o Bullseye com LangGraph para garantir flexibilidade e modularidade. O framework suporta múltiplos provedores de LLM: OpenAI, Google, Anthropic, xAI, OpenRouter e Ollama.

### Uso em Python

Para usar o Bullseye dentro do seu código, você pode importar o módulo `bullseye` e inicializar um objeto `BullseyeGraph()`. A função `.propagate()` retornará uma decisão. Você pode executar `main.py`; aqui está também um exemplo rápido:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Você também pode ajustar a configuração padrão para definir sua própria escolha de LLMs, rodadas de debate, etc.:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulte `bullseye/default_config.py` para todas as opções de configuração.

## Contribuir

Acolhemos contribuições da comunidade! Seja corrigindo um bug, melhorando a documentação ou sugerindo um novo recurso, sua contribuição ajuda a tornar este projeto melhor. Se você se interessa por essa linha de pesquisa, considere juntar-se à nossa comunidade open-source de pesquisa em IA financeira [cookie-may](https://cookie-may.ai/).

## Citação

Por favor, referencie nosso trabalho se *Bullseye* lhe for útil :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
