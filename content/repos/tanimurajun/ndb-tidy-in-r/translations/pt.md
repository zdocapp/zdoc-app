# Conversão dos dados de guias médicas do NDB para formato longo diário

[![Testado em R 4.6.2](https://img.shields.io/badge/R-4.6.2-276DC3?logo=r&logoColor=white)](#requisitos)
[![Testado em Quarto 1.10.19](https://img.shields.io/badge/Quarto-1.10.19-75AADB?logo=quarto&logoColor=white)](#requisitos)
[![License BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-green.svg)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1515682551.svg)](https://doi.org/10.5281/zenodo.25730737)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/ndb-tidy-in-r) | 
[English](https://zdoc.app/en/tanimurajun/ndb-tidy-in-r) | 
[Español](https://zdoc.app/es/tanimurajun/ndb-tidy-in-r) | 
[Français](https://zdoc.app/fr/tanimurajun/ndb-tidy-in-r) | 
[한국어](https://zdoc.app/ko/tanimurajun/ndb-tidy-in-r) | 
[Português](https://zdoc.app/pt/tanimurajun/ndb-tidy-in-r) | 
[Русский](https://zdoc.app/ru/tanimurajun/ndb-tidy-in-r) | 
[中文](https://zdoc.app/zh/tanimurajun/ndb-tidy-in-r)

O NDB é o banco de dados nacional do Japão que reúne informações de guias médicas do seguro de saúde, além de exames médicos específicos e orientações específicas de saúde. Ele é adequado para investigar em escala nacional o volume de procedimentos médicos e prescrições, diferenças regionais, tendências anuais e despesas médicas, permitindo também acompanhar a trajetória de cada paciente.

Este repositório organiza os procedimentos médicos de atendimento ambulatorial, internação e DPC em um formato longo no qual cada linha representa "um determinado item em uma determinada data de faturamento". Ao adicionar o ID do paciente a cada linha, é possível rastrear quando e quais procedimentos médicos um mesmo paciente realizou. A implementação é feita em R + Quarto.

Antes de receber os dados de extração especial do NDB do Ministério da Saúde, Trabalho e Bem-Estar do Japão (MHLW), os analistas podem usar este código para planejar as etapas de pré-processamento e definir a interface de E/S com as análises posteriores. Também é possível gerar os arquivos de saída usando os dados de amostra pública.

## Índice

- [Visão geral](#visão-geral)
- [Requisitos](#requisitos)
- [Como usar](#como-usar)
- [Estrutura de arquivos](#estrutura-de-arquivos)
- [Conteúdo da análise](#conteúdo-da-análise)
- [Observações específicas dos dados](#observações-específicas-dos-dados)
- [Escopo de aplicação](#escopo-de-aplicação)
- [Citação e agradecimentos](#citação-e-agradecimentos)
- [Licença](#licença)

## Visão geral

```text
医科外来・医科入院・DPCのCSV
    ├── 01〜05　診療行為（SI）を算定日ごとに展開 → 日別明細（si）
    └── 06　　　レセプト共通情報（RE）から作成 → 通番と患者IDの対応表（headers）

日別明細 ＋ 通番と患者IDの対応表
    ↓ 06　レセプト通番で結合
患者ID付きの日別明細
```

01 a 06 são os números das seções do [notebook Quarto](notebooks/01_data_preparation.qmd). As seções 01 a 04 organizam os procedimentos médicos por dia, a 05 os concatena verticalmente e a 06 adiciona o ID do paciente.

Quando o mesmo item é faturado várias vezes no mesmo dia, ele é consolidado em uma única linha e a contagem daquele dia é registrada na coluna `daily_count`. Para o acompanhamento do paciente, utiliza-se o ID5.

## Requisitos

Testado e confirmado no R 4.6.2 e no Quarto 1.10.19.

- R
- Quarto
- Pacotes R: `data.table`, `knitr`, `rmarkdown`, `zip`

```r
install.packages(c("data.table", "knitr", "rmarkdown", "zip"))
```

## Como usar

### 1. Executar com os dados de amostra pública

```sh
# リポジトリのルートで実行
Rscript run.R
```

Na primeira execução, os 4 arquivos ZIP do Ministério da Saúde, Trabalho e Bem-Estar (MHLW) são baixados automaticamente para `data/public/`. Se o arquivo `run-config.rds` existir, exclua-o ou mova-o para fora do repositório antes de executar.

Observe que os dados de amostra pública das seções 01 a 05 não contêm ID5. Por isso, na seção 06, utiliza-se outro conjunto de dados dummy vinculado do MHLW (DS02). Como o DS02 também não possui a coluna ID5, utiliza-se o ID0 virtual contido nele para verificar até a etapa de criação da tabela de correspondência entre o número sequencial e o ID do paciente. Como os dados de origem são diferentes dos detalhes diários, o ID do paciente não é anexado a eles.

Para regenerar o Markdown para GitHub, execute `Rscript run.R --gfm`.

<details>
<summary>Para preparar os arquivos ZIP manualmente</summary>

Baixe os 4 arquivos a seguir e coloque-os em `data/public/` ainda compactados em ZIP e sem alterar seus nomes.

```text
data/public/
├── 001115188.zip  # 医科外来
├── 001115220.zip  # 医科入院
├── 001115232.zip  # DPC
└── 001367569.zip  # NDB・介護DB連結ダミー（DS02）
```

- [001115188.zip](https://www.mhlw.go.jp/content/12400000/001115188.zip) (Atendimento médico ambulatorial)
- [001115220.zip](https://www.mhlw.go.jp/content/12400000/001115220.zip) (Internação médica)
- [001115232.zip](https://www.mhlw.go.jp/content/12400000/001115232.zip) (DPC)
- [001367569.zip](https://www.mhlw.go.jp/content/12400000/001367569.zip) (Dados dummy vinculados NDB/banco de dados de cuidados de longa duração; utiliza os arquivos RE médicos e DPC do DS02)

</details>

### 2. Executar sequencialmente no notebook Quarto

Você também obtém o mesmo resultado abrindo o [notebook Quarto](notebooks/01_data_preparation.qmd) no RStudio ou similar e executando os blocos de código de cima para baixo. O processamento algorítmico foi mantido dentro de cada bloco sempre que possível (blocos posteriores podem reutilizar funções definidas em blocos anteriores).

### 3. Executar com dados de extração especial

Espera-se que a pasta de entrada tenha a seguinte estrutura. Os arquivos CSV devem ter os nomes das colunas na primeira linha e os nomes dos arquivos devem começar com o ano e mês de atendimento (6 dígitos).

```text
入力フォルダ/
├── MED/   # IR、RE、SI、SY のフォルダ（例：MED/SI/202404.csv）
└── DPC/   # IR、RE、SI、BU、CD、SB のフォルダ
```

Na raiz do repositório, salve os locais de entrada e saída em `run-config.rds` conforme mostrado abaixo e execute o script. Defina a saída para uma pasta fora do repositório.

```r
saveRDS(list(input = "actual",
             folder = "/path/to/input",    # 入力フォルダ（絶対パス）
             output = "/path/to/output"),  # 出力フォルダ（絶対パス）
        "run-config.rds")
```

```sh
Rscript run.R
```

Os dados intermediários são salvos em `stages/` e os resultados da execução em `reports/01_data_preparation.html` dentro da pasta de saída especificada. Como o HTML contém agregações de dados reais, não o publique.

Enquanto `run-config.rds` existir, use `Rscript run.R` para gerar o HTML. A renderização direta do notebook e a geração de Markdown com `--gfm` são desativadas. Ao retornar à execução com a amostra pública, mova `run-config.rds` para fora do repositório.

### 4. Carregar as tabelas formatadas

Após a execução, com a raiz do repositório como diretório de trabalho, carregue os dados em R da seguinte forma. Se você executou com dados de extração especial, substitua `data/work` pela pasta de saída especificada.

```r
claims <- readRDS("data/work/stages/05.rds")
head(claims$si)
head(claims$cd)

followup <- readRDS("data/work/stages/06.rds")
head(followup$headers)
# 同じデータから作った場合だけ、患者ID付きの明細がある
if (!is.null(followup$si)) head(followup$si)
```

As principais colunas dos detalhes diários (`claims$si`) são as seguintes:

| Coluna | Descrição |
| --- | --- |
| `source_type` | Distinção entre ambulatorial, internação e DPC (`outpatient`, `inpatient`, `dpc`) |
| `seq2_no` | Número sequencial da guia médica |
| `re_seq1_no` | Ordem da linha RE correspondente. No DPC da amostra pública, é um valor obtido pela ordem das linhas e difere do número de categoria de resumo da extração especial. |
| `division` | Categoria de resumo do DPC (vazio para registros médicos gerais) |
| `seq1_no` | Ordem original da linha SI |
| `admission_date` | Data de internação (vazio para atendimento ambulatorial) |
| `service_date` | Data de faturamento |
| `prac_act_cd` | Código do procedimento médico |
| `daily_count` | Número de ocorrências faturadas naquele dia |
| `req_ym` | Ano e mês de cobrança |

A lista de saídas é a seguinte:

| Saída | O que 1 linha representa | Amostra pública | Quando vinculado aos mesmos dados de extração |
| --- | --- | :---: | :---: |
| `claims$si` | 1 dia de um item de procedimento médico (SI) | ○ | ○ |
| `claims$cd` | 1 item de informações de codificação do DPC (CD) | ○ | ○ |
| `followup$headers` | ID do paciente e ano/mês de atendimento correspondentes a 1 número sequencial | ○ | ○ |
| `followup$si` | 1 dia de SI com a coluna de ID do paciente adicionada | — | ○ |
| `followup$cd` | 1 item de CD com a coluna de ID do paciente adicionada | — | ○ |

Na seção 06, após verificar que não há duplicidade nem falta de correspondência nos números sequenciais e que a distinção médico/DPC e o mês de atendimento coincidem, a coluna `patient_id` é adicionada a cada linha da seção 05.

## Estrutura de arquivos

```text
.
├── run.R                  # 一括実行
├── R/
│   ├── io.R               # 読み込み（列位置、ZIP内のファイル名）
│   └── render.R           # ノートの実行
├── notebooks/
│   ├── 01_data_preparation.qmd         # 01〜06の全章を含むノート
│   └── 01_data_preparation_results.md  # その実行結果
├── data/                  # 公開ZIPと中間データ
├── CITATION.cff
└── LICENSE
```

## Conteúdo da análise

O objetivo é criar detalhes diários que permitam rastrear quando e quais procedimentos médicos um mesmo paciente recebeu. O fluxo tem as duas etapas a seguir. Você pode conferir o código e as saídas pelos números das seções (não é necessário executar o R).

### 1. Organizar os procedimentos médicos por dia (01–05)

As guias médicas são divididas em arquivos CSV por tipo de informação. IR contém as informações da instituição médica e o ano/mês de cobrança; RE contém as informações comuns de cada guia (como ano/mês de atendimento e data de internação); SI contém os detalhes dos procedimentos médicos. O número sequencial é o identificador que vincula esses registros como pertencentes à mesma guia.

Os dados ambulatoriais, de internação e DPC são convertidos separadamente em tabelas diárias e concatenados verticalmente na seção 05. As seções 01 e 02 implementam o processamento básico reutilizado nas seções seguintes.

| Seção | Alvo | O que é feito |
| :---: | --- | --- |
| [01](notebooks/01_data_preparation_results.md#01医科外来の結合) | Ambulatorial médico | Vincular IR e RE aos procedimentos médicos pelo número sequencial |
| [02](notebooks/01_data_preparation_results.md#02日別の算定回数) | Ambulatorial médico | Expandir por dia e conferir as contagens |
| [03](notebooks/01_data_preparation_results.md#03医科入院) | Internação médica | Aplicar o mesmo processamento e verificar a consistência com a data de internação |
| [04](notebooks/01_data_preparation_results.md#04dpcの総括と内訳) | DPC | Distinguir resumo e detalhamento e expandir por dia |
| [05](notebooks/01_data_preparation_results.md#05日別明細の統合) | Geral | Concatenar verticalmente ambulatorial, internação e DPC |

Observação: IR, RE e SI provavelmente são as iniciais de *IRyou kikan* (instituição médica), *REceipt* (guia médica) e *SInryou koui* (procedimento médico).

### 2. Adicionar o ID do paciente aos procedimentos médicos (06)

| Seção | Alvo | O que é feito |
| :---: | --- | --- |
| [06](notebooks/01_data_preparation_results.md#06日別明細への患者idの付与) | Geral | Criar a tabela de correspondência número sequencial–ID do paciente a partir de RE e adicionar o ID do paciente aos detalhes diários |

Na amostra pública, verifica-se apenas até a criação da tabela de correspondência.

O rastreamento do mesmo paciente ao longo de vários meses ou entre registros médicos e DPC usando o ID do paciente faz parte da análise posterior e não é tratado neste repositório.

### Evolução da estrutura de dados (01–06)

Os dados se transformam ao longo do processo conforme ilustrado abaixo (exemplo fictício).

```text
元のSI（1行 = 1明細の1か月分）
    通番  行為  月の回数  5日  12日
    001   A     3         1    2

      ↓

01　IR・REを結合：診療年月と請求年月が付く
    通番  行為  月の回数  5日  12日  診療年月  請求年月
    001   A     3         1    2     2024-04   2024-05

      ↓

02　日ごとの行に分ける：外来の日別明細（1行 = 1明細の1日分）
（診療年月と日の欄は「診療日」になる）
    通番  行為  診療日      回数   請求年月
    001   A     2024-04-05  1     2024-05
    001   A     2024-04-12  2     2024-05

      ↓

03・04　入院とDPCも、同じ形の日別明細をそれぞれ準備する
    入院の日別明細
    通番  行為  診療日      回数   請求年月
    002   B     2024-04-08  1     2024-05

    DPCの日別明細
    通番  行為  診療日      回数   請求年月
    003   C     2024-04-20  1     2024-05

      ↓

05　外来・入院・DPCを縦に連結する：日別明細
    区分  通番  行為  診療日      回数   請求年月
    外来  001   A     2024-04-05  1     2024-05
    外来  001   A     2024-04-12  2     2024-05
    入院  002   B     2024-04-08  1     2024-05
    DPC   003   C     2024-04-20  1     2024-05

      ↓

06　REから通番と患者IDの対応表を作る（REには通番と患者ID（ID5）の両方がある）
    通番  患者ID
    001   P1
    002   P2
    003   P1

      ↓ 05の日別明細と、通番で照合する

06　患者IDを付ける：患者ID付きの日別明細
    患者ID  区分  通番  行為  診療日      回数   請求年月
    P1      外来  001   A     2024-04-05  1     2024-05
    P1      外来  001   A     2024-04-12  2     2024-05
    P2      入院  002   B     2024-04-08  1     2024-05
    P1      DPC   003   C     2024-04-20  1     2024-05
```

## Observações específicas dos dados

### Características já tratadas pelo código

- **Data de faturamento em internações iniciadas no mês anterior:** O ano e o mês da data de faturamento usam o ano/mês de atendimento, e não a data de internação. Por exemplo, se o paciente foi internado em 28 de março e há contagem na coluna "dia 2" da guia de abril, a data de faturamento é 2 de abril.
- **Detalhamentos do DPC:** No DPC, uma guia pode ser dividida em vários detalhamentos, cada um com seu próprio registro RE. Como o número sequencial é o mesmo em todos os detalhamentos, apenas o número sequencial não indica a qual detalhamento um item pertence. Este código utiliza a ordem das linhas e associa cada item ao registro RE imediatamente anterior com o mesmo número sequencial.

### Cuidados com os dados de saída

- **O número de guias de internação não equivale ao número de internações.** Uma única internação que abranja março e abril gera 2 guias.
- **O número de dias com faturamento não equivale ao tempo de permanência.** Mesmo durante uma internação, dias sem itens faturados podem não gerar linhas.
- **No DPC, o mesmo procedimento médico pode constar tanto em SI quanto em CD.** Este código mantém ambos em tabelas separadas. Somar as contagens das duas tabelas pode contar um único procedimento duas vezes.

## Escopo de aplicação

Este código destina-se a dados de extração especial e foi validado com os dados de amostra pública. Ao usá-lo com dados de extração especial, verifique os seguintes pontos:

- **Estrutura de arquivos e nomes das colunas:** A leitura dos dados reais foi implementada com base em um formato pressuposto. Compare com a lista de campos fornecida e ajuste `read_delivery` em [R/io.R](R/io.R) conforme necessário.
- **Período de inclusão do ID5:** O ID5 das guias é incluído [a partir dos atendimentos de fevereiro de 2022](https://www.mhlw.go.jp/content/12400000/001744589.pdf#page=6).
- **Itens com ID5 ausente ou inválido:** Não são excluídos nem preenchidos com outro ID. Remova-os em análises de acompanhamento de pacientes.

Mesmo para outros formatos além da extração especial, se houver dados detalhados com ID do paciente, é possível adaptar este fluxo ajustando a parte de leitura ao formato correspondente.

## Citação e agradecimentos

Se utilizar este código em sua pesquisa, considere citá-lo ou incluí-lo nos agradecimentos (opcional). As informações necessárias para citação estão em [CITATION.cff](CITATION.cff).

## Licença

O código e a documentação deste repositório são publicados sob a [licença BSD-3-Clause](LICENSE). A versão [v0.1.0](https://github.com/tanimurajun/ndb-tidy-in-r/blob/v0.1.0/LICENSE) continua sob a licença MIT.

Os dados públicos e materiais do Ministério da Saúde, Trabalho e Bem-Estar (MHLW) não são cobertos por esta licença. As tabelas e resultados de execução foram formatados e agregados pelo autor a partir dos [dados de amostra pública e do conjunto dummy vinculado NDB/banco de dados de cuidados de longa duração](#1-executar-com-os-dados-de-amostra-pública). Ao utilizá-los, siga os [termos de uso do MHLW](https://www.mhlw.go.jp/chosakuken/index.html).
