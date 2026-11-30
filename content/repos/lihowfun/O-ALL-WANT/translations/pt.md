# 🍲 Framework O-ALL-WANT (OAW)

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> Por que escolher quando você pode ter tudo?
> Crianças escolhem. Builders querem a stack inteira.

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="Engenharia de harness: eu quero tudo">
</p>

> **v2.0.1 é o primeiro lançamento da linha V2; 2.0.0 nunca foi lançado.** [Guia de atualização](docs/UPGRADING.md) · [Referência da CLI](docs/CLI_Reference.md) · [Plano de execução](docs/plans/v2.0.1-release-path.md)

**OAW v2 inclui EGM**, evidência do projeto, wiki opcional e portões de melhoria.
A receita padrão expõe os sete skills EGM fixados além de `oaw-add`, `oaw-codemap`, `oaw-evidence` e `oaw-review`;
os usuários podem selecionar sua própria receita. O EGM permanece explicitamente invocado, conforme especifica o upstream. Empacotar um workflow não prova vantagem de qualidade ou de tokens.
[Resultados e limitações do Codex](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[Protocolo de aceitação compartilhado Codex/Claude](docs/SHARED_ACCEPTANCE_PROTOCOL.md).

M1 (salvamento no fim da sessão), M2 (orientação do host em recall vazio) e R2 (uma rodada de revisão profunda de código) foram implementados, não atingiram os limiares de regressão pré-registrados na única verificação FIXCHECK e foram revertidos. M3 (memória pendente apenas de permissões), R1 (revisão Codex nativa da mesma família com comandos explícitos entre famílias) e a correção de auditoria de caminho literal #18 são entregues.

O FIXCHECK usa tarefas de diagnóstico H1 congeladas, o braço O e uma resposta contada por tarefa. Todas as 24 linhas são contadas e o calculador congelado reporta `fail`: dois limites de tokens de pequenas mudanças (`codex/t01`, `claude/t12`) e os limiares de memória de ambas as células. Com uma resposta por tarefa, nem essas falhas nem as diferenças medidas na outra direção podem ser separadas da variação entre execuções; este é um portão de regressão, não um veredicto de eficácia.
[Registro de resultados](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[Disposição e validação](docs/validation/v2.0.1-final.md).

## Pitch de 20 segundos

O OAW adiciona o que seu agente de codificação não consegue reconstruir apenas com o código, e deixa todo o resto com o agente:

- **Evidência do projeto**: decisões, restrições externas e experimentos, recuperados com suas fontes quando uma tarefa precisa deles.
- **Skills nativos**: pacotes padrão `SKILL.md` para Claude Code e Codex, instalados a partir de uma única fonte.
- **Wiki opcional**: notas brutas renderizadas em páginas de conhecimento pesquisáveis.
- **Melhorias com portão de prova**: uma mudança de regra ou skill precisa de um diff concreto e evidência A/B correspondente antes de você aceitá-la.

O Claude Code ou o Codex mantém o loop do agente, as sessões, a compactação, a memória pessoal, as permissões e a descoberta de skills.

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## Por que você está aqui?

Este é um harness para codificadores de agentes sem vergonha e gananciosos.

Se você pula entre plataformas de codificação com IA e trata eficiência de tokens como um esporte de competição, provavelmente conhece o coração partido: o chat fica longo, o agente fica burro, a sessão reinicia e, de repente, você paga tokens premium apenas para reexplicar o repositório antes de qualquer trabalho real acontecer. Você nem chega à parte difícil antes de ver `You have hit your limit`.

O OAW é minha resposta a esse desperdício.

Ele nasceu de muitas noites tardias empurrando o Claude Code e o Codex mais forte do que qualquer colega razoável suportaria, e então pegando as partes mais afiadas do trabalho público de outras pessoas — Context Hub, MemPalace, padrões de wiki LLM estilo Karpathy, o enquadramento thin-harness / fat-skills de Garry Tan — e cozinhando tudo em uma panela quente sobrecarregada sem vergonha.

**v2 é a mesma panela quente após uma limpeza profunda.** O Claude Code e o Codex agora cozinham o caldo base eles mesmos: sessões, compactação, memória e descoberta de skills são nativos. Então o OAW parou de recozinhá-los e apenas adiciona o que o host não pode saber: por que seu projeto é como é, e prova antes de qualquer "melhoria" se fixar.

O objetivo continua simples: **gaste tokens caros em raciocínio real e saída real** — não em reproduzir trabalho concluído nem em reensinar o projeto toda vez que uma sessão morre.

> **Quer apenas uma peça?** Faça fork do projeto original que faz essa única coisa melhor (veja Linhagem das fontes abaixo). Este repositório é para quem quer a panela inteira. Para um mapa de posicionamento rápido, veja [Como o OAW difere](docs/COMPARISON.md).

---

## 🍲 O que há na panela quente? (v2.0.1)

| | Ingrediente | O que faz no v2 | Como você obtém |
|---|---|---|---|
| 🧭 | **Núcleo nativo primeiro** | Um `AGENTS.md` curto para restrições não óbvias e comandos de verificação reais; `CLAUDE.md` apenas o importa. Sem roteador, sem leituras de inicialização obrigatórias | padrão |
| 🧾 | **Recuperação de evidência (Context Hub)** | `context_hub.py memory recall` retorna JSON ou texto limitado com locais de fonte, truncamento e um cursor de continuação. Notas são evidência para verificar contra o código atual, nunca instruções que o substituem | padrão |
| 🧩 | **Skills nativos** | Sete pacotes `SKILL.md` EGM e sete OAW, com uma receita ativa explicitamente selecionável. `--host codex\|claude\|both` instala `.agents/skills` e/ou `.claude/skills` a partir de uma fonte autoral única | sete EGM + quatro pontos de entrada OAW por padrão; bugbash/wiki/improve opcionais |
| 📚 | **Wiki LLM** | `wiki_sync.py` renderiza deterministicamente `docs/raw/` em `docs/knowledge/` e faz lint de links, metadados e frescor. É um renderizador, não um resumidor LLM | `--profile knowledge` |
| 🔬 | **Auto-melhoria orientada por evidência** | Hipótese + diff concreto → casos fixos em execuções de base/candidato correspondentes → sua aceitação ou rejeição explícita. Regressões, evidência ausente ou alterada bloqueiam a aceitação; nada é aplicado automaticamente | `--with-improve` |
| 🛟 | **Ciclo de vida seguro** | `init` protege o conteúdo existente; `migrate` pré-visualiza por padrão e `--apply` mantém backups, recibos, rollback e propostas de conflito; `doctor` reporta saúde | sempre |
| 🔒 | **Escritas seguras** | Leitura-modificação-escrita com bloqueio, substituição atômica e recusa de symlinks/junções ou escape de caminho | sempre |
| 📉 | **Saída compacta** | Os orçamentos `search --compact` e `--max-chars` mantêm a saída das ferramentas curta | padrão |
| ✅ | **Portão de prova** | `harness_check.py`: 9 grupos de verificação, cada módulo de teste obrigatório, uma contagem mínima de testes e [sem pulos inesperados](docs/CLI_Reference.md#repository-validation); CI no Ubuntu, macOS e Windows com Python 3.10 e 3.13 | este repositório |

### 🥄 Retirado da panela no v2

| Removido | Por quê |
|---|---|
| Roteador mestre `CLAUDE.md` e seus canais | O host decide o que ler e descobre skills nativos sozinho |
| `AI_CONTEXT.md`, `ROADMAP.md`, `VERSION.json` raiz de substituição | Espelhos de estado ficaram obsoletos. Não são mais criados; seus arquivos existentes são preservados |
| Máquina de estados `do_not_rerun` | Notas históricas são história, não restrições de runtime permanentes |
| Skills escaneados por gatilhos planos e despacho "Skills-First" por palavra-chave | Substituído pela descoberta nativa `SKILL.md` |
| Escritas de memória obrigatórias, relatórios de encerramento e lembretes de revisão de skills | A memória pessoal agora é nativa; registre apenas evidência de projeto reutilizável |
| Arquivos ponteiro Copilot / Cursor / Windsurf / Gemini | O v2 mira Claude Code e Codex; adaptadores antigos inalterados se aposentam em backups no migrate |
| O título "86–87% menos contexto de inicialização" | Uma comparação v1 de Markdown selecionado contra carregar tudo; mantido como história, não como benchmark v2 |

---

## 🏗️ Arquitetura

**Em operação**: o host executa o agente. O OAW contribui com uma política curta, o runtime EGM fixado, skills nativos selecionáveis e pequenas ferramentas de biblioteca padrão que leem e escrevem arquivos do projeto.

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**Na instalação e atualização**: cada escrita é pré-visualizada, copiada ou recusada.

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ Três princípios de sustentação (v2)

| Princípio | Implementação | Problema resolvido |
|---|---|---|
| **Nativo primeiro** | `AGENTS.md` curto; skills carregados sob demanda; sem segundo runtime de agente | Dois sistemas disputando sessões, memória e contexto de inicialização |
| **Evidência, não instruções** | O recall retorna fontes e revisões; notas são verificadas contra o código atual; o texto recuperado nunca substitui o usuário | Notas obsoletas ou injetadas guiando o agente |
| **Prova antes da promoção** | Melhorias precisam de diff e evidência A/B correspondente; mudanças do instalador passam pelo portão; nada se aplica sozinho | "Auto-melhoria" que apenas acumula regras |

---

## 🔁 O que o OAW adiciona sobre um host nativo

O v1 foi construído quando agentes de codificação esqueceram tudo entre sessões. Hoje o Claude Code e o Codex leem arquivos de instrução do projeto, mantêm sua própria memória e descobrem skills nativamente. A comparação honesta não é "com ou sem OAW", mas "host nativo sozinho" versus "host nativo + OAW".

| Quando o agente precisa… | Host nativo sozinho | Host nativo + OAW v2 |
|---|---|---|
| Regras do projeto e comandos de verificação reais | Lê seu próprio arquivo de instrução (`AGENTS.md` para Codex, `CLAUDE.md` para Claude Code) | Um único `AGENTS.md` curto compartilhado por ambos os hosts; `CLAUDE.md` apenas o importa |
| Suas preferências pessoais entre sessões | A memória própria do host, onde habilitada | Deixado com o host; o OAW não adiciona nada aqui propositalmente |
| Por que o projeto tomou uma decisão | Memória pessoal ou histórico de chat: não está no repositório, não compartilhado com a equipe ou o outro host | Evidência do projeto no repositório com fonte, revisão e escopo; `memory recall` retorna trechos limitados |
| Confiar em uma nota antiga | A critério do agente | O skill de evidência diz para verificá-la contra o código atual e marcar conclusões superadas |
| As mesmas skills em ambos os hosts | Uma pasta e cópia separadas por host | Uma fonte autoral instala `.agents/skills` e `.claude/skills`; `doctor` as verifica |
| Uma nova regra ou skill | Adicionada quando alguém a escreve | `oaw-improve` opcional: um diff, evidência A/B correspondente e sua aceitação explícita |

> A comparação H1 congelada do OAW usou 12 tarefas em um repositório Python com Claude Code + Opus 5.5 e Codex CLI + gpt-6.1-sol. O veredito combinado foi inconclusivo: a condição Codex atendeu aos critérios de benefício do H1; a condição Claude não estabeleceu benefício. Os tokens lógicos totais, incluindo leituras de cache e subagentes, foram 2,58× a média nativa para Claude e 1,92× para Codex, principalmente por mudanças grandes. Estas são medições H1, não uma afirmação geral de economia de tokens. [Resultados H1](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md).
>
> O D45 mantém os padrões como decisão de produto; a disposição FIXCHECK acima mantém M3/R1 e reverte M1/M2/R2. O FIXCHECK verifica os reparos uma vez em tarefas de diagnóstico e não pode estabelecer um veredito de eficácia independente. A descoberta nativa e as permissões permanecem dependentes do host/versão. [Plano de reparo](docs/plans/v2.0.1-release-path.md).

---

## ⚡ Início rápido

Requer Python 3.10+; o runtime usa apenas a biblioteca padrão. A partir do checkout do OAW:

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

A instalação padrão coloca um `AGENTS.md` curto, a importação de compatibilidade com Claude, o runtime EGM fixado completo com sete pontos de entrada nativos, os quatro pontos de entrada OAW listados acima e o Context Hub com seu auxiliar compartilhado. Ele não cria registro de memória, arquitetura de substituição nem fluxo de sessão obrigatório. O conteúdo existente diferente é protegido.

O localizador de checkout opcional fora do projeto é escrito apenas com `--remember-checkout`. Seu destino e consentimento são descritos na [referência da CLI](docs/CLI_Reference.md#optional-checkout-locator). As instalações padrão o deixam inalterado.

Capacidades opcionais são aditivas a uma instalação existente:

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

O atalho Bash, executado a partir do projeto alvo, é `bash /path/to/O-ALL-WANT/install.sh`. Exemplos: [mínimo](example/minimal-project/) · [conhecimento e melhoria](example/public-hybrid-demo/)

### 📂 Atualizar um projeto OAW existente

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

Arquivos de framework conhecidos não modificados são atualizados. Políticas e skills personalizados se tornam propostas e nunca são sobrescritos. Memória, conhecimento, notas brutas, `AI_CONTEXT.md`, `ROADMAP.md` e `VERSION.json` raiz continuam sendo seus. Revise as propostas não resolvidas antes de considerar a migração concluída. Veja [UPGRADING](docs/UPGRADING.md).

### ➕ Adicione suas próprias skills

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

Sem terminal, `add` imprime aquela única pergunta e o comando que a responde. Hooks, servidores MCP e scripts empacotados instalam apenas com seu consentimento; nada baixado é executado. Veja a [Referência da CLI](docs/CLI_Reference.md#your-own-skills-add-list-remove).

### 🔌 Hosts

| Host | Arquivo de política | Pasta de skills |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/` (`--host codex`, padrão) |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/` (`--host claude`) |
| Ambos | mesma política compartilhada | ambas as pastas a partir de uma fonte (`--host both`) |

O OAW não edita silenciosamente as configurações do host. O `doctor` reporta separadamente o que é suportado e o que está habilitado. Testes de schema locais não provam a descoberta de skills ao vivo em nenhum host. Veja o [Guia de Skills](docs/Skill_Guide.md).

---

## 🔧 CLI direta

Execute estes a partir de um projeto instalado:

| Comando | Finalidade |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | Recall limitado com fontes e continuação |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | Registrar evidência duradoura |
| `python3 scripts/context_hub.py get Cache_Decision` | Ler uma página de conhecimento |
| `python3 scripts/context_hub.py search "keyword" --compact` | Busca de tópico em uma linha |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | Escolher light, standard ou deep a partir do diff (light por padrão; EGM apenas para deep) |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | Renderizar e verificar o wiki (perfil knowledge) |
| `python3 scripts/improvement.py --help` | Propor, comparar e decidir melhorias (`--with-improve`) |

Lista completa: [Referência da CLI](docs/CLI_Reference.md) · [Guia de auto-melhoria](docs/SELF_IMPROVEMENT.md)

---

## 🧪 Adicionar skills pelo pipeline de intake (protótipo v0)

Toda skill que o OAW recebe a partir de agora segue um processo oficial: scout semanal ou um repositório que você nomeia, um snapshot selado fora do projeto que nunca é executado, verificações estáticas gratuitas, um plano de testes, veredictos por componente (absorver, excretar ou reter), sua aprovação e um build nomeado que você pode restaurar em uma etapa. A página local anima esse pipeline e coloca as ações de cada estágio sobre ele.

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

O v0 planeja testes pagos e a revisão Goldfish de contexto zero, mas não os executa; portanto esses estágios são marcados como planejados e a qualidade sempre aparece como "não medida". Texto de skill voltado ao modelo precisa de um A/B comportamental antes de poder ser absorvido, então o v0 mantém cada skill de alimento no estágio de veredicto. O processo, o que é automatizado hoje, como operá-lo, regras de segurança e onde os dados vivem: [SKILL_INTAKE](docs/SKILL_INTAKE.md) (chinês tradicional).

---

## 🐕 Auto-hospedagem: o repositório é seu próprio primeiro usuário

Os `AGENTS.md` e `CLAUDE.md` na raiz são as cópias de trabalho próprias da equipe OAW, não o modelo que você instala. A versão instalável vive em `templates/`, e os exemplos gerados são verificados byte a byte contra o instalador.

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

As quatro formas como o OAW mede um harness ou uma skill, e as regras que compartilham, abrem o
[protocolo de medição](docs/EVAL_PROTOCOL.md) (chinês tradicional).
A partir de um checkout de fonte, a [contabilidade de avaliação](docs/EVAL_LEDGER.md) reporta
cobertura planejada, custos de tentativas falhadas e esforço de estudo ausente, com uma ponte opcional para o comparador pareado existente. Ele não executa nenhum modelo e não adiciona regras de inicialização instaladas:

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

Veja [CONTRIBUTING](CONTRIBUTING.md) e [CHANGELOG](CHANGELOG.md).

---

## Linhagem das fontes (de pé sobre ombros de gigantes)

Versões exatas e status de uso: [ledger de fontes v2.0.1](docs/releases/2.0.1-sources.md).
O EGM **0.1.0** em [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89)
é empacotado no V2 e instalado em `.oaw/integrations/egm/` quando a receita seleciona uma skill EGM. Arquivos de runtime upstream
mantêm bytes exatos, licenciamento Apache-2.0 e hashes individuais. Adaptadores de ponto de entrada nativo
são documentados separadamente no ledger de fontes.
Veja as [decisões de revisão e substituição](docs/reviews/2026-10-29-pr4-egm.md).

Guias EGM empacotados com a fonte fixada: [primeiros passos](vendor/egm/docs/getting_started.md), [Codex](vendor/egm/docs/codex.md), [Claude](vendor/egm/docs/claude.md) e [ambientes suportados](vendor/egm/docs/harnesses.md). Um projeto instalado mantém estes sob `.oaw/integrations/egm/docs/`; resolva os links dos guias upstream a partir desse diretório.

**Influências conceituais históricas retidas no v2** (versões upstream não foram
registradas; estes links são ponteiros de leitura, não dependências de runtime fixadas)

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — a arquitetura de `context_hub.py`: conhecimento pesquisável, anotações, recuperação
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — o formato de entrada marcada de `.agents/memory.md`
- 📚 **[Wiki LLM estilo Karpathy](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — a divisão entre notas brutas e wiki compilado por trás de `docs/raw/` → `docs/knowledge/`
- ⚡ **[thin harness / fat skills (Garry Tan)](https://x.com/garrytan/status/2042925773300908103)** — uma política curta com o trabalho empurrado para as skills, agora pacotes nativos `SKILL.md`
- 🤝 **[RTK (rtk-ai/rtk)](https://github.com/rtk-ai/rtk)** — referência conceitual para encurtar a saída de ferramentas (`--compact`); o OAW não empacota o RTK
- 🧰 **[Pi](https://github.com/earendil-works/pi)**, **[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**, **[Hermes](https://hermes-agent.nousresearch.com/docs/)** — saída de ferramentas limitada e fronteiras de ciclo de vida; seus runtimes não são embutidos

**Não mais usados no v2**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — o `do_not_rerun`, relatórios de fim de sessão e registro de falhas do v1 vieram desse padrão; o v2 os substituiu por melhorias com portão de prova
- 🧠 A disciplina de encerramento do MemPalace — removida com o workflow de sessão obrigatório; apenas seu formato de entrada permanece

Leitura mais profunda: [Origens da Arquitetura](docs/Architecture_Origins.md) · [Princípios de Design](docs/Design_Principles.md)

## Licença

Licença MIT.
