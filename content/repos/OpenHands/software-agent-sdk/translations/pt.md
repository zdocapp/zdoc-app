<a name="readme-top"></a>

<div align="center">
  <img src="https://raw.githubusercontent.com/OpenHands/docs/main/openhands/static/img/logo.png" alt="Logo" width="200">
  <h1 align="center">OpenHands Software Agent SDK </h1>
</div>


<div align="center">
  <a href="https://github.com/OpenHands/software-agent-sdk/blob/main/LICENSE"><img src="https://img.shields.io/github/license/OpenHands/software-agent-sdk?style=for-the-badge&color=blue" alt="MIT License"></a>
  <a href="https://openhands.dev/joinslack"><img src="https://img.shields.io/badge/Slack-Join%20Us-red?logo=slack&logoColor=white&style=for-the-badge" alt="Join our Slack community"></a>
  <br>
  <a href="https://docs.openhands.dev/sdk"><img src="https://img.shields.io/badge/Documentation-000?logo=googledocs&logoColor=FFE165&style=for-the-badge" alt="Check out the documentation"></a>
  <a href="https://arxiv.org/abs/2511.03690"><img src="https://img.shields.io/badge/Paper-000?logoColor=FFE165&logo=arxiv&style=for-the-badge" alt="Tech Report"></a>
  <a href="https://docs.google.com/spreadsheets/d/1wOUdFCMyY6Nt0AIqF705KN4JKOWgeI4wUGUP60krXXs/edit?gid=811504672#gid=811504672"><img src="https://img.shields.io/badge/SWEBench-77.6-000?logoColor=FFE165&style=for-the-badge" alt="Benchmark Score"></a>
  <br>
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=es">Español</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=fr">français</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=pt">Português</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=ru">Русский</a> |
  <a href="https://www.readme-i18n.com/OpenHands/software-agent-sdk?lang=zh">中文</a>

  <hr>
</div>

O OpenHands Software Agent SDK fornece APIs Python, TypeScript e REST para **construir agentes que trabalham com código**.

Você pode usar o OpenHands Software Agent SDK para:
* Tarefas pontuais, como criar um README para o seu repositório
* Tarefas de manutenção rotineiras, como atualizar dependências
* Tarefas complexas que envolvem múltiplos agentes, como refatorações e reescritas

Importante: os agentes podem usar a máquina local como seu workspace ou executar dentro de workspaces efêmeros (por exemplo, no Docker ou Kubernetes) usando o Agent Server.

