# ADA: o braço matemático para LLMs

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ Dê uma estrela ao ADA</b></a> se ele poupar uma tarde sua ·
  <a href="https://automated-data-analyst.streamlit.app/">Experimente no navegador</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">Documentação</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">Novidades da versão 0.8.0</a>
  <br>
  <sub>Leia em <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA (Automated Data Analyst) é a parte de um modelo de linguagem que faz a
matemática. Aponte-o para dados em CSV ou Excel e pergunte com palavras simples:
ele calcula a resposta com pandas, SciPy e statsmodels e retorna o número com
seu cálculo e as linhas por trás dele, ou recusa informando o motivo. Ele também
verifica números declarados sobre os dados: verificados, ou não verificados com
o motivo e a única pergunta que resolveria a questão.

Um modelo nunca mais precisa fazer aritmética de cabeça. Isso ajuda o Claude e
o Codex, e ajuda ainda mais os modelos de código aberto: um modelo local pequeno
executado com Ollama, llama.cpp, vLLM ou LM Studio só precisa escolher a
ferramenta e ler a resposta. O ADA é um pacote Python, uma linha de comando e um
conjunto de definições de ferramentas que qualquer modelo com function calling
pode usar.

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## Dê um braço matemático a um modelo de linguagem

**Converse com um modelo local.** Com o [Ollama](https://ollama.com) em execução:

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

O modelo, de 1,4 GB em quatro núcleos de processador sem GPU, escolheu a
ferramenta; o ADA calculou cada número e mostrou como. Cada chamada de ferramenta
e seu resultado são impressos acima da resposta.

**Adicione o ADA a um aplicativo que aceite servidores MCP**: LM Studio, Jan,
Claude Desktop, Cursor, VS Code, Cline e outros. Coloque isto no seu `mcp.json`:

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Para o Open WebUI, execute `ada mcp --http` e adicione
`http://127.0.0.1:8000/mcp` como um servidor MCP (Streamable HTTP) em External
Tools.

**No seu próprio código**, `ada.chat.chat(question, "penguins.csv", model=...)`
executa o loop completo, ou passe `tools.definitions()` ao modelo e execute as
chamadas dele com `tools.run`:

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

[ADA como ferramenta matemática de um modelo de linguagem](docs/llm-tools.md)
traz a configuração para cada aplicativo, quais modelos locais funcionam, loops
com a API da Anthropic, LangChain e LangGraph, e o que retorna de cada chamada.

## Verificar um número

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` significa este número, a partir destas linhas, por este cálculo, com
as suposições listadas. `unverified` não significa falso: apenas o motivo
`failed_check` indica que os dados fornecem outro número. `--json` retorna o
registro completo, e `ada.check_claim(...)` faz o mesmo em Python. Veja
[Verificando afirmações](docs/reference/claims.md) para os motivos, intervalos
e unidades.

## Fazer a aritmética com exatidão

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()` e a ferramenta `ada_compute` resolvem uma
expressão com frações e inteiros exatos, escrevem cada passo com os valores
combinados e informam cada convenção em que se baseiam (-2^2 é -4). Uma
expressão que admite duas leituras é recusada com ambos os valores, assim como
qualquer coisa que não seja um número real. Um modelo escreve a expressão e lê
a resposta em vez de carregar dígitos por conta própria. Veja
[Aritmética exata](docs/reference/compute.md).

Dada uma equação, o mesmo comando e ferramenta a resolvem: equações lineares e
sistemas em incógnitas de uma letra, equações polinomiais em uma incógnita e
sistemas de equações polinomiais com número finito de soluções, mantendo frações
exatas, descartando valores que dividiriam por zero e verificando cada resposta
como último passo. `x^2 - 3x + 1 = 0` retorna (3 - sqrt(5))/2 e
(3 + sqrt(5))/2, e `x*y = 6; x + y = 5` retorna x = 2, y = 3 ou x = 3, y = 2; um
valor sem forma exata vem acompanhado de um intervalo em que ele se encontra.
Uma fórmula é resolvida para uma de suas letras:
`solve h = v*t - g*t^2/2 for t` retorna t = (v ± sqrt(-2g*h + v^2))/g com as
condições necessárias (g ≠ 0 e o número sob a raiz não negativo). Veja
[Álgebra](docs/reference/algebra.md).

`ada.check_arithmetic(text)` verifica cada equação em uma resposta resolvida,
para que um modelo possa raciocinar com suas próprias palavras e ser avisado de
cada deslize com o valor correto. Ele lê texto simples e o LaTeX usado em
respostas de problemas de competição (`\frac{14}{3}`, `\sqrt{27} = 3\sqrt{3}`,
`\binom{6}{2}`). Com treze modelos locais pequenos no GSM8K e GSM-Hard, a
verificação transformou 167 respostas erradas em certas e 5 respostas certas em
erradas. Quando os números são grandes, um modelo que escreve o problema como
equações para o ADA resolver se sai ainda melhor: o llama3.2:3b acerta 195 de
300 problemas do GSM-Hard dessa forma, contra 86 sozinho
([benchmarks](benchmarks/README.md)).

## Calcular uma resposta ou mapear uma pasta

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` pergunta o que a análise deve descobrir, o que é uma linha e cada
escolha que o ADA faria por padrão, com sua resposta proposta; `ada ask` e
`ada claim` recebem o arquivo editado. Quando uma resposta depende de uma
escolha, como deixar linhas de World e regiões fora de uma média, ela informa
qual, e `--decide` escolhe a outra ([Decisões](docs/reference/decisions.md)).
Uma pergunta ou afirmação sobre uma pasta é respondida a partir do arquivo que
se encaixa, ou de dois arquivos unidos por um vínculo do qual o ADA tem
certeza. Uma pergunta que o ADA não consegue responder volta recusada, com o
motivo. Veja [Perguntar ao ADA](docs/reference/ask-ada.md) e
[Lendo uma pasta de tabelas](docs/reference/folder.md).

Antes de responder, o ADA relata as linhas que deixou de fora e por quê, conta
cada sujeito uma vez quando várias linhas vêm de um mesmo sujeito, avisa quando
grupos invertem um valor agregado, soma a coluna de contagem de uma tabela de
contagens e dá um motivo em vez de um número quando os dados são escassos
demais.

`ada analyze data.csv` dá uma primeira olhada em qualquer tabela: problemas nos
dados, quais grupos diferem, o que se relaciona com o quê e o que muda ao longo
do tempo, cada um com seu cálculo.

## Usar a partir do Claude Code ou Codex

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

Também pode ser instalado como plugin
([como](plugins/automated-data-analyst/README.md)). A
[skill](ada/skills/ada/SKILL.md) faz com que o assistente deixe a aritmética
para o ADA, verifique cada número que afirma com `ada claim` e faça a pergunta
do ADA para você em vez de escolher uma interpretação por conta própria.

## O que ele ainda não faz

Números que exigem juntar três arquivos, muitas formulações ("horsepower" para
`hp`, inclinações, vários números em uma única afirmação) e algumas colunas de
ano lidas como números em vez de datas. Esses casos voltam como não verificados
ou recusados com um motivo. Veja
[Ainda não coberto](docs/reference/claims.md#not-covered-yet).

## Progresso

73 casos em 20 conjuntos de dados públicos, com cada valor esperado calculado
separadamente com pandas, SciPy e statsmodels; um quinto dos casos de cada
conjunto são casos de retenção (holdout), apenas avaliados
([detalhes](results/verification/README.md)).

| | ADA 0.5.0 | Agora |
|---|---|---|
| Casos de desenvolvimento | 9/58 | 50/58 |
| Casos holdout | 0/15 | 14/15 |
| Veredictos errados em afirmações | | 0/35 |
| Afirmações verdadeiras verificadas | 0/25 | 23/25 |
| Afirmações falsas detectadas | 0/7 | 6/7 |

Cada alteração também é avaliada em rodadas de novos dados públicos, seis
conjuntos de dados por vez de escritórios de estatística, portais municipais e
projetos de pesquisa, com afirmações escritas como em relatórios; o pull request
apresenta as pontuações.

Este é um projeto pessoal. Todas as opiniões são minhas e não representam meu
empregador.
## ADA Lab

O fluxo de pesquisa (tabelas, figuras e um rascunho de métodos a partir de um
`study.yml`), o modo de modelagem (`ada model`) e o aplicativo no navegador
estão no [ADA Lab](https://github.com/saineshnakra/ada-lab):
`pip install ada-lab`. Com ele instalado, `ada init`, `ada build`,
`ada model` e `ada app` também rodam pelo comando `ada`.

## Mais

[Toda a documentação](docs/README.md) · [Contribuindo](CONTRIBUTING.md) ·
[Créditos](docs/credits.md) · [Citação](CITATION.cff) · [Licença](LICENSE) MIT
