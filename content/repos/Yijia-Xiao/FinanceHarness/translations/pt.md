<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness: Framework autônomo de pesquisa financeira profunda

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="A pilha do FinanceHarness: orquestração, capacidades, ferramentas, runtime e serviço de modelos" width="100%">
  </a>
</p>

## Visão geral

**FinanceHarness é um framework autônomo de pesquisa financeira profunda.** Faça uma pergunta; o FinanceHarness planeja, reúne evidências, executa a análise e redige um relatório com citações.

- **Pesquisa e cálculo.** Busca e leitura na web, dados de empresas e mercados, além de valuation e risco calculados a partir dos dados coletados, não estimados.
- **Encadeamento por referência.** A saída de uma ferramenta alimenta a próxima por referência (`prev:<call_id>.<path>`), de modo que uma série de preços se torna uma correlação sem redigitação.
- **Divulgação progressiva.** O loop principal permanece no prompt; todo o resto aguarda em um catálogo e é carregado sob demanda, de modo que a amplitude não custa nada até ser usada.
- **Extensível sem código.** Um arquivo `SKILL.md` compõe ferramentas existentes em um fluxo de trabalho reutilizável. Basta adicioná-lo para que seja descoberto.
- **Fundamentado.** Cada número remonta à ferramenta ou fonte de onde veio.

## Primeiros passos

### Pré-requisitos

O FinanceHarness precisa do [`uv`](https://docs.astral.sh/uv/):

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Instalação

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

A partir de um checkout do código-fonte, `uv sync` configura o ambiente e `uv run python main.py ...` (ou `uv run fh ...`) executa a mesma CLI sem instalar.

### Configurar um backbone

Os backbones recebem o nome do provedor ou runtime que os serve. O padrão é `gemini` (um backbone em nuvem que requer apenas uma chave de API). Configure o que for adequado à máquina em que você está:

| Backbone | Serve | Infraestrutura | Requer |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | nuvem | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | nuvem | `OPENAI_API_KEY` |
| `qwen` | Qwen (pesos abertos) | servidor GPU | uma pilha vLLM local |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

Escolha um backbone por execução com `--profile NAME`, ou defina o padrão com `FH_PROFILE` ou em `providers.json` (abaixo).

### Arquivos de configuração

Os padrões são embutidos; nada precisa existir. Para alterá-los, coloque qualquer um dos arquivos em `~/.financeharness/` (ou no diretório definido por `FH_CONFIG_DIR`). Isso funciona da mesma forma para uma cópia instalada e um checkout do código-fonte. Cada configuração é lida nesta ordem, vencendo a última: padrão embutido, arquivo, variável de ambiente.

`providers.json` define o backbone padrão e altera ou adiciona perfis:

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` define limites de execução e leitura de páginas. Apenas as chaves a serem alteradas são necessárias:

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`: caracteres de uma página enviados ao leitor. `null` (o padrão) ajusta à janela de contexto do leitor (`context_window` em um perfil, caso contrário `recovery.context_window`).
- `fetch.sec_user_agent` (ou `FH_SEC_USER_AGENT`): User-Agent enviado ao sec.gov. A SEC solicita aos clientes automatizados um nome e um e-mail de contato.

Um `runtime.json` que não possa ser usado é ignorado por completo. Um perfil inválido é ignorado; se sobrescrever um perfil embutido, o embutido é mantido. Cada caso gera um aviso em stderr. As seções de `runtime.json` e seus padrões são os modelos em [`financeharness/runtime/config.py`](financeharness/runtime/config.py).

### Executar

Pesquisa pontual. O relatório citado vai para stdout e o progresso para stderr, mantendo stdout pronto para pipe:

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

Opções: `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. O código de saída é `0` quando o agente produziu uma resposta, `1` caso contrário.

### Modos

Os modos são variantes de prompt sobre um registro constante de ferramentas, portanto alternar nunca interrompe uma trajetória. Defina com `--mode`.

| Modo | Foco |
|---|---|
| `auto` | Kit completo de ferramentas; o agente decide |
| `research` | Pesquisa profunda priorizando a web |
| `analytical` | Números primeiro: ferramentas de dados e valuation, web para contexto |

Uma execução única `-p` usa `research` por padrão.

## Ferramentas

Sete ferramentas estão sempre visíveis; as demais ficam em um catálogo e são carregadas sob demanda com `load_tool`.

| Grupo | Ferramentas |
|---|---|
| **Pesquisa web** | `search`, `visit`, `compose_citations` |
| **Núcleo** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **Dados de ações** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **Dados de mercado** | `data_market_rates`, `data_market_indices` |
| **Dados de opções** | `data_options_chain` |
| **Valuation** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **Risco** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **Opções** | `compute_options_black_scholes`, `compute_options_implied_vol` |

Os dados de empresas, mercado e cadeias de opções são obtidos via `yfinance`; cotações de opções são atrasadas e não trazem gregas, que as ferramentas de opções calculam. `data_equity_prices` retorna `close` conforme negociado e `adj_close` ajustado por dividendos. As ferramentas de risco recebem seus `bars` inteiros, pareiam as séries por data e leem `adj_close`.

## Estender com skills

Uma **skill** é um `SKILL.md` (frontmatter YAML + corpo Markdown) que orquestra as ferramentas existentes em um fluxo de trabalho reutilizável, sem necessidade de código. O modelo carrega uma com `load_skill` quando ela se ajusta à tarefa. Incluídas:

| Skill | O que faz |
|---|---|
| `ticker-snapshot` | Visão geral rápida e estruturada de uma ação (identidade, múltiplos/índices, preço/tendência). |
| `dcf-valuation` | Valor intrínseco via DCF: fundamentos → CAPM/WACC → projeção e desconto. |
| `relative-valuation` | Múltiplos medianos de pares aplicados à empresa para uma faixa implícita. |
| `consensus-check` | Visão do sell-side (preços-alvo, estimativas, recomendações) corroborada na web. |
| `equity-deep-dive` | O fluxo completo: panorama qualitativo + fundamentos + DCF + comparáveis + consenso. |
| `options-pricing` | Cadeia de opções, taxa livre de risco e volatilidade realizada convertidas em preços Black-Scholes, gregas e volatilidade implícita, frente ao mercado. |

A descoberta ocorre em ordem crescente de precedência: `financeharness/skills/` embutido → `./skills/` de um projeto → `FH_SKILLS_DIR`. Uma skill do projeto sobrescreve uma embutida pelo nome, e uma malformada é ignorada em vez de causar erro fatal.

## Serviço HTTP + SSE (opcional)

O pacote também inclui um serviço HTTP+SSE para um cliente remoto ou uso programático; ele é totalmente separado da CLI:

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## Benchmark

O benchmark **FinanceGym** e o ranking são mantidos em [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness).

## Citação

Se o *FinanceHarness* for útil, por favor cite nosso trabalho.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
