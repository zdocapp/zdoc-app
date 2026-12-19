<div align="center">
  <h2><b>MarketOracle: Um modelo de fundação para a linguagem dos mercados financeiros (Edição aprimorada)</b></h2>
  <p><b>Publicado por: @klok123</b> | Inclui melhorias de configuração para Docker e PyPI</p>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/KlokTech"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://klok123.github.io/MarketOracle-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/klok123/MarketOracle/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/klok123/MarketOracle?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/stargazers"> 
<img src="https://img.shields.io/github/stars/klok123/MarketOracle?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/klok123/MarketOracle/network/members"> 
<img src="https://img.shields.io/github/forks/klok123/MarketOracle?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/klok123/MarketOracle?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/klok123/MarketOracle">Deutsch</a> | 
  <a href="https://zdoc.app/es/klok123/MarketOracle">Español</a> | 
  <a href="https://zdoc.app/fr/klok123/MarketOracle">Français</a> | 
  <a href="https://zdoc.app/ja/klok123/MarketOracle">日本語</a> | 
  <a href="https://zdoc.app/ko/klok123/MarketOracle">한국어</a> | 
  <a href="https://zdoc.app/pt/klok123/MarketOracle">Português</a> | 
  <a href="https://zdoc.app/ru/klok123/MarketOracle">Русский</a> | 
  <a href="https://zdoc.app/zh/klok123/MarketOracle">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> MarketOracle é o **primeiro modelo de fundação de código aberto** para candles financeiros (linhas K),
> treinado com dados de mais de **45 bolsas globais**.


</div>