Você pode até usar o SDK para construir novas experiências de desenvolvimento: ele é o motor por trás do [OpenHands CLI](https://github.com/OpenHands/OpenHands-CLI) e do [OpenHands Cloud](https://github.com/OpenHands/OpenHands).

Comece com alguns [exemplos](https://docs.openhands.dev/sdk/guides/hello-world) ou [confira a documentação](https://docs.openhands.dev/sdk) para saber mais.

## Início rápido

Veja como é construir com o SDK:

```python
import os

from openhands.sdk import LLM, Agent, Conversation, Tool
from openhands.tools.file_editor import FileEditorTool
from openhands.tools.task_tracker import TaskTrackerTool
from openhands.tools.terminal import TerminalTool


llm = LLM(
    model="gpt-5.5",
    api_key=os.getenv("LLM_API_KEY"),
)

agent = Agent(
    llm=llm,
    tools=[
        Tool(name=TerminalTool.name),
        Tool(name=FileEditorTool.name),
        Tool(name=TaskTrackerTool.name),
    ],
)

cwd = os.getcwd()
conversation = Conversation(agent=agent, workspace=cwd)

conversation.send_message("Write 3 facts about the current project into FACTS.txt.")
conversation.run()
print("All done!")
```

Para instruções de instalação e configuração detalhada, consulte o [Guia de introdução](https://docs.openhands.dev/sdk/getting-started).
Para desenvolvimento local a partir deste repositório, execute `make build` para instalar as dependências do workspace e os hooks de pre-commit.

## Limites do repositório

Este repositório detém o SDK Python canônico e a implementação do Agent Server, bem como o [cliente TypeScript](clients/typescript/) compatível com navegador. Ele gerencia agentes, ferramentas, conversas, workspaces, eventos, a API REST/WebSocket e o acesso tipado do cliente a essa API. [`OpenHands/OpenHands`](https://github.com/OpenHands/OpenHands) consome o cliente TypeScript como Agent Canvas, enquanto [`OpenHands/automation`](https://github.com/OpenHands/automation) gerencia agendamento, webhooks, histórico de execuções e despacho. O SDK/Agent Server executa as conversas despachadas pelo automation.

O fluxo normal é SDK/Agent Server → contrato OpenAPI → `clients/typescript` → Agent Canvas. Comportamento de backend e endpoints pertencem aos pacotes do Python SDK ou do Agent Server; acesso de cliente compatível com navegador pertence a `clients/typescript`, UI ao Agent Canvas e comportamento do ciclo de vida de automação a `automation`.

## Documentação

Para documentação detalhada, tutoriais e referência da API, visite:

**[https://docs.openhands.dev/sdk](https://docs.openhands.dev/sdk)**

A documentação inclui:
- [Guia de introdução](https://docs.openhands.dev/sdk/getting-started) - Instalação e configuração
- [Arquitetura e conceitos principais](https://docs.openhands.dev/sdk/arch/overview) - Agentes, ferramentas, workspaces e mais
- [Guias](https://docs.openhands.dev/sdk/guides/hello-world) - Hello World, ferramentas personalizadas, MCP, skills e mais
- [Referência da API do Agent Server](https://docs.openhands.dev/sdk/guides/agent-server/api-reference/server-details/alive) - Referência da API REST para o servidor de agentes remoto

## Exemplos

O diretório `examples/` contém exemplos abrangentes de uso:

- **SDK independente** (`examples/01_standalone_sdk/`) - Uso básico de agentes, ferramentas personalizadas e fluxos de trabalho principais
- **Agent Server remoto** (`examples/02_remote_agent_server/`) - Arquitetura cliente-servidor e conexões WebSocket
- **Workflows do GitHub** (`examples/03_github_workflows/`) - Integração CI/CD e fluxos automatizados
- **Skills e plugins** (`examples/05_skills_and_plugins/`) - Exemplos de AgentSkills, plugins e marketplace

## Skills para ferramentas modernas de pacotes

Se você habilitar skills públicas com `AgentContext(load_public_skills=True)`, o marketplace padrão `OpenHands/extensions` inclui, por exemplo, skills para `uv` e `deno`.
Os agentes podem obter automaticamente orientações atualizadas de gerenciamento de pacotes para repositórios que usam marcadores como `uv.lock`, `deno.json`, `deno.jsonc` ou `deno.lock`.

Consulte `examples/01_standalone_sdk/03_activate_skill.py` para ver um exemplo mínimo que ativa o carregamento de skills públicas.

## Contribuindo

Para configuração de desenvolvimento, testes e diretrizes de contribuição, consulte [DEVELOPMENT.md](DEVELOPMENT.md).

## Comunidade

- [Entrar no Slack](https://openhands.dev/joinslack) - Conecte-se com a comunidade OpenHands
- [Repositório no GitHub](https://github.com/OpenHands/software-agent-sdk) - Código-fonte e issues
- [Documentação](https://docs.openhands.dev/sdk) - Documentação completa

## Citar

```
@misc{wang2025openhandssoftwareagentsdk,
      title={The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents}, 
      author={Xingyao Wang and Simon Rosenberg and Juan Michelini and Calvin Smith and Hoang Tran and Engel Nyst and Rohit Malhotra and Xuhui Zhou and Valerie Chen and Robert Brennan and Graham Neubig},
      year={2025},
      eprint={2511.03690},
      archivePrefix={arXiv},
      primaryClass={cs.SE},
      url={https://arxiv.org/abs/2511.03690}, 
}
```
<hr>

### Obrigado aos nossos colaboradores

[![Contributors](https://assets.openhands.dev/readme/openhands-software-agent-sdk-contributors.svg)](https://github.com/OpenHands/software-agent-sdk/graphs/contributors)

<hr>

### Aprovado por engenheiros em

<div align="center">
<br/><br/>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/tiktok.svg">
  <img src="https://assets.openhands.dev/logos/external/black/tiktok.svg" alt="TikTok" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/vmware.svg">
  <img src="https://assets.openhands.dev/logos/external/black/vmware.svg" alt="VMware" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/roche.svg">
  <img src="https://assets.openhands.dev/logos/external/black/roche.svg" alt="Roche" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/amazon.svg">
  <img src="https://assets.openhands.dev/logos/external/black/amazon.svg" alt="Amazon" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/c3-ai.svg">
  <img src="https://assets.openhands.dev/logos/external/black/c3-ai.svg" alt="C3 AI" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/netflix.svg">
  <img src="https://assets.openhands.dev/logos/external/black/netflix.svg" alt="Netflix" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mastercard.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mastercard.svg" alt="Mastercard" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/red-hat.svg">
  <img src="https://assets.openhands.dev/logos/external/black/red-hat.svg" alt="Red Hat" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/mongodb.svg">
  <img src="https://assets.openhands.dev/logos/external/black/mongodb.svg" alt="MongoDB" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/apple.svg">
  <img src="https://assets.openhands.dev/logos/external/black/apple.svg" alt="Apple" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/nvidia.svg">
  <img src="https://assets.openhands.dev/logos/external/black/nvidia.svg" alt="NVIDIA" height="17" hspace="5">
</picture>
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://assets.openhands.dev/logos/external/white/google.svg">
  <img src="https://assets.openhands.dev/logos/external/black/google.svg" alt="Google" height="17" hspace="5">
</picture>
</div>
