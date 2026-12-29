# Pipeline de Controle de Qualidade para Spike Sorting

[![MATLAB R2020b or later](https://img.shields.io/badge/MATLAB-R2020b%2B-orange)](#requirements)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)
[![DOI](https://zenodo.org/badge/github/1141264637.svg)](https://doi.org/10.5281/zenodo.25731398)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/tanimurajun/qc_pipeline) | 
[Español](https://zdoc.app/es/tanimurajun/qc_pipeline) | 
[Français](https://zdoc.app/fr/tanimurajun/qc_pipeline) | 
[日本語](https://zdoc.app/ja/tanimurajun/qc_pipeline) | 
[한국어](https://zdoc.app/ko/tanimurajun/qc_pipeline) | 
[Português](https://zdoc.app/pt/tanimurajun/qc_pipeline) | 
[Русский](https://zdoc.app/ru/tanimurajun/qc_pipeline) | 
[中文](https://zdoc.app/zh/tanimurajun/qc_pipeline)

Este repositório fornece scripts MATLAB para calcular métricas de controle de qualidade (QC) para registros unicelulares com spike sorting capturados com hardware e software Open Ephys. O objetivo deste pipeline é avaliar as três métricas de QC a seguir para dados registrados com Open Ephys, ordenados com KiloSort4 e curados manualmente no Phy2:

- **Pontuação de isolamento (ISO score):** avaliação do isolamento da forma de onda em relação ao sinal de ruído (com base em Joshua et al. 2007)
- **Pontuação de diferença de forma de onda (wave_diff):** avaliação da estabilidade da forma de onda durante a sessão de registro (ver Galvan et al. 2025)
- **Taxa de violação do período refratário (taxa de violação de ISI, ISIv):** avaliação da plausibilidade fisiológica (evitação de períodos refratários neuronais muito curtos)

Para uma explicação detalhada de cada métrica com exemplos visuais, consulte [INTRODUCTION.md](INTRODUCTION.md).

## Versão

A versão inicial para lançamento no GitHub foi gerada em 4 de fevereiro de 2026.

### Histórico de versões

- v5.0.0 é a primeira versão marcada de `qc_OE_v5.m`. Ela adiciona metadados de citação e mantém o código MATLAB inalterado.

## O que faz

Este pipeline:

1. Carrega os dados brutos do sinal registrado e os dados de spike sorting.
2. Calcula três métricas de QC (ISO score, wave_diff, ISIv) para cada cluster.
3. Produz resumos por cluster e salva as saídas para visualização e análise posteriores.

## Requisitos

- **MATLAB R2020b ou posterior**
- **[npy-matlab](https://github.com/kwikteam/npy-matlab):** Necessário para ler arquivos `.npy` da saída do Kilosort
- **[open-ephys-matlab-tools](https://github.com/open-ephys/open-ephys-matlab-tools):** Necessário para ler dados de sessão do Open Ephys

## Entradas

### Assinatura da função

```matlab
[I, T] = qc_OE_v5(data_dir, seg_len, seg_start_interval, gf)
```

### Parâmetros de entrada

| Parâmetro | Descrição |
|-----------|-------------|
| `data_dir` | Nome do diretório de dados do Open Ephys (ex.: `'2024-11-20_11-33-48'`) |
| `seg_len` | Duração do segmento em segundos para análise segmentada. Use `[]` para analisar o registro inteiro. |
| `seg_start_interval` | Intervalo entre os tempos de início dos segmentos em segundos. Use `[]` para analisar o registro inteiro. |
| `gf` | Flag gráfica: `1` para gerar um gráfico de barras das pontuações de isolamento, `0` para ignorar |

### Exemplo de uso

```matlab
% Analyze entire recording with graphical output
[I, T] = qc_OE_v5('2024-11-20_11-33-48', [], [], 1);

% Analyze in 60-second segments starting every 30 seconds, no graphics for ISO
[I, T] = qc_OE_v5('2024-11-20_11-33-48', 60, 30, 0);
```

### Seleção interativa

Durante a execução, o script solicitará que você selecione:
1. Número do nó de gravação (Recording node)
2. Número da gravação (Recording)

### Arquivos necessários

O pipeline espera a seguinte estrutura de diretórios:

```
data_dir/
└── Record Node {X}/
    └── experiment{Y}/
        └── recording{Z}/
            └── continuous/
                └── {Name_of}.{Acquisition_Board}/
                    ├── continuous.dat
                    ├── timestamps.npy
                    └── kilosort4/
                        ├── params.py
                        ├── spike_times.npy
                        ├── spike_templates.npy
                        ├── spike_clusters.npy
                        ├── templates.npy
                        ├── amplitudes.npy
                        ├── channel_positions.npy
                        ├── channel_map.npy
                        ├── cluster_info.tsv
                        └── ISI/
                            └── cluster{ID}.bis  (binary ISI files)
```

**Nota:**
- O script usa correspondência por curinga (`*.*`) para acomodar diferentes convenções de nomenclatura de placas de aquisição Open Ephys.
- Se os arquivos ISI (.bis) não forem encontrados, o script os gera automaticamente a partir dos dados de tempo dos spikes.

## Saídas

### Valores de retorno

| Variável | Descrição |
|----------|-------------|
| `I` | Array de estruturas com dados detalhados de QC para cada cluster |
| `T` | Matriz numérica com métricas resumidas de QC (9 colunas) |

### Colunas da matriz T

| Coluna | Rótulo | Descrição |
|--------|-------|-------------|
| 1 | Cluster_ID | ID do cluster Kilosort |
| 2 | Channel | Número do canal principal (indexado em 0) |
| 3 | Unit_depth | Profundidade estimada da unidade |
| 4 | Firing_rate | Taxa de disparo (Hz) |
| 5 | Num_spikes | Número total de spikes |
| 6 | Iso_score | Pontuação média de isolamento |
| 7 | Wave_z_score | Índice Z de estabilidade da forma de onda |
| 8 | Wave_c_score | Índice C de estabilidade da forma de onda |
| 9 | ISIv | Taxa de violação de ISI (proporção de ISIs < 2 ms) |

### Arquivos de saída

Todos os arquivos de saída são salvos no diretório `data_dir`:

| Arquivo | Descrição |
|------|-------------|
| `qc_{data_dir}_rec{N}.xlsx` | Arquivo Excel contendo a matriz T com cabeçalhos de coluna |
| `qc_{data_dir}_rec{N}.fig` | Arquivo de figura MATLAB com gráfico de barras da pontuação de isolamento (se `gf = 1`) |
| `qc_{data_dir}_rec{N}.mat` | Arquivo MAT contendo a estrutura I completa |

## Parâmetros do algoritmo

Os parâmetros a seguir estão listados no início do código na seção 'Constitutional variables'. Esses parâmetros podem precisar de ajuste:

| Parâmetro | Valor | Descrição | Pontuação |
|-----------|-------|-------------|-------------|
| `lambda` | 10 | Fator de escala para cálculo de similaridade do ISO score | ISO |
| `upsampling_frequency` | 100,000 Hz | Frequência alvo para upsampling da forma de onda | ISO |
| `noise_detection_threshold` | 2 | Limiar percentil para detecção de ruído | ISO |
| `max_spikes_used` | 1,000 | Número máximo de spikes/eventos de ruído para o ISO score | ISO |
| `quality_threshold` | 2 ms | Limiar do período refratário para cálculo de ISIv | ISIv |
| `isiv_threshold` | 0.02 | Limiar de ISIv para filtragem de unidades (0.02 = 2%) | ISIv |
| `yes_isiv_filter` | 1 | Aplicar filtro de limiar ISIv (1 = LIGADO, 0 = DESLIGADO) | ISIv |
| `wave_diff_range_mode` | 'spikes' | Escolher o método para especificação da faixa de referência. Opções: 'spikes', 'time', 'proportion_spikes', 'proportion_time' | wave_diff |
| `wave_diff_wave_range` | [1, 100] | Faixa de formas de onda de referência (primeiros 100 spikes) | wave_diff |
| `wave_diff_z_target` | 2.5 | Limiar de Z-score para o índice z de wave_diff | wave_diff |
| `wave_diff_c_target` | 0.975 | Limiar de centil para o índice c de wave_diff | wave_diff |
| `wave_diff pre_t` | 1 ms | Janela pré-spike para extração da forma de onda (fixa no código) | wave_diff |
| `wave_diff post_t` | 2 ms | Janela pós-spike para extração da forma de onda (fixa no código) | wave_diff |

## Referências

#### ISO score
- Joshua M, Elias S, Levine O, Bhrgava R. (2007). Quantifying the isolation quality of extracellularly recorded action potentials. *Journal of Neuroscience Methods*, 163(2), 267–282.

#### Algoritmo de diferença de forma de onda
- Galvan A, Hu X, Martel A-M, Heffernan KS, Devergnas A, Wichmann T. (2025) Temporal Variability in the Spiking Activity of Neurons in the External Globus Pallidus in Healthy and Parkinsonian Monkeys. *Journal of Neuroscience*, 46(13):e1283252026.

## Autores

- **Jun Tanimura** – Refinamentos de código e manutenção
- **Peter Gombkoto** – Refinamentos de código
- **Adriana Galvan** – Manipulação de dados, testes
- **Thomas Wichmann** – Design conceitual, implementação dos algoritmos para as três principais métricas de QC e processo de manipulação de dados

Desenvolvido no Galvan & Wichmann Lab na Emory University.

## Citação

Tanimura, J., Gombkoto, P., Galvan, A., & Wichmann, T. (2026). *Quality Control Pipeline for Spike Sorting* (v5.0.0) [Software]. Zenodo. [https://doi.org/10.5281/zenodo.25731399](https://doi.org/10.5281/zenodo.25731399)

Consulte [CITATION.cff](CITATION.cff) para detalhes de citação. Por favor, dê os créditos ao laboratório e aos autores se você usar ou adaptar este código.

## Licença

[MIT License](https://opensource.org/license/MIT). Consulte [LICENSE](LICENSE) para mais detalhes.