## 📰 Novidades
*   🚩 **[2025.11.10]** O MarketOracle foi aceito na AAAI 2026.
*   🚩 **[2025.08.17]** Lançamos os scripts para ajuste fino (finetuning)! Confira-os para adaptar o MarketOracle às suas próprias tarefas.
*   🚩 **[2025.08.02]** Nosso artigo já está disponível no [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Introdução

**MarketOracle** é uma família de modelos de fundação somente decodificador, pré-treinados especificamente para a «linguagem» dos mercados financeiros — sequências de linhas K. Diferente dos TSFMs de propósito geral, o MarketOracle foi projetado para lidar com as características únicas e de alto ruído dos dados financeiros. Ele utiliza um novo framework em duas etapas:
1. Um tokenizador especializado quantiza primeiro dados contínuos e multidimensionais de linhas K (OHLCV) em **tokens discretos hierárquicos**.
2. Em seguida, um grande Transformer autorregressivo é pré-treinado sobre esses tokens, permitindo que atue como um modelo unificado para diversas tarefas quantitativas.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Demo ao vivo
Montamos uma demo ao vivo para visualizar os resultados de previsão do MarketOracle. A página web exibe uma previsão para o par de negociação **BTC/USDT** nas próximas 24 horas.

**👉 [Acesse a demo ao vivo aqui](https://klok123.github.io/MarketOracle-demo/)**

## 📦 Catálogo de modelos
Disponibilizamos uma família de modelos pré-treinados com diferentes capacidades para atender a variadas necessidades computacionais e de aplicação. Todos os modelos estão disponíveis no Hugging Face Hub.

| Modelo | Tokenizador | Comprimento de contexto | Parâmetros | Código aberto |
|--------------|---------------------------------------------------------------------------------| -------------- | ------ |---------------------------------------------------------------------------|
| MarketOracle-mini  | [MarketOracle-Tokenizer-2k](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-2k)     | 2048           | 4.1M   | ✅ [KlokTech/MarketOracle-mini](https://huggingface.co/KlokTech/MarketOracle-mini)  |
| MarketOracle-small | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 24.7M  | ✅ [KlokTech/MarketOracle-small](https://huggingface.co/KlokTech/MarketOracle-small) |
| MarketOracle-base  | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 102.3M | ✅ [KlokTech/MarketOracle-base](https://huggingface.co/KlokTech/MarketOracle-base)   |
| MarketOracle-large | [MarketOracle-Tokenizer-base](https://huggingface.co/KlokTech/MarketOracle-Tokenizer-base) | 512            | 499.2M | ❌                                                                         |


## 🚀 Primeiros passos

### Instalação

1. Instale o Python 3.10+ e em seguida instale as dependências:

```shell
pip install -r requirements.txt
```

### 📈 Fazendo previsões

Fazer previsões com o MarketOracle é simples usando a classe `MarketOraclePredictor`. Ela cuida do pré-processamento de dados, normalização, previsão e desnormalização, permitindo ir dos dados brutos às previsões em apenas algumas linhas de código.

**Observação importante**: O `max_context` para `MarketOracle-small` e `MarketOracle-base` é **512**. Esse é o comprimento máximo de sequência que o modelo consegue processar. Para desempenho ideal, recomenda-se que o comprimento dos dados de entrada (isto é, `lookback`) não exceda esse limite. O `MarketOraclePredictor` truncará automaticamente contextos mais longos.

Aqui está um guia passo a passo para fazer sua primeira previsão.

#### 1. Carregar o tokenizador e o modelo

Primeiro, carregue um modelo MarketOracle pré-treinado e seu respectivo tokenizador a partir do Hugging Face Hub.

```python
from model import MarketOracle, MarketOracleTokenizer, MarketOraclePredictor

# Load from Hugging Face Hub
tokenizer = MarketOracleTokenizer.from_pretrained("KlokTech/MarketOracle-Tokenizer-base")
model = MarketOracle.from_pretrained("KlokTech/MarketOracle-small")
```

#### 2. Instanciar o preditor

Crie uma instância de `MarketOraclePredictor`, passando o modelo, o tokenizador e o dispositivo desejado.

```python
# Initialize the predictor
predictor = MarketOraclePredictor(model, tokenizer, max_context=512)
```

#### 3. Preparar os dados de entrada

O método `predict` exige três entradas principais:
-   `df`: Um DataFrame do pandas com os dados históricos de linhas K. Deve incluir as colunas `['open', 'high', 'low', 'close']`. `volume` e `amount` são opcionais.
-   `x_timestamp`: Uma Series do pandas com os timestamps correspondentes aos dados históricos em `df`.
-   `y_timestamp`: Uma Series do pandas com os timestamps dos períodos futuros que você deseja prever.

```python
import pandas as pd

# Load your data
df = pd.read_csv("./data/XSHG_5min_600977.csv")
df['timestamps'] = pd.to_datetime(df['timestamps'])

# Define context window and prediction length
lookback = 400
pred_len = 120

# Prepare inputs for the predictor
x_df = df.loc[:lookback-1, ['open', 'high', 'low', 'close', 'volume', 'amount']]
x_timestamp = df.loc[:lookback-1, 'timestamps']
y_timestamp = df.loc[lookback:lookback+pred_len-1, 'timestamps']
```

#### 4. Gerar previsões

Chame o método `predict` para gerar previsões. Você pode controlar o processo de amostragem com parâmetros como `T`, `top_p` e `sample_count` para previsões probabilísticas.

```python
# Generate predictions
pred_df = predictor.predict(
    df=x_df,
    x_timestamp=x_timestamp,
    y_timestamp=y_timestamp,
    pred_len=pred_len,
    T=1.0,          # Temperature for sampling
    top_p=0.9,      # Nucleus sampling probability
    sample_count=1  # Number of forecast paths to generate and average
)

print("Forecasted Data Head:")
print(pred_df.head())
```

O método `predict` retorna um DataFrame do pandas contendo os valores previstos para `open`, `high`, `low`, `close`, `volume` e `amount`, indexado pelo `y_timestamp` fornecido.

Para processar várias séries temporais com eficiência, o MarketOracle oferece o método `predict_batch`, que possibilita previsões paralelas em múltiplos conjuntos de dados simultaneamente. Isso é especialmente útil quando você precisa prever vários ativos ou períodos de uma só vez.

```python
# Prepare multiple datasets for batch prediction
df_list = [df1, df2, df3]  # List of DataFrames
x_timestamp_list = [x_ts1, x_ts2, x_ts3]  # List of historical timestamps
y_timestamp_list = [y_ts1, y_ts2, y_ts3]  # List of future timestamps

# Generate batch predictions
pred_df_list = predictor.predict_batch(
    df_list=df_list,
    x_timestamp_list=x_timestamp_list,
    y_timestamp_list=y_timestamp_list,
    pred_len=pred_len,
    T=1.0,
    top_p=0.9,
    sample_count=1,
    verbose=True
)

# pred_df_list contains prediction results in the same order as input
for i, pred_df in enumerate(pred_df_list):
    print(f"Predictions for series {i}:")
    print(pred_df.head())
```

**Requisitos importantes para previsão em lote:**
- Todas as séries devem ter o mesmo comprimento histórico (janela de lookback)
- Todas as séries devem ter o mesmo comprimento de previsão (`pred_len`)
- Cada DataFrame deve conter as colunas obrigatórias: `['open', 'high', 'low', 'close']`
- As colunas `volume` e `amount` são opcionais e serão preenchidas com zeros se estiverem ausentes

O método `predict_batch` aproveita o paralelismo de GPU para processamento eficiente e lida automaticamente com a normalização e desnormalização de cada série de forma independente.

#### 5. Exemplo e visualização

Para um script completo e executável com carregamento de dados, previsão e geração de gráfico, consulte [`examples/prediction_example.py`](examples/prediction_example.py).

A execução desse script gerará um gráfico comparando os dados reais à previsão do modelo, semelhante ao mostrado abaixo:

<p align="center">
    <img src="figures/prediction_example.png" alt="Exemplo de previsão" align="center" width="600px" />
</p>

Além disso, fornecemos um script que realiza previsões sem dados de Volume e Amount em [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Ajuste fino nos seus próprios dados (Exemplo do mercado de ações A)

Fornecemos um pipeline completo para fazer ajuste fino do MarketOracle nos seus próprios conjuntos de dados. Como exemplo, demonstramos como usar o [Qlib](https://github.com/microsoft/qlib) para preparar dados do mercado chinês de ações A e realizar um backtest simples.

> **Aviso legal:** Este pipeline tem caráter demonstrativo para ilustrar o processo de ajuste fino. É um exemplo simplificado e não um sistema de negociação quantitativa pronto para produção. Uma estratégia quantitativa robusta requer técnicas mais sofisticadas, como otimização de portfólio e neutralização de fatores de risco, para alcançar alfa estável.

O processo de ajuste fino é dividido em quatro etapas principais:

1.  **Configuração**: Definir caminhos e hiperparâmetros.
2.  **Preparação de dados**: Processar e dividir seus dados usando o Qlib.
3.  **Ajuste fino do modelo**: Ajustar os modelos Tokenizer e Predictor.
4.  **Backtesting**: Avaliar o desempenho do modelo ajustado.

### Pré-requisitos

1.  Primeiro, certifique-se de ter todas as dependências de `requirements.txt` instaladas.
2.  Este pipeline depende do `qlib`. Instale-o:
    ```shell
      pip install pyqlib
    ```
3.  Você precisará preparar seus dados do Qlib. Siga o [guia oficial do Qlib](https://github.com/microsoft/qlib) para baixar e configurar os dados localmente. Os scripts de exemplo assumem dados de frequência diária.

### Passo 1: Configurar seu experimento

Todas as configurações de dados, treinamento e caminhos de modelos estão centralizadas em `finetune/config.py`. Antes de executar qualquer script, **modifique os caminhos a seguir** de acordo com seu ambiente:

*   `qlib_data_path`: Caminho para o diretório local de dados do Qlib.
*   `dataset_path`: Diretório onde serão salvos os arquivos pickle processados de treino/validação/teste.
*   `save_path`: Diretório base para salvar os checkpoints dos modelos.
*   `backtest_result_path`: Diretório para salvar os resultados do backtesting.
*   `pretrained_tokenizer_path` e `pretrained_predictor_path`: Caminhos para os modelos pré-treinados iniciais (podem ser caminhos locais ou nomes de modelos no Hugging Face).

Você também pode ajustar outros parâmetros como `instrument`, `train_time_range`, `epochs` e `batch_size` conforme sua tarefa. Se não utilizar o [Comet.ml](https://www.comet.com/), defina `use_comet = False`.

### Passo 2: Preparar o conjunto de dados

Execute o script de pré-processamento de dados. Ele carregará os dados brutos de mercado do seu diretório Qlib, os processará, dividirá em conjuntos de treino, validação e teste e os salvará como arquivos pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Após a execução, você encontrará `train_data.pkl`, `val_data.pkl` e `test_data.pkl` no diretório especificado por `dataset_path` na sua configuração.

### Passo 3: Executar o ajuste fino

O processo de ajuste fino consiste em duas etapas: ajustar primeiro o tokenizador e depois o preditor. Ambos os scripts de treinamento são projetados para treinamento multi-GPU com `torchrun`.

#### 3.1 Ajustar o tokenizador

Esta etapa adapta o tokenizador à distribuição de dados do seu domínio específico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

O melhor checkpoint do tokenizador será salvo no caminho configurado em `config.py` (derivado de `save_path` e `tokenizer_save_folder_name`).

#### 3.2 Ajustar o preditor

Esta etapa ajusta o modelo principal MarketOracle para a tarefa de previsão.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

O melhor checkpoint do preditor será salvo no caminho configurado em `config.py`.

### Passo 4: Avaliar com backtesting

Por fim, execute o script de backtesting para avaliar seu modelo ajustado. Este script carrega os modelos, realiza inferência no conjunto de teste, gera sinais de previsão (por exemplo, variação de preço prevista) e executa um backtest simples de estratégia top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

O script exibirá uma análise detalhada de desempenho no console e gerará um gráfico mostrando as curvas de retorno acumulado da sua estratégia em comparação com o benchmark, semelhante ao mostrado abaixo:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Exemplo de backtest" align="center" width="700px" />
</p>

### 💡 Da demo para a produção: Considerações importantes

*   **Sinais brutos vs. alfa puro**: Os sinais gerados pelo modelo nesta demo são previsões brutas. Em um fluxo quantitativo real, esses sinais normalmente alimentam um modelo de otimização de portfólio, que aplica restrições para neutralizar a exposição a fatores de risco comuns (como beta de mercado e fatores de estilo como tamanho e valor), isolando o **«alfa puro»** e aumentando a robustez da estratégia.
*   **Manipulação de dados**: O `QlibDataset` fornecido é um exemplo. Para diferentes fontes ou formatos de dados, será necessário adaptar a lógica de carregamento e pré-processamento.
*   **Complexidade de estratégia e backtesting**: A estratégia top-K simples usada aqui é um ponto de partida básico. Estratégias em produção costumam incorporar lógica mais complexa para construção de portfólio, dimensionamento dinâmico de posições e gestão de risco (como regras de stop-loss/take-profit). Além disso, um backtest de alta fidelidade deve modelar meticulosamente custos de transação, slippage e impacto de mercado para estimar com mais precisão o desempenho real.

> **📝 Comentários gerados por IA**: Observe que muitos dos comentários de código no diretório `finetune/` foram gerados por um assistente de IA (Gemini 2.5 Pro) com fins explicativos. Embora busquem ajudar, podem conter imprecisões. Recomendamos considerar o próprio código como a fonte definitiva da lógica.

## 📖 Citação

Se você usar o MarketOracle em sua pesquisa, agradecemos a citação ao nosso [artigo](https://arxiv.org/abs/2508.02739):

```
@misc{shi2025marketoracle,
      title={MarketOracle: A Foundation Model for the Language of Financial Markets}, 
      author={klok123 and klok123 and klok123 and klok123 and klok123 and klok123 and klok123},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Licença
Este projeto está licenciado sob a [Licença MIT](./LICENSE).
