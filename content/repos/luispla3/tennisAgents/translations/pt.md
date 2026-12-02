<div align="center">
  <!-- Language translations -->
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=zh">中文</a>
</div>

---

# TennisAgents: Framework de apostas LLM multiagente 

## Framework TennisAgents

O TennisAgents é um framework de apostas multiagente que espelha a dinâmica das equipes profissionais de análise esportiva. Ao implantar agentes especializados baseados em LLM — desde analistas de desempenho de jogadores, especialistas meteorológicos, especialistas em odds e analistas de notícias até debatedores de gestão de risco —, a plataforma avalia colaborativamente as condições das partidas e orienta decisões de apostas. Além disso, esses agentes realizam discussões dinâmicas para identificar a estratégia de apostas ideal.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> O framework TennisAgents foi projetado para fins de pesquisa. O desempenho nas apostas pode variar com base em muitos fatores, incluindo os modelos de linguagem escolhidos, a temperatura do modelo, os períodos de análise, a qualidade dos dados e outros fatores não determinísticos. [Não se destina a aconselhamento financeiro, de investimento ou de apostas.]

Nosso framework decompõe análises complexas de partidas de tênis em papéis especializados. Isso garante que o sistema alcance uma abordagem robusta e escalável para análise de partidas e tomada de decisão em apostas.

### Equipe de analistas
- **Analista de jogadores (Players Analyst)**: Avalia estatísticas dos jogadores, histórico de confrontos diretos, fase atual e encaixes de estilo de jogo para medir vantagens competitivas.
- **Analista de notícias (News Analyst)**: Monitora notícias de tênis, relatórios de lesões e anúncios de jogadores para avaliar o impacto potencial nos resultados das partidas.
- **Analista de odds (Odds Analyst)**: Analisa movimentações do mercado de apostas, oportunidades de valor e sentimento de mercado para identificar posições lucrativas.
- **Analista de torneios (Tournament Analyst)**: Avalia fatores específicos do torneio, como tipo de piso, altitude, premiação e padrões históricos de desempenho.
- **Analista meteorológico (Weather Analyst)**: Avalia condições climáticas, interações com a superfície da quadra e seu impacto sobre diferentes estilos de jogo.
- **Analista de mídias sociais (Social Media Analyst)**: Analisa o sentimento nas redes sociais, engajamento dos fãs e percepção pública para medir fatores de momento e confiança.

### Equipe de gestão de risco
- **Debatedor conservador (Conservative Debator)**: Defende abordagens de apostas cautelosas, enfatizando a preservação de capital e resultados de alta probabilidade.
- **Debatedor agressivo (Aggressive Debator)**: Impulsiona oportunidades de apostas de maior risco e maior retorno quando a análise sustenta jogadas de forte convicção.
- **Debatedor de odds (Odds Debator)**: Foca em cálculos matemáticos de valor esperado e métricas de lucratividade no longo prazo.
- **Debatedor neutro (Neutral Debator)**: Fornece perspectivas equilibradas e media diferentes abordagens de risco para encontrar estratégias ideais.

### Agente gestor (Manager Agent)
- Sintetiza os relatórios de todos os analistas e debatedores de gestão de risco para tomar as decisões finais de aposta. Ele determina o valor, o tipo e o momento da aposta com base em uma análise abrangente da partida e na avaliação de risco.

## Instalação e CLI

### Instalação

Clone o TennisAgents:
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

Crie um ambiente virtual:
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

Instale as dependências:
```bash
pip install -r requirements.txt
```

### APIs necessárias

Você precisará da API da OpenAI para todos os agentes:
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

Ou crie um arquivo:
```
.env
```

### Uso da CLI

Você pode experimentar a CLI diretamente executando:
```bash
python -m cli.main
```

A CLI guiará você na seleção de:
- Jogadores da partida
- Nome do torneio
- Data da partida

## Pacote TennisAgents

### Detalhes de implementação

Construímos o TennisAgents com uma arquitetura modular para garantir flexibilidade e escalabilidade. O framework utiliza modelos LLM avançados para os processos de análise e tomada de decisão.

### Uso em Python

Para usar o TennisAgents no seu código:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

ta = TennisAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# Analyze a tennis match
player1 = "Alexander Zverev"
player2 = "Alexei Popyrin"
match_date = "2025-08-05"

_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

Você também pode personalizar a configuração:

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "o4-mini"
config["quick_think_llm"] = "gpt-4o-mini"
config["max_debate_rounds"] = 3

# Initialize with custom config
ta = TennisAgentsGraph(debug=True, config=config)

# Analyze match
_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

## Pré-visualização

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## Contribuindo

Damos as boas-vindas às contribuições da comunidade de tênis e IA! Seja melhorando algoritmos de análise, adicionando novas fontes de dados ou aprimorando o sistema de gestão de risco, sua contribuição ajuda a tornar este projeto ainda melhor.
