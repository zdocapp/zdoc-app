<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent: framework LLM multiagente

> Bifurcado de `TradingAgents` via `rwong2026/TradingAgents`, renomeado para `fixedincomeagent`.

## Novidades
- [2026-08] **FixedIncomeAgent v0.0.1** é um fork do TradingAgents ajustado, em vez disso, para o mercado de renda fixa e a análise de títulos. No momento, ele pode buscar dados do FRED e de outros mercados para determinar qual operação fazer para um prazo específico dos Treasuries dos EUA (2Y, 5Y, 10Y etc.). Além de assumir uma postura dovish/hawkish sobre um prazo, ele também pode sugerir operações de curva. O README e as imagens abaixo são em grande parte reproduzidos do TradingAgents e servem como marcadores de posição por enquanto.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Instalação e CLI](#installation-and-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso do pacote](#fixedincomeagent-package) | 🤝 [Contribuir](#contributing) | 📄 [Citação](#citation)

</div>


## Framework FixedIncomeAgent

O FixedIncomeAgent é baseado no TradingAgent da Tauric Research, um framework de trading multiagente que reproduz a dinâmica das firmas de trading do mundo real. Ao implantar agentes especializados movidos por LLM — de analistas fundamentalistas, especialistas em sentimento e analistas técnicos até o trader e a equipe de gestão de risco —, a plataforma avalia colaborativamente as condições de mercado e fundamenta as decisões de trading. Além disso, esses agentes participam de discussões dinâmicas para identificar a estratégia ideal.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> O framework foi projetado para fins de pesquisa. Não se destina a ser aconselhamento financeiro, de investimento ou de trading.

O framework decompõe tarefas complexas de trading em papéis especializados.

### A equipe de analistas de dados -
- Analista de política macro: 11 ferramentas de dados, reunindo evidências na data trade_date. As ferramentas incluem séries do FRED (cpi, core_pce, unemployment, fed_funds_rate), vintages point-in-time do ALFRED (sem antecipação de revisões), o nowcast de inflação do Fed de Cleveland, aluguéis residenciais, índice de veículos usados, pressão da cadeia de suprimentos, preços pagos do ISM e breakevens de inflação (5Y/10Y/5Y5Y).
- Analista técnico da curva: estuda a forma e o movimento dos rendimentos dos Treasuries ao longo dos vencimentos (juros curtos vs longos), reportando se a curva está inclinando ou achatando, quão extremos estão os níveis atuais em relação ao histórico e qual vencimento lidera o movimento.
- Analista dos discursos do Fed: lê o que os dirigentes do Fed dizem em discursos e depoimentos, pontua cada orador como hawkish ou dovish (dando mais peso ao presidente), verifica como os traders estão posicionados em futuros de títulos e conclui se o Fed tende a manter, cortar ou elevar os juros.
- Analista do calendário macro: mapeia os próximos eventos que podem mover os juros nas próximas semanas — relatórios de inflação e emprego, reuniões do Fed, leilões do Tesouro — sinalizando quais datas carregam mais risco com base na distância entre as expectativas e a última leitura.
- Renda fixa: pesquisador de rendimentos mais altos vs mais baixos (julgado pelo Direction Research Manager) + pesquisador de inclinação vs achatamento (julgado pelo Shape Research Manager).- Analista fundamentalista: avalia as finanças e as métricas de desempenho da empresa, identificando valores intrínsecos e possíveis sinais de alerta.

Esses analistas estão no caminho de ações e serão adaptados à renda fixa mais adiante:
- Analista de sentimento: agrega manchetes de notícias, StockTwits e conversas do Reddit em uma única leitura de sentimento para medir o humor do mercado no curto prazo.
- Analista de notícias: monitora notícias globais e indicadores macroeconômicos, interpretando o impacto dos eventos nas condições de mercado.
- Analista técnico: utiliza indicadores técnicos (como MACD e RSI) para detectar padrões de trading e prever movimentos de preços.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipe de pesquisadores
- Composta por pesquisadores altistas e baixistas que avaliam criticamente os insights fornecidos pela equipe de analistas. Por meio de debates estruturados, equilibram os ganhos potenciais contra os riscos inerentes.
- O urso dos títulos: argumenta que os rendimentos vão subir. Lê os quatro relatórios dos analistas, o histórico do debate e o último argumento do lado dos rendimentos mais baixos, e então debate de forma conversacional em cinco linhas: crescimento resiliente/emprego firme/demanda robusta, inflação persistente de moradia-serviços-salários, sinais hawkish do Fed, forte oferta do Tesouro reconstruindo o prêmio de prazo — e uma refutação direta expondo as fraquezas da tese dos rendimentos mais baixos.
- O touro dos títulos: defende a queda dos rendimentos por uma economia em desaceleração, inflação arrefecendo, uma virada dovish do Fed e compras de refúgio, enquanto refuta o lado dos rendimentos mais altos.
- O juiz de direção — pesa os dois casos de rendimento pelo mérito e emite um veredito de alta/queda/neutro por vencimento, que o debate de forma deve então respeitar.
- O defensor da inclinação — argumenta que os juros curtos cairão mais rápido que os longos (ou que os longos subirão mais rápido), usando apostas de afrouxamento do Fed, pressão de oferta na ponta longa e posicionamento na curva.
- O defensor do achatamento — argumenta que os juros curtos permanecerão altos ou subirão enquanto os longos caem por temores de desaceleração, usando manutenções hawkish do Fed e demanda de fuga para qualidade.
- O juiz de forma — transforma a briga entre inclinação e achatamento em um veredito de inclinar/achatar/inalterado por spread, verificado quanto à consistência com a decisão de direção já tomada.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente trader
- Compõe os relatórios dos analistas e pesquisadores para tomar decisões de trading informadas, determinando o momento e a magnitude das operações.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestão de risco e gestor de portfólio
- Avalia continuamente o risco do portfólio examinando a volatilidade do mercado, a liquidez e outros fatores de risco. A equipe de gestão de risco avalia e ajusta as estratégias de trading, fornecendo relatórios de avaliação ao gestor de portfólio para a decisão final.
- O gestor de portfólio aprova/rejeita a proposta de transação. Se aprovada, a ordem é enviada à bolsa simulada e executada.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalação e CLI

### Instalação

Clone o FixedIncomeAgent:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Crie um ambiente virtual no seu gerenciador de ambientes favorito:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Instale o pacote e suas dependências:
```bash
pip install .
```

### Docker

Alternativamente, execute com Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Para modelos locais com Ollama:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### APIs necessárias

O FixedIncomeAgent suporta vários provedores de LLM. Defina a chave de API do provedor escolhido:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para o Azure OpenAI, copie `.env.enterprise.example` para `.env.enterprise` e preencha suas credenciais.

Para o AWS Bedrock, instale o extra com `pip install ".[bedrock]"`, defina `llm_provider: "bedrock"`, configure as credenciais da AWS (variáveis de ambiente, `~/.aws/credentials` ou um papel IAM) e `AWS_DEFAULT_REGION`, e use um ID de modelo do Bedrock, por exemplo `us.anthropic.claude-opus-4-8-v1:0`.

Para modelos locais, configure o Ollama com `llm_provider: "ollama"`. O endpoint padrão é `http://localhost:11434/v1`; defina `OLLAMA_BASE_URL` para apontar para um `ollama-serve` remoto. Baixe modelos com `ollama pull <name>` e escolha "Custom model ID" na CLI para qualquer modelo não listado por padrão.

Para qualquer outro servidor compatível com OpenAI (vLLM, LM Studio, llama.cpp ou um relay próprio), use `llm_provider: "openai_compatible"` e defina o endpoint via `backend_url` (ou `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), por exemplo `http://localhost:8000/v1` para vLLM ou `http://localhost:1234/v1` para LM Studio. O modelo é o que o seu servidor servir. Nenhuma chave é necessária para servidores locais; defina `OPENAI_COMPATIBLE_API_KEY` quando o endpoint exigir uma.

Alternativamente, copie `.env.example` para `.env` e preencha suas chaves:
```bash
cp .env.example .env
```

### Uso da CLI

Inicie a CLI interativa:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
Você verá uma tela onde pode selecionar os tickers desejados, a data de análise, o provedor de LLM, a profundidade da pesquisa e mais.

### Mercados e tickers

O FixedIncomeAgent funciona com qualquer mercado coberto pelo Yahoo Finance, usando o ticker com sufixo da bolsa. A identidade da empresa e o benchmark de alfa são resolvidos automaticamente por mercado.

- Renda fixa: 
- EUA: `AAPL`, `SPY`
- Hong Kong: `0700.HK` · Tóquio: `7203.T` · Londres: `AZN.L`
- Índia: `RELIANCE.NS`, `.BO` · Canadá: `.TO` · Austrália: `.AX`
- Ações A da China: Xangai `.SS`, Shenzhen `.SZ` (por exemplo `600519.SS` para Kweichow Moutai)
- Cripto: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Uma interface aparecerá mostrando os resultados conforme são carregados, permitindo acompanhar o progresso do agente durante a execução.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Pacote FixedIncomeAgent

### Detalhes de implementação

A equipe da Tauric Research construiu o TradingAgent com LangGraph para garantir flexibilidade e modularidade. O framework suporta vários provedores de LLM: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, endpoints internacional e da China), GLM (Zhipu), MiniMax (global + China), OpenRouter, Ollama para modelos locais e Azure OpenAI para empresas.

### Uso em Python

Para usar o FixedIncomeAgent no seu código, você pode importar o módulo `fixedincomeagent` e inicializar um objeto `TradingAgentsGraph()`. A função `.propagate()` retorna uma decisão. Você pode executar `main.py`; aqui também vai um exemplo rápido:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Você também pode ajustar a configuração padrão para definir sua própria escolha de LLMs, rodadas de debate etc.

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulte `fixedincomeagent/default_config.py` para todas as opções de configuração.

## Persistência e recuperação

O FixedIncomeAgent persiste dois tipos de estado entre execuções.

### Log de decisões

O log de decisões está sempre ativo. Cada execução concluída acrescenta sua decisão a `~/.fixedincomeagent/memory/trading_memory.md`. Na próxima execução para o mesmo ticker, o FixedIncomeAgent busca o retorno realizado, gera uma reflexão de um parágrafo e injeta as decisões mais recentes do mesmo ticker, além de lições recentes entre tickers, no prompt do gestor de portfólio, para que cada análise carregue adiante o que funcionou e o que não funcionou.

Você pode sobrescrever o caminho com `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Retomada por checkpoint

A retomada por checkpoint é opcional via `--checkpoint`. Quando habilitada, o LangGraph salva o estado após cada nó, de modo que uma execução que falhou ou foi interrompida retoma do último passo bem-sucedido em vez de recomeçar. Em uma execução retomada, você verá `Resuming from step N for <TICKER> on <date>` nos logs; em uma nova execução, verá `Starting fresh`. Os checkpoints são apagados automaticamente após a conclusão bem-sucedida.

Os bancos SQLite por ticker ficam em `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (o diretório base pode ser alterado com `FIXEDINCOMEAGENT_CACHE_DIR`). Use `--clear-checkpoints` para redefinir todos antes de uma execução.

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## Reprodutibilidade

O FixedIncomeAgent é movido por LLM, então duas execuções do mesmo ticker e data podem diferir. Isso é esperado para uma ferramenta de pesquisa construída sobre modelos de linguagem, não um defeito. A variação vem de algumas fontes distintas, e ajuda separá-las.

A amostragem dos modelos de linguagem não é determinística. Mesmo com temperatura fixa, os provedores não garantem saídas idênticas byte a byte entre chamadas, e os modelos de raciocínio (a família GPT-5.x padrão e qualquer modelo em modo de pensamento) variam mais, porque seu raciocínio interno também é amostrado.

Os dados ao vivo mudam. Notícias, StockTwits e Reddit retornam conteúdos diferentes com o passar do tempo, então uma execução de hoje vê entradas diferentes de uma da semana passada, mesmo para a mesma data histórica de operação. Fixe a data de análise para manter fixa a janela de preços e indicadores, mas as fontes sociais e de notícias ainda refletem o "agora".

Para reduzir a variação, você pode baixar a temperatura de amostragem. Defina `temperature` na sua configuração (ou `FIXEDINCOMEAGENT_TEMPERATURE` no `.env`); valores mais baixos tornam mais repetíveis os modelos que a respeitam. Os modelos atualmente selecionados priorizam o raciocínio e em grande parte ignoram a temperatura, então, para uma reprodutibilidade mais rigorosa, use um modelo sem raciocínio, que você pode definir explicitamente pela opção Custom model ID.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

O que não varia mais: a identidade da empresa analisada é resolvida deterministicamente a partir do ticker antes de qualquer agente executar, e o analista de mercado fundamenta afirmações exatas de preços e indicadores em um snapshot de dados verificado. Relatos anteriores de "empresas diferentes" ou níveis de preços fabricados entre execuções são tratados por esses dois mecanismos.

Não há garantia de que os resultados do backtest coincidam com qualquer número publicado. Os retornos dependem do modelo, da temperatura, do intervalo de datas, da qualidade dos dados e da amostragem descrita acima. Trate o framework como um andaime de pesquisa para estudar análises multiagente, não como uma estratégia com retorno fixo e replicável.

## Contribuir

Contribuições são bem-vindas: correções de bugs, documentação e ideias de recursos; contribuições passadas são creditadas por versão em [`CHANGELOG.md`](CHANGELOG.md).

## Citação

Por favor, referencie nosso trabalho se o *FixedIncomeAgent* for útil para você :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```