<div align="center">
  <h2><b>Kronos: Um Modelo de Fundação para a Linguagem dos Mercados Financeiros</b></h2>
</div>


<div align="center">

</a> 
<a href="https://huggingface.co/NeoQuasar"> 
<img src="https://img.shields.io/badge/🤗-Hugging_Face-yellow" alt="Hugging Face"> 
</a> 
<a href="https://shiyu-coder.github.io/Kronos-demo/"> <img src="https://img.shields.io/badge/🚀-Live_Demo-brightgreen" alt="Live Demo"> </a>
<a href="https://github.com/shiyu-coder/Kronos/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/shiyu-coder/Kronos?color=blue" alt="Last Commit"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/stargazers"> 
<img src="https://img.shields.io/github/stars/shiyu-coder/Kronos?color=lightblue" alt="GitHub Stars"> 
</a> 
<a href="https://github.com/shiyu-coder/Kronos/network/members"> 
<img src="https://img.shields.io/github/forks/shiyu-coder/Kronos?color=yellow" alt="GitHub Forks"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/shiyu-coder/Kronos?color=green" alt="License"> 
</a>

</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/shiyu-coder/Kronos">Deutsch</a> | 
  <a href="https://zdoc.app/es/shiyu-coder/Kronos">Español</a> | 
  <a href="https://zdoc.app/fr/shiyu-coder/Kronos">Français</a> | 
  <a href="https://zdoc.app/ja/shiyu-coder/Kronos">日本語</a> | 
  <a href="https://zdoc.app/ko/shiyu-coder/Kronos">한국어</a> | 
  <a href="https://zdoc.app/pt/shiyu-coder/Kronos">Português</a> | 
  <a href="https://zdoc.app/ru/shiyu-coder/Kronos">Русский</a> | 
  <a href="https://zdoc.app/zh/shiyu-coder/Kronos">中文</a>
</div>

<p align="center">

<img src="./figures/logo.png" width="100">

</p>

> O Kronos é o **primeiro modelo de fundação de código aberto** para candlesticks financeiros (K-lines), 
> treinado com dados de mais de **45 bolsas globais**.


</div>

