<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Framework Multiagente de Trading Financeiro com LLM

> 🎉 **TradingAgents** foi lançado oficialmente! Recebemos inúmeras consultas sobre o trabalho e gostaríamos de expressar nosso agradecimento pelo entusiasmo da nossa comunidade.
>
> Por isso, decidimos abrir completamente o código-fonte do framework. Estamos ansiosos para construir projetos de grande impacto com vocês!

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#framework-tradingagents) | ⚡ [Instalação e CLI](#instalacao-e-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso do Pacote](#pacote-tradingagents) | 🤝 [Contribuição](#contribuicao) | 📄 [Citação](#citacao)

</div>

## Framework TradingAgents

TradingAgents é um framework de trading multiagente que espelha a dinâmica de empresas de trading do mundo real. Ao implantar agentes especializados baseados em LLM — desde analistas fundamentalistas, especialistas em sentimento e analistas técnicos, até traders e uma equipe de gestão de riscos —, a plataforma avalia de forma colaborativa as condições de mercado e fundamenta decisões de trading. Além disso, esses agentes realizam discussões dinâmicas para identificar a estratégia ideal.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> O framework TradingAgents foi projetado para fins de pesquisa. O desempenho de trading pode variar conforme diversos fatores, incluindo os modelos de linguagem base escolhidos, a temperatura do modelo, os períodos de negociação, a qualidade dos dados e outros fatores não determinísticos. [Não se destina a ser aconselhamento financeiro, de investimento ou de trading.](https://tauric.ai/disclaimer/)

Nosso framework decompõe tarefas complexas de trading em papéis especializados. Isso garante que o sistema alcance uma abordagem robusta e escalável para análise de mercado e tomada de decisão.

### Equipe de Analistas
- Analista Fundamentalista: Avalia as finanças e métricas de desempenho da empresa, identificando valores intrínsecos e potenciais sinais de alerta.
- Analista de Sentimento: Analisa mídias sociais e o sentimento público usando algoritmos de pontuação de sentimento para medir o humor do mercado no curto prazo.
- Analista de Notícias: Monitora notícias globais e indicadores macroeconômicos, interpretando o impacto dos eventos nas condições de mercado.
- Analista Técnico: Utiliza indicadores técnicos (como MACD e RSI) para detectar padrões de negociação e prever movimentos de preços.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipe de Pesquisa
- Composta por pesquisadores otimistas (bullish) e pessimistas (bearish) que avaliam criticamente os insights fornecidos pela Equipe de Analistas. Por meio de debates estruturados, eles equilibram os ganhos potenciais frente aos riscos inerentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente Trader
- Compila relatórios dos analistas e pesquisadores para tomar decisões de trading fundamentadas. Determina o momento e a magnitude das operações com base em insights abrangentes de mercado.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestão de Riscos e Gestor de Portfólio
- Avalia continuamente o risco do portfólio analisando a volatilidade do mercado, a liquidez e outros fatores de risco. A equipe de gestão de riscos avalia e ajusta estratégias de trading, fornecendo relatórios de avaliação ao Gestor de Portfólio para a decisão final.
- O Gestor de Portfólio aprova ou rejeita a proposta de transação. Se aprovada, a ordem é enviada para a exchange simulada e executada.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalação e CLI

### Instalação

Clone o TradingAgents:
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

Crie um ambiente virtual no seu gerenciador de ambientes favorito:
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

Instale as dependências:
```bash
pip install -r requirements.txt
```

### APIs Obrigatórias
Você também precisará da API da FMP para dados financeiros. Todo o nosso código foi implementado utilizando o plano gratuito.
Para acesso a LLMs, conecte-se com sua **conta OpenAI através do fluxo de login** (veja abaixo) em vez de fornecer uma chave `OPENAI_API_KEY`.
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

Por padrão, o framework usa a FMP para todos os dados financeiros. Se preferir usar a Finnhub, defina `financial_data_provider` como `finnhub` na sua configuração de execução.


### Autenticação e descoberta de modelos

Para usar a CLI, faça login no backend de autenticação (device-code OAuth).

- **Pré-requisitos**: possuir uma conta autorizada na API de destino. As URLs e credenciais padrão podem ser personalizadas por meio das variáveis de ambiente `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID` e `TRADINGAGENTS_SCOPE`.
- **Login**: execute `python -m cli.main login` (ou `tradingagents login` se instalado como pacote). O comando exibe a URL de verificação e abre o navegador (desative com `--open-browser False`).
- **Armazenamento de tokens**: o cliente persiste primeiro os tokens no **keyring do sistema**. Caso o keyring não esteja disponível, eles são armazenados em `~/.tradingagents/auth_tokens.json` com permissões restritas (`0600`).
- **Listar/escolher um modelo**: após o login, execute `python -m cli.main models list` para obter o catálogo (`models list`). A tabela exibe os provedores, os modelos disponíveis e suas capacidades para ajudar você a selecionar os modelos usados nas suas configurações.

#### Checklist de teste rápido

1. **Inicializar o ambiente**
   - Crie e ative um ambiente virtual (`conda` ou `venv`) e instale as dependências: `pip install -r requirements.txt`.
   - Exporte a chave `FMP_API_KEY` (ou configure `financial_data_provider=finnhub`). O acesso aos LLMs ocorre via **sua conta OpenAI conectada** com `python -m cli.main login`, sem chave `OPENAI_API_KEY`.

2. **Testar a autenticação device-code**
   - Execute `python -m cli.main login --open-browser False` para exibir a URL e o código de verificação.
   - Insira o código no navegador para autorizar a aplicação e verifique se o token foi armazenado corretamente (keyring ou `~/.tradingagents/auth_tokens.json`).

3. **Verificar a descoberta de modelos**
   - Execute `python -m cli.main models list` para exibir os provedores, modelos e capacidades acessíveis na sua sessão.
   - Opcional: use `python -m cli.main models list --provider openai` para filtrar caso vários backends estejam configurados.

4. **Teste ponta a ponta via CLI**
   - Execute `python -m cli.main` e siga a interface interativa (seleção do ticker, data, modelos obtidos na etapa anterior, profundidade da pesquisa, etc.).
   - Verifique se as chamadas de LLM utilizam corretamente a sessão de autenticação (sem solicitação explícita de chave de API se o login for válido).

5. **Testes automatizados (opcional)**
   - Execute `pytest -q` para rodar a suíte de testes unitários e de integração. Você pode simular chamadas de rede usando as variáveis de ambiente previstas nos testes, se necessário.


### Uso da CLI

Você também pode experimentar a CLI diretamente executando:
```bash
python -m cli.main
```
Uma tela será exibida onde você poderá selecionar os tickers desejados, data, LLMs, profundidade da pesquisa, etc.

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

## Pacote TradingAgents

### Detalhes de Implementação

Construímos o TradingAgents com LangGraph para garantir flexibilidade e modularidade. Utilizamos `o1-preview` e `gpt-4o` como nossos LLMs de raciocínio profundo e raciocínio rápido em nossos experimentos. No entanto, para fins de teste, recomendamos o uso de `o4-mini` e `gpt-4.1-mini` para economizar custos, já que nosso framework realiza **muitas** chamadas de API.

### Uso em Python

Para usar o TradingAgents no seu código, você pode importar o módulo `tradingagents` e inicializar um objeto `TradingAgentsGraph()`. A função `.propagate()` retornará uma decisão. Você pode executar `main.py`; aqui está também um exemplo rápido:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

Você também pode ajustar a configuração padrão para definir sua própria escolha de LLMs, rodadas de debate, etc.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> Para `online_tools`, recomendamos habilitá-las para experimentação, pois fornecem acesso a dados em tempo real. As ferramentas offline dos agentes dependem de dados em cache do nosso **Tauric TradingDB**, um conjunto de dados curado que usamos para backtesting. Estamos atualmente refinando esse conjunto de dados e planejamos lançá-lo em breve junto com nossos próximos projetos. Fique ligado!

Você pode consultar a lista completa de configurações em `tradingagents/default_config.py`.

## Contribuição

Damos as boas-vindas às contribuições da comunidade! Seja corrigindo um bug, melhorando a documentação ou sugerindo um novo recurso, sua contribuição ajuda a tornar este projeto melhor. Se você tem interesse nessa linha de pesquisa, considere juntar-se à nossa comunidade de pesquisa open source em IA financeira [Tauric Research](https://tauric.ai/).

### Executando Testes

Após instalar as dependências do pacote, você pode executar os testes unitários com:

```bash
pip install pytest
pytest
```

## Citação

Por favor, referencie nosso trabalho se você achar que o *TradingAgents* foi útil :)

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
