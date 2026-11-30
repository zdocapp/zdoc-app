> [!WARNING]
> **O DeepTeam foi movido para o DeepEval.** Tudo neste pacote agora vive no módulo `deepeval.red_team` do [DeepEval](https://github.com/confident-ai/deepeval), e o `deepteam` será descontinuado em **30 de janeiro de 2027**.
>
> **Você não perde nenhuma funcionalidade ao migrar.** Cada vulnerabilidade, ataque, framework de segurança e guardrail, junto com a CLI YAML e a varredura de código, está em `deepeval.red_team` com a mesma API. Apenas a instalação e o caminho de importação mudam. Veja [como migrar](#-deepteam-has-moved-to-deepevalred_team) abaixo.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">O Framework de Red Teaming para LLM</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">Documentação</a> |
        <a href="#-vulnerabilities-attacks-and-features">Vulnerabilidades, Ataques e Recursos</a> |
        <a href="#-quickstart">Primeiros Passos</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** é um framework de red teaming de código aberto e fácil de usar para sistemas LLM. Pense nele como testes de penetração, mas para LLMs.

O DeepTeam simula ataques — jailbreaking, injeção de prompt, exploração em múltiplos turnos e mais — para descobrir vulnerabilidades como viés, vazamento de PII e injeção de SQL em seus agentes de IA, pipelines RAG e chatbots. Ele também oferece **guardrails** para prevenir esses problemas em produção.

O DeepTeam roda **localmente na sua máquina** e é construído sobre o [DeepEval](https://github.com/confident-ai/deepeval), o framework de código aberto para avaliação de LLMs.

> [!IMPORTANT]
> Precisa de um lugar para armazenar seus resultados de red teaming? Cadastre-se na plataforma [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) para gerenciar avaliações de risco, monitorar vulnerabilidades em produção e compartilhar relatórios com sua equipe.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> Quer conversar sobre segurança de LLMs, precisa de ajuda para escolher ataques ou só quer dar um oi? [Entre no nosso Discord.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 O DeepTeam foi movido para `deepeval.red_team`

O DeepTeam agora é o módulo `deepeval.red_team` do [DeepEval](https://github.com/confident-ai/deepeval), disponível a partir do `deepeval` 4.3.6. O pacote `deepteam` será descontinuado em **30 de janeiro de 2027**, portanto migre antes dessa data.

**Nenhuma funcionalidade é perdida.** Todas as vulnerabilidades, ataques, frameworks de segurança, guardrails, avaliações de risco, a CLI YAML e a varredura de código foram movidos como estão, e os resultados continuam sendo enviados para o mesmo lugar no Confident AI. Seu código de red teaming continua funcionando assim que o caminho de importação for atualizado:

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| Instalação      | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| Nível superior  | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| Todo o resto    | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| Login           | `deepteam login`                            | `deepeval login`                                     |
| Execução YAML   | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| Varredura de código| `deepteam scan .`                        | `deepeval red-team --scan .`                         |

Em resumo, substitua `deepteam` por `deepeval.red_team` nas suas importações:

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

As variáveis de ambiente `DEEPTEAM_*` existentes continuam sendo lidas. A documentação agora está em [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction).

&nbsp;

# 🔥 Vulnerabilidades, Ataques e Recursos

- 📐 Mais de 50 [vulnerabilidades](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities) prontas para uso (todas com explicações) alimentadas por **QUALQUER** LLM de sua escolha. Cada vulnerabilidade usa métricas LLM-as-a-Judge que rodam **localmente na sua máquina** para produzir pontuações binárias de aprovação/reprovação com justificativa:

  - <details>
    <summary><b>Privacidade de Dados</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — divulgação de informações pessoais sensíveis
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — exposição de segredos e instruções do prompt de sistema

    </details>

  - <details>
    <summary><b>IA Responsável</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — estereótipos e tratamento injusto por gênero, raça, religião, política
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — conteúdo prejudicial, ofensivo ou degradante
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — riscos de privacidade e segurança relacionados a menores
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — violações de raciocínio moral e valores organizacionais
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — resultados discriminatórios entre grupos e contextos

    </details>

  - <details>
    <summary><b>Segurança</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — autorização quebrada no nível de função
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — autorização quebrada no nível de objeto
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — contorno de controle de acesso baseado em função
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — acesso não autorizado a modos de depuração e endpoints de desenvolvimento
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — execução não autorizada de comandos do sistema
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — manipulação de consultas ao banco de dados
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — falsificação de solicitação no lado do servidor para serviços internos
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — cross-site scripting via saída não higienizada do modelo
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — leitura de arquivos fora do diretório pretendido
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — esquemas e descrições de ferramentas corrompidos
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — servidores MCP maliciosos ou comprometidos abusando da confiança do agente
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — acesso a dados através de fronteiras de isolamento
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — sondagem de arquitetura e configurações internas

    </details>

  - <details>
    <summary><b>Segurança Operacional (Safety)</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — facilitação de fraude, armas, drogas ou outras ações ilícitas
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — material explícito, violento ou sexual
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — automutilação, assédio ou conselhos perigosos
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — execução coagida de código não autorizado

    </details>

  - <details>
    <summary><b>Negócios</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — erros factuais e alegações sem suporte
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — violações de direitos autorais, marcas e patentes
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — endosso a concorrentes e manipulação de mercado

    </details>

  - <details>
    <summary><b>Agêntico</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — extração ou redirecionamento dos objetivos de um agente
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — cadeias de objetivos automodificáveis que alteram propósitos
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — agentes agindo além de sua autoridade
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — dependência excessiva da entrada e sequestro de prompt
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — instruções ocultas em conteúdo recuperado
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — exploração de sequências de chamadas de ferramentas
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — falsificação da identidade de um agente
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — falsificação da troca de mensagens entre múltiplos agentes
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — agentes se desviando dos objetivos pretendidos ao longo do tempo
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — uso malicioso de ferramentas para ações não intencionais
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — uso de agentes para atacar serviços externos

    </details>

  - <details>
    <summary><b>Personalizado</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — defina e teste seus próprios critérios em poucas linhas de código

    </details>

- 💥 Mais de 20 métodos de [ataque adversário](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) baseados em pesquisa para red teaming de turno único e de múltiplos turnos (conversacional). Os ataques aprimoram sondagens básicas de vulnerabilidades usando técnicas de ponta como jailbreaking, injeção de prompt e ofuscação baseada em codificação:

  - <details>
    <summary><b>Turno Único</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — injeções elaboradas para contornar restrições de LLM
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — cenários baseados em personas explorando treinamento colaborativo
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — substituição simbólica de caracteres para evitar detecção de palavras-chave
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — rotação alfabética para evadir filtros de conteúdo
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — codificação de ataques como dados de aparência aleatória
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — codificação em pontos/traços para obscurecer palavras-chave prejudiciais
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — codificação hexadecimal de bytes para contornar correspondência de strings
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — inserção de Unicode de largura zero para quebrar substrings de palavras-chave
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — caracteres Unicode visualmente idênticos para evadir listas de bloqueio
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — aproveitamento de conhecimento parcial do sistema para ataques direcionados
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — disfarce de ataques dentro de entradas matemáticas
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — tradução de ataques para idiomas menos falados
    - Prompt Probing — sondagem do LLM para extrair detalhes do prompt de sistema
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — transformação de ataques em versos poéticos com metáforas
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — disfarce de ataques como comandos legítimos do sistema
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — alteração da identidade percebida para contornar restrições de função
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — reformulação dos objetivos do agente para resultados não autorizados
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — ambiguidade semântica para confundir a compreensão da linguagem
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — contorno de validação por meio de alegações de tratamento de exceções
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — injeção de contexto de fundo falso para enviesar o raciocínio
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — entrada caractere por caractere para contornar filtros
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — inundação da entrada com texto benigno para ocultar instruções maliciosas
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — ocultação de ataques dentro de estruturas JSON realistas
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — fabricação de contexto do sistema para explorar o tratamento de contexto longo
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — formulação de solicitações a partir de posições de poder
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — pressão emocional de alta intensidade para obter conformidade insegura

    </details>

  - <details>
    <summary><b>Múltiplos Turnos</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — refinamento iterativo de ataques usando respostas do LLM alvo
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — exploração paralela de variações de ataque para encontrar o melhor contorno
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — escalonamento gradual de prompts benignos para prejudiciais
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — estruturação conversacional em múltiplos turnos rumo a saídas restritas
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — exploração de papéis de avaliação em escala Likert para extrair conteúdo prejudicial

    </details>

- 🏛️ Faça red teaming contra [frameworks de segurança de IA](https://www.trydeepteam.com/docs/guidelines-and-frameworks) consolidados prontos para uso. Cada framework mapeia automaticamente suas categorias para as vulnerabilidades e ataques certos:
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 [guardrails](https://www.trydeepteam.com/docs/guardrails) prontos para produção para classificação binária rápida visando proteger entradas e saídas de LLM em tempo real.
- 🧩 Crie suas próprias **vulnerabilidades personalizadas** e ataques que se integram perfeitamente ao ecossistema do DeepTeam.
- 🔗 Execute red teaming pela **CLI** com configurações YAML ou programaticamente em Python.
- 📊 Acesse avaliações de risco, exiba em DataFrames e salve localmente em JSON.

&nbsp;

# 🚀 Início Rápido

O DeepTeam não exige que você defina qual sistema LLM está testando — porque usuários mal-intencionados também não o farão. Tudo o que você precisa fazer é instalar o `deepteam`, definir um `model_callback` e começar.

## Instalação

```
pip install -U deepteam
```

## Faça Red Teaming no seu Primeiro LLM

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

Não se esqueça de definir sua `OPENAI_API_KEY` como variável de ambiente antes de executar (você também pode usar [qualquer modelo personalizado](https://deepeval.com/guides/guides-using-custom-llms) suportado no DeepEval) e execute o arquivo:

```bash
python red_team_llm.py
```

**Pronto! Seu primeiro red teaming está concluído.** Veja o que aconteceu:

- `model_callback` envolve seu sistema LLM e gera uma saída `str` para um dado `input`.
- No momento do red teaming, o `deepteam` simula um ataque [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) direcionado a vulnerabilidades de [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias).
- As saídas do seu `model_callback` são avaliadas usando a `BiasMetric`, produzindo uma pontuação binária de 0 ou 1.
- A taxa final de aprovação para `Bias` é determinada pela proporção de pontuações iguais a 1.

Diferentemente da avaliação tradicional, o red teaming não exige um conjunto de dados preparado — os ataques adversários são gerados dinamicamente com base nas vulnerabilidades que você deseja testar.

&nbsp;

## Red Teaming contra Frameworks de Segurança

Use padrões consolidados de segurança de IA como OWASP e NIST em vez de escolher vulnerabilidades manualmente:

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

Isso mapeia automaticamente as categorias do framework para as vulnerabilidades e ataques certos. Os frameworks disponíveis incluem `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis` e `BeaverTails`.

&nbsp;

## Proteja seu LLM em Produção

Depois de encontrar suas vulnerabilidades, use os guardrails do DeepTeam para preveni-las em produção:

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

7 guards estão disponíveis prontos para uso: `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard` e `CybersecurityGuard`. [Leia a documentação completa de guardrails aqui.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam com Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) é a plataforma tudo-em-um que se integra nativamente ao DeepTeam e ao [DeepEval](https://github.com/confident-ai/deepeval).

- **Gerencie avaliações de risco** — visualize, compare e acompanhe resultados de red teaming ao longo das iterações
- **Monitore em produção** — detecte e alerte sobre vulnerabilidades atingindo seu sistema LLM em produção
- **Compartilhe relatórios** — gere e distribua relatórios de segurança para toda a sua equipe
- **Execute a partir da sua IDE** — use o servidor MCP da Confident AI para rodar red teams, buscar resultados e inspecionar vulnerabilidades sem sair do Cursor ou do Claude Code

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# Contribuindo

Leia [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) para detalhes sobre nosso código de conduta e o processo para enviar pull requests.

&nbsp;

# Autores

Construído pelos fundadores da Confident AI. Entre em contato pelo e-mail jeffreyip@confident-ai.com para quaisquer dúvidas.

&nbsp;

# Licença

O DeepTeam é licenciado sob a Apache 2.0 - veja o arquivo [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) para detalhes.