## 📰 Notícias
*   🚩 **[2025.11.10]** O Kronos foi aceito na AAAI 2026.
*   🚩 **[2025.08.17]** Lançamos os scripts de fine-tuning! Confira para adaptar o Kronos às suas próprias tarefas.
*   🚩 **[2025.08.02]** Nosso artigo já está disponível no [arXiv](https://arxiv.org/abs/2508.02739)!

<p align="center">

## 📜 Introdução

**Kronos** é uma família de modelos de fundação decoder-only, pré-treinados especificamente para a "linguagem" dos mercados financeiros — sequências de K-line. Diferente de TSFMs de propósito geral, o Kronos foi projetado para lidar com as características únicas e de alto ruído dos dados financeiros. Ele utiliza um novo framework em duas etapas:
1. Um tokenizador especializado primeiro quantiza dados contínuos e multidimensionais de K-line (OHLCV) em **tokens discretos hierárquicos**.
2. Em seguida, um grande Transformer autorregressivo é pré-treinado sobre esses tokens, permitindo atuar como um modelo unificado para diversas tarefas quantitativas.

<p align="center">
    <img src="figures/overview.png" alt="" align="center" width="700px" />
</p>

## ✨ Demo ao vivo
Criamos uma demo ao vivo para visualizar os resultados de previsão do Kronos. A página exibe uma previsão para o par de negociação **BTC/USDT** nas próximas 24 horas.

**👉 [Acesse a Demo ao vivo aqui](https://shiyu-coder.github.io/Kronos-demo/)**

## 📦 Model Zoo
Disponibilizamos uma família de modelos pré-treinados com diferentes capacidades para atender a distintas necessidades computacionais e de aplicação. Todos os modelos estão acessíveis diretamente no Hugging Face Hub.

| Modelo       | Tokenizador                                                                     | Tamanho de contexto | Parâmetros | Código aberto                                                             |
|--------------|---------------------------------------------------------------------------------| ------------------- | ---------- |---------------------------------------------------------------------------|
| Kronos-mini  | [Kronos-Tokenizer-2k](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-2k)     | 2048                | 4.1M       | ✅ [NeoQuasar/Kronos-mini](https://huggingface.co/NeoQuasar/Kronos-mini)  |
| Kronos-small | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                 | 24.7M      | ✅ [NeoQuasar/Kronos-small](https://huggingface.co/NeoQuasar/Kronos-small) |
| Kronos-base  | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                 | 102.3M     | ✅ [NeoQuasar/Kronos-base](https://huggingface.co/NeoQuasar/Kronos-base)   |
| Kronos-large | [Kronos-Tokenizer-base](https://huggingface.co/NeoQuasar/Kronos-Tokenizer-base) | 512                 | 499.2M     | ❌                                                                         |


## 🚀 Primeiros passos

### Instalação

1. Instale Python 3.10+ e em seguida instale as dependências:

```shell
pip install -r requirements.txt
```

### 📈 Gerando previsões

Fazer previsões com o Kronos é simples usando a classe `KronosPredictor`. Ela cuida do pré-processamento de dados, normalização, previsão e desnormalização, permitindo ir de dados brutos a previsões em apenas algumas linhas de código.

**Nota importante**: O `max_context` para `Kronos-small` e `Kronos-base` é **512**. Esse é o comprimento máximo de sequência que o modelo consegue processar. Para melhor desempenho, recomenda-se que o tamanho dos dados de entrada (ou seja, `lookback`) não ultrapasse esse limite. O `KronosPredictor` truncará automaticamente contextos maiores.

Veja abaixo um guia passo a passo para realizar sua primeira previsão.

#### 1. Carregar o tokenizador e o modelo

Primeiro, carregue um modelo Kronos pré-treinado e seu tokenizador correspondente no Hugging Face Hub.

```python
from model import Kronos, KronosTokenizer, KronosPredictor

# Load from Hugging Face Hub
tokenizer = KronosTokenizer.from_pretrained("NeoQuasar/Kronos-Tokenizer-base")
model = Kronos.from_pretrained("NeoQuasar/Kronos-small")
```

#### 2. Instanciar o preditor

Crie uma instância de `KronosPredictor` passando o modelo, o tokenizador e o dispositivo desejado.

```python
# Initialize the predictor
predictor = KronosPredictor(model, tokenizer, max_context=512)
```

#### 3. Preparar os dados de entrada

O método `predict` exige três entradas principais:
-   `df`: Um DataFrame pandas contendo os dados históricos de K-line. Deve incluir as colunas `['open', 'high', 'low', 'close']`. `volume` e `amount` são opcionais.
-   `x_timestamp`: Uma Series pandas de timestamps correspondente aos dados históricos em `df`.
-   `y_timestamp`: Uma Series pandas de timestamps para os períodos futuros que você deseja prever.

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

Chame o método `predict` para gerar previsões. Você pode controlar o processo de amostragem com parâmetros como `T`, `top_p` e `sample_count` para previsão probabilística.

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

O método `predict` retorna um DataFrame pandas contendo os valores previstos para `open`, `high`, `low`, `close`, `volume` e `amount`, indexado pelo `y_timestamp` fornecido.

Para processar múltiplas séries temporais com eficiência, o Kronos disponibiliza o método `predict_batch`, que permite previsão paralela em vários conjuntos de dados simultaneamente. Isso é especialmente útil quando você precisa prever vários ativos ou períodos ao mesmo tempo.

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
- Todas as séries devem ter o mesmo horizonte de previsão (`pred_len`)
- Cada DataFrame deve conter as colunas obrigatórias: `['open', 'high', 'low', 'close']`
- As colunas `volume` e `amount` são opcionais e serão preenchidas com zeros se estiverem ausentes

O método `predict_batch` aproveita o paralelismo em GPU para processamento eficiente e lida automaticamente com normalização e desnormalização de cada série de forma independente.

#### 5. Exemplo e visualização

Para um script completo e executável que inclui carregamento de dados, previsão e geração de gráfico, consulte [`examples/prediction_example.py`](examples/prediction_example.py).

A execução desse script gera um gráfico comparando os dados reais com a previsão do modelo, semelhante ao exibido abaixo:

<p align="center">
    <img src="figures/prediction_example.png" alt="Exemplo de previsão" align="center" width="600px" />
</p>

Além disso, fornecemos um script que realiza previsões sem dados de Volume e Amount, disponível em [`examples/prediction_wo_vol_example.py`](examples/prediction_wo_vol_example.py).


## 🔧 Fine-tuning nos seus próprios dados (Exemplo do mercado de ações A)

Fornecemos um pipeline completo para realizar fine-tuning do Kronos em seus próprios conjuntos de dados. Como exemplo, demonstramos como usar o [Qlib](https://github.com/microsoft/qlib) para preparar dados do mercado chinês de ações A e executar um backtest simples.

> **Aviso legal:** Este pipeline tem fins demonstrativos para ilustrar o processo de fine-tuning. Trata-se de um exemplo simplificado e não de um sistema de trading quantitativo pronto para produção. Uma estratégia quantitativa robusta requer técnicas mais sofisticadas, como otimização de portfólio e neutralização de fatores de risco, para alcançar alfa estável.

O processo de fine-tuning divide-se em quatro etapas principais:

1.  **Configuração**: Definir caminhos e hiperparâmetros.
2.  **Preparação dos dados**: Processar e dividir seus dados usando o Qlib.
3.  **Fine-tuning do modelo**: Ajustar os modelos Tokenizer e Predictor.
4.  **Backtesting**: Avaliar o desempenho do modelo ajustado.

### Pré-requisitos

1.  Primeiro, certifique-se de ter todas as dependências de `requirements.txt` instaladas.
2.  Este pipeline depende do `qlib`. Instale-o com:
    ```shell
      pip install pyqlib
    ```
3.  Você precisará preparar seus dados do Qlib. Siga o [guia oficial do Qlib](https://github.com/microsoft/qlib) para baixar e configurar os dados localmente. Os scripts de exemplo assumem dados de frequência diária.

### Passo 1: Configurar o experimento

Todas as configurações de dados, treinamento e caminhos de modelos ficam centralizadas em `finetune/config.py`. Antes de executar os scripts, **modifique os caminhos a seguir** de acordo com o seu ambiente:

*   `qlib_data_path`: Caminho para o diretório local de dados do Qlib.
*   `dataset_path`: Diretório onde serão salvos os arquivos pickle processados de treino/validação/teste.
*   `save_path`: Diretório base para salvar checkpoints dos modelos.
*   `backtest_result_path`: Diretório para salvar resultados de backtesting.
*   `pretrained_tokenizer_path` e `pretrained_predictor_path`: Caminhos para os modelos pré-treinados iniciais (podem ser caminhos locais ou nomes de modelos no Hugging Face).

Você também pode ajustar outros parâmetros como `instrument`, `train_time_range`, `epochs` e `batch_size` para a sua tarefa específica. Se não utilizar [Comet.ml](https://www.comet.com/), defina `use_comet = False`.

### Passo 2: Preparar o conjunto de dados

Execute o script de pré-processamento de dados. Ele carregará os dados brutos de mercado do seu diretório Qlib, fará o processamento, dividirá em conjuntos de treino, validação e teste e os salvará como arquivos pickle.

```shell
python finetune/qlib_data_preprocess.py
```

Após a execução, você encontrará `train_data.pkl`, `val_data.pkl` e `test_data.pkl` no diretório especificado em `dataset_path` na configuração.

### Passo 3: Executar o fine-tuning

O processo de fine-tuning possui duas fases: ajustar o tokenizador e depois o preditor. Ambos os scripts de treinamento são projetados para treino multi-GPU usando `torchrun`.

#### 3.1 Fine-tuning do tokenizador

Esta etapa adapta o tokenizador à distribuição de dados do seu domínio específico.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_tokenizer.py
```

O melhor checkpoint do tokenizador será salvo no caminho configurado em `config.py` (derivado de `save_path` e `tokenizer_save_folder_name`).

#### 3.2 Fine-tuning do preditor

Esta etapa ajusta o modelo principal do Kronos para a tarefa de previsão.

```shell
# Replace NUM_GPUS with the number of GPUs you want to use (e.g., 2)
torchrun --standalone --nproc_per_node=NUM_GPUS finetune/train_predictor.py
```

O melhor checkpoint do preditor será salvo no caminho configurado em `config.py`.

### Passo 4: Avaliar com backtesting

Por fim, execute o script de backtesting para avaliar o modelo ajustado. Esse script carrega os modelos, realiza inferência no conjunto de teste, gera sinais de previsão (por exemplo, variação de preço prevista) e executa um backtest simples de estratégia top-K.

```shell
# Specify the GPU for inference
python finetune/qlib_test.py --device cuda:0
```

O script exibirá uma análise detalhada de desempenho no console e gerará um gráfico comparando as curvas de retorno acumulado da estratégia frente ao benchmark, semelhante ao exemplo abaixo:

<p align="center">
    <img src="figures/backtest_result_example.png" alt="Exemplo de backtest" align="center" width="700px" />
</p>

### 💡 Da demo à produção: Considerações importantes

*   **Sinais brutos vs. alfa puro**: Os sinais gerados pelo modelo nesta demo são previsões brutas. Em um fluxo quantitativo real, esses sinais costumam alimentar um modelo de otimização de portfólio que aplica restrições para neutralizar exposição a fatores comuns de risco (como beta de mercado e fatores de estilo como tamanho e valor), isolando o **"alfa puro"** e aumentando a robustez da estratégia.
*   **Tratamento de dados**: O `QlibDataset` fornecido é um exemplo. Para outras fontes ou formatos de dados, será necessário adaptar a lógica de carregamento e pré-processamento.
*   **Complexidade da estratégia e do backtesting**: A estratégia top-K simples utilizada aqui é um ponto de partida básico. Estratégias em produção geralmente incorporam lógica mais complexa para construção de portfólio, dimensionamento dinâmico de posições e gestão de risco (como regras de stop-loss/take-profit). Além disso, um backtest de alta fidelidade deve modelar com rigor custos de transação, slippage e impacto de mercado para estimar com maior precisão o desempenho real.

> **📝 Comentários gerados por IA**: Observe que muitos dos comentários de código dentro do diretório `finetune/` foram gerados por um assistente de IA (Gemini 2.5 Pro) para fins explicativos. Embora tenham o objetivo de ajudar, podem conter imprecisões. Recomendamos considerar o próprio código como a fonte definitiva da lógica.

## 📖 Citação

Se você utilizar o Kronos em sua pesquisa, agradeceríamos a citação do nosso [artigo](https://arxiv.org/abs/2508.02739):

```
@misc{shi2025kronos,
      title={Kronos: A Foundation Model for the Language of Financial Markets}, 
      author={Yu Shi and Zongliang Fu and Shuo Chen and Bohan Zhao and Wei Xu and Changshui Zhang and Jian Li},
      year={2025},
      eprint={2508.02739},
      archivePrefix={arXiv},
      primaryClass={q-fin.ST},
      url={https://arxiv.org/abs/2508.02739}, 
}
```

## 📜 Licença
Este projeto é licenciado sob a [Licença MIT](./LICENSE).
