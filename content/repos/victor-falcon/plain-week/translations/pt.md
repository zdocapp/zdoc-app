<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week: sua semana, simples e direta. Um planejador semanal minimalista e lista de tarefas." width="100%">
  </picture>
</p>

<p align="center">
  <strong>Sua semana, simples e direta.</strong><br>
  <strong>Uma semana em uma única tela. Local-first e privado: não precisa de conta, suas tarefas ficam no seu navegador e ele
  funciona offline. Gratuito e licenciado sob MIT.</strong><br>
  Gratuito no seu navegador e no seu próprio servidor; a sincronização entre dispositivos em plainweek.eu é gratuita para até 5 novas tarefas por semana,
  e um plano remove esse limite.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week em ação: digitando tarefas diretamente nos dias da semana e arrastando-as entre os dias" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="Licença: MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="Última versão"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="Testes"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="Imagem Docker no GHCR"></a>
</p>

## Comece agora

- 🌐 **Use agora em [plainweek.eu](https://plainweek.eu).** Abra e comece a planejar, sem necessidade de cadastro.
- 🐳 **Execute com Docker.** Um contêiner, SQLite em um volume, sem outros serviços. Depois abra http://localhost:8080.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **Implante no [Coolify](https://coolify.io).** Crie um recurso **Docker Compose Empty**, cole
  [o template](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml), defina o
  domínio do serviço `plainweek` e faça o deploy ([detalhes](./docs/self-hosting.md#coolify)).

> ⭐ **Se o Plain Week for útil para você, uma estrela ajuda outras pessoas a encontrá-lo.** Ideias, dúvidas ou feedback? Dê um alô nas
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions).

## Recursos

- ⚡ **Entrada rápida.** Clique em uma linha vazia, digite, pressione Enter e continue digitando. "17:30 Gym" define o horário automaticamente.
- 🔁 **Tarefas recorrentes.** Repita a cada N dias, semanalmente em quaisquer dias da semana ou mensalmente em um dia específico, com data de término opcional.
  Altere ou mova uma única ocorrência, ou esta e todas as seguintes.
- 🎨 **Cores, notas e subtarefas.** Oito cores, notas em texto simples e uma lista de verificação, tudo em um único diálogo de tarefa.
- ↔️ **Arrastar e soltar.** Reordene dentro de um dia, mova entre dias e para "Algum dia", ou solte na borda da tela para enviar uma tarefa para
  outra semana. Mouse, toque e teclado.
- 🖱️ **Botão direito para o restante.** Um menu de contexto para colorir, duplicar, excluir ou mover uma tarefa para amanhã, próxima semana ou
  "Algum dia", com opção de desfazer.
- ⌨️ **Atalhos de teclado.** h / j / k / l ou as setas para mover, H / L ou Shift ← / → para mudar de semana, T para voltar para hoje.
- 📴 **Offline-first e instalável.** Os dados ficam no IndexedDB; o aplicativo carrega e funciona sem conexão e pode ser instalado
  como aplicativo (PWA).
- 🔄 **Conta e sincronização opcionais.** Comece como visitante, totalmente local. Crie uma conta no seu próprio servidor ou em
  [plainweek.eu](https://plainweek.eu) (gratuito para 5 novas tarefas por semana, ilimitado com um plano) para sincronizar entre dispositivos;
  seu trabalho local vai com você.
- 📦 **Exportar e importar.** Com uma conta, baixe todas as suas tarefas em JSON em Configurações › Dados e restaure-as em
  qualquer instância.
- 🌗 **Modo claro e escuro, layouts da direita para a esquerda.**
- 🏠 **Auto-hospedagem em um único contêiner.** Uma imagem Docker no GHCR, um template do Coolify, SQLite e nenhum outro
  serviço.

![Plain Week: a visualização semanal no modo claro](./docs/images/desktop-light.png)

| Modo escuro                                                         | Diálogo de tarefa                                        |
| ------------------------------------------------------------------- | -------------------------------------------------------- |
| ![A visualização semanal no modo escuro](./docs/images/desktop-dark.png) | ![O diálogo de tarefa](./docs/images/dialog-light.png) |

| Repetir a cada N dias                                                 | Menu de contexto                                                 |
| --------------------------------------------------------------------- | ---------------------------------------------------------------- |
| ![As opções de repetição de uma tarefa](./docs/images/repeat-light.png) | ![O menu de contexto da tarefa](./docs/images/context-menu-light.png) |

| Exportar e importar                                                            | Diálogo de tarefa, escuro                                        |
| ------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| ![Configurações › Dados: exportar e importar](./docs/images/settings-data-light.png) | ![O diálogo de tarefa no modo escuro](./docs/images/dialog-dark.png) |

| Celular, claro                                                             | Celular, escuro                                                            |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="Celular, claro" width="300"> | <img src="./docs/images/mobile-dark.png" alt="Celular, escuro" width="300"> |

## Desenvolvimento local

Requisitos: PHP 8.3+ (8.5 recomendado), Composer, bun 1.3+ e Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

Em seguida, abra http://127.0.0.1:8000.

Antes de enviar um push, execute o que a CI executa:

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## Auto-hospedagem

Um contêiner, SQLite em um volume, sem outros serviços: a linha `docker run` em [Comece agora](#get-started) é tudo o que
você precisa. Há também um template do [Coolify](https://coolify.io), um `docker-compose.yml` para qualquer servidor e um
guia para executá-lo sem Docker, além de todas as variáveis de ambiente (e-mail, Google Agenda, notificações): consulte
[docs/self-hosting.md](./docs/self-hosting.md).

## Documentação

Consulte [docs/](./docs/README.md) para ver a arquitetura (offline-first e o contrato de sincronização), o guia de estilo, a stack
e as convenções, e [CHANGELOG.md](./CHANGELOG.md) para conferir o que mudou em cada versão.

## Licença

[MIT](./LICENSE)
