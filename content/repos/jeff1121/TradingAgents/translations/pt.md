<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Framework Multiagente de Trading Financeiro com LLM

## Últimas novidades
- [2026-03] Lançamento do **TradingAgents v0.2.2**, adicionando suporte aos modelos GPT-5.4/Gemini 3.1/Claude 4.6, escala de avaliação de cinco níveis, OpenAI Responses API, Anthropic effort control e melhorias de estabilidade multiplataforma.
- [2026-02] Lançamento do **TradingAgents v0.2.0**, com suporte a múltiplos provedores de LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) e melhorias na arquitetura do sistema.
- [2026-01] Publicação do [relatório técnico](https://arxiv.org/abs/2509.11420) do **Trading-R1**; [Terminal](https://github.com/jeff1121/Trading-R1) previsto para breve.

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 O **TradingAgents** foi lançado oficialmente! Recebemos muitas perguntas sobre este projeto e agradecemos sinceramente à comunidade pelo apoio entusiasmado.
>
> Por isso, decidimos abrir completamente o código do framework. Esperamos construir projetos de grande impacto junto com vocês!

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [Instalação e CLI](#安裝與-cli) | 🎬 [Demonstração](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso do pacote](#tradingagents-套件) | 🤝 [Contribuir](#貢獻) | 📄 [Citação](#引用)

</div>

## Framework TradingAgents

O TradingAgents é um framework de trading multiagente que simula o funcionamento de empresas de trading reais. Ao implantar agentes especializados baseados em LLM — de analistas fundamentalistas, especialistas em sentimento de mercado e analistas técnicos a traders e equipes de gestão de risco — a plataforma avalia colaborativamente as condições do mercado e apoia as decisões de negociação. Além disso, esses agentes realizam discussões dinâmicas para identificar a estratégia ideal.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> O framework TradingAgents foi projetado exclusivamente para fins de pesquisa. O desempenho nas negociações pode variar de acordo com diversos fatores, incluindo os modelos de linguagem base escolhidos, o parâmetro de temperatura do modelo, o período de negociação, a qualidade dos dados e outras incertezas. [Este framework não constitui aconselhamento financeiro, de investimento ou de negociação.](https://tauric.ai/disclaimer/)

Nosso framework decompõe tarefas complexas de trading em funções especializadas, garantindo que o sistema realize análises de mercado e tomadas de decisão de maneira robusta e escalável.

### Equipe de Analistas
- Analista Fundamentalista: Avalia a saúde financeira e os indicadores de desempenho das empresas para identificar valor intrínseco e riscos potenciais.
- Analista de Sentimento: Analisa mídias sociais e o sentimento público usando algoritmos de pontuação de sentimento para captar o humor do mercado no curto prazo.
- Analista de Notícias: Monitora notícias globais e indicadores macroeconômicos para interpretar o impacto dos eventos nas condições de mercado.
- Analista Técnico: Utiliza indicadores técnicos (como MACD e RSI) para detectar padrões de negociação e prever movimentos de preços.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipe de Pesquisadores
- Composta por pesquisadores otimistas (bullish) e pessimistas (bearish) que avaliam criticamente os insights fornecidos pela equipe de analistas. Por meio de debates estruturados, equilibram ganhos potenciais e riscos inerentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente Trader
- Consolida os relatórios dos analistas e pesquisadores para tomar decisões de trading fundamentadas. Com base em uma visão abrangente do mercado, determina o momento e o volume das operações.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestão de Risco e Gestor de Portfólio
- Monitora continuamente o risco do portfólio avaliando volatilidade de mercado, liquidez e outros fatores de risco. A equipe de gestão de risco avalia e ajusta as estratégias de trading, submetendo um relatório de avaliação ao gestor de portfólio para a decisão final.
- O gestor de portfólio aprova ou rejeita as propostas de negociação. Uma vez aprovadas, as ordens são enviadas para a bolsa simulada e executadas.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalação e CLI

### Instalação

Clone o repositório TradingAgents:
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

Crie um ambiente virtual usando seu gerenciador de ambientes preferido e instale o pacote:

**Recomendado: usar uv (mais rápido)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**Ou usar conda**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### APIs necessárias

O TradingAgents oferece suporte a vários provedores de LLM. Configure as chaves de API dos provedores escolhidos:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para usar um modelo local, defina `llm_provider` como `"ollama"` nas configurações para utilizar o Ollama.

Como alternativa, copie `.env.example` para `.env` e preencha suas chaves:
```bash
cp .env.example .env
```

### Uso da CLI

Inicie a CLI interativa:
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
Você verá uma tela onde poderá escolher o ticker da ação desejada, a data de análise, o provedor de LLM, a profundidade da pesquisa e muito mais.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

A interface exibe resultados carregados em tempo real, permitindo acompanhar o progresso de execução dos agentes.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Pacote TradingAgents

### Detalhes de implementação

Construímos o TradingAgents com LangGraph para garantir flexibilidade e modularidade. O framework oferece suporte a múltiplos provedores de LLM: OpenAI, Google, Anthropic, xAI, OpenRouter e Ollama.

### Uso em Python

Para usar o TradingAgents no seu código, você pode importar o módulo `tradingagents` e inicializar um objeto `TradingAgentsGraph()`. A função `.propagate()` retornará o resultado da decisão. Você pode executar `main.py`; veja abaixo um exemplo simples:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Você também pode ajustar a configuração padrão para personalizar a escolha do LLM, o número de rodadas de debate e muito mais.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulte todas as opções de configuração em `tradingagents/default_config.py`.

## Contribuir

Contribuições da comunidade são muito bem-vindas! Seja corrigindo bugs, melhorando a documentação ou sugerindo novos recursos, sua participação torna este projeto ainda melhor. Se você se interessa por essa linha de pesquisa, junte-se à nossa comunidade aberta de pesquisa em IA financeira [Tauric Research](https://tauric.ai/).

## Citação

Se o *TradingAgents* for útil para você, cite nossa pesquisa :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
