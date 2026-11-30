<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>A ferramenta de desenvolvimento para Designers</strong>
    <br />
    Onlook é um editor gratuito e local-first onde designers criam experiências excepcionais diretamente em código
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ Baixar hoje </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">Estamos contratando engenheiros e designers em SF!</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# Um Canvas Open Source e Visual-First para Código

Crie sites, protótipos e designs com IA em um canvas feito para o trabalho criativo. Veja seu aplicativo real rodando ao vivo, molde-o visualmente e deixe seu próprio agente escrever o código. Uma alternativa open source ao Figma, V0, Replit Agent, Base 44, Webflow, etc.

## Por que usar o Onlook

- 🎨 **Feito para design.** O Onlook é a ferramenta de desenvolvimento open source para designers. Você vê seu aplicativo real rodando ao vivo em um canvas, explora ideias lado a lado e modela a interface visualmente em vez de usar um terminal. Crie apps, sites, pôsteres, gráficos e muito mais com suas fontes e recursos locais.
- 🤖 **Traga seu próprio agente.** Não distribuímos um modelo próprio. Conecte a conta do Claude Code ou ChatGPT/Codex que você já tem, e esse agente faz o trabalho diretamente no seu projeto. Conecte mais ferramentas por meio de conectores MCP para levar todo o contexto necessário ao seu fluxo criativo. Trabalhe em várias tarefas de design simultaneamente entre diferentes repositórios e páginas.
- 📁 **Funciona no seu repositório real.** O Onlook abre qualquer repositório Git na sua máquina e executa seu próprio servidor de desenvolvimento, para que o que você projeta seja o seu produto real, e não um mockup que alguém precisará reconstruir depois.
- 🖥️ **Um app desktop, local-first.** O Onlook roda no seu computador. Seu código permanece na sua máquina, e o build a partir do código-fonte não exige conta Onlook, chaves em nuvem ou arquivo `.env`.
- 📤 **Compartilhe o que você cria.** Exporte artefatos como HTML, PNG, JPEG ou PDF autocontidos para entrega, revisão ou publicação.
- 🧡 **Código aberto.** Licença Apache 2.0. Leia, faça fork e personalize como quiser (adoraríamos saber como você o personalizou!).

## O que você pode fazer com o Onlook

- [x] Projetar diretamente na sua base de código real
  - [x] App ao vivo em um canvas infinito
  - [x] Frames de mobile, tablet e desktop lado a lado
  - [x] Cópia segura em worktree, para que sua pasta nunca seja alterada diretamente
  - [x] Projetos em paralelo em abas
- [x] Projetar com seu próprio agente
  - [x] Use seu próprio plano do Claude Code ou ChatGPT/Codex
  - [x] Faça perguntas sobre qualquer elemento no canvas
  - [x] O agente organiza o canvas para você (variações, estados, fluxos)
  - [x] Imagens de referência no canvas
- [x] Esboçar e compartilhar
  - [x] Artefatos para esboços rápidos em HTML fora do seu repositório
  - [x] Exportação para HTML, PDF, PNG e JPEG
- [x] Publicar
  - [x] Importar um repositório do GitHub
  - [x] Iniciar bases de código totalmente novas do zero
  - [x] Pull requests com um clique, das verificações ao merge

## Primeiros passos
🖥️ [Baixar o aplicativo Desktop](https://www.onlook.com/install) (Recomendado) – A maneira mais rápida de começar com o Onlook.

* macOS (Apple Silicon · Intel x64) → [Baixar](https://www.onlook.com/install)
* Windows (x64) → [Baixar](https://www.onlook.com/install)
* Linux – Ainda não há um pacote Linux publicado e estamos avaliando a demanda. Entre na [lista de espera do Linux aqui](https://www.onlook.com/waitlist?os=linux) para receber novidades por e-mail.

🧑‍💻 Compilar a partir do código-fonte – [SOURCE_BUILD.md](SOURCE_BUILD.md) explica como compilar e executar o Onlook no Mac. Não requer conta Onlook nem chaves em nuvem.

## Como funciona

1. **Abra um projeto.** Aponte o Onlook para qualquer repositório Git no seu computador ou importe um. Seu código permanece onde está.
2. **O Onlook executa seu app.** Ele inicia seu próprio servidor de desenvolvimento localmente, da mesma forma que você faria pelo terminal.
3. **Veja ao vivo no canvas.** Seu aplicativo em execução aparece em frames sobre um canvas aberto, permitindo visualizar páginas, tamanhos e ideias lado a lado.
4. **Projete com seu agente.** Descreva no chat o que você deseja. O Onlook encaminha o pedido para a conta do Claude Code ou ChatGPT/Codex conectada, e esse agente edita os arquivos reais no seu repositório.
5. **Acompanhe as atualizações.** As alterações aparecem no canvas conforme seu servidor de desenvolvimento recarrega, e o Git registra tudo o que mudou.
6. **Compartilhe o resultado.** Exporte artefatos como HTML, PNG, JPEG ou PDF autocontidos.

Como o Onlook executa seu projeto com as próprias ferramentas dele, funciona com todos os frameworks web e linguagens que seu servidor de desenvolvimento já suporta.

## Exemplo de fluxo de trabalho

1. Inicie um novo projeto vazio clicando no botão "New Draft" no canto superior esquerdo da página de projetos.
2. Use a caixa de entrada no canto inferior direito da tela para escrever o que gostaria de projetar no Onlook.
3. Responda às perguntas de esclarecimento do agente e aguarde a construção.
4. Clique para selecionar frames individuais como contexto em prompts seguintes, ou clique duas vezes em um elemento específico para usar o chat inline e orientar a IA a editar esse elemento em particular.
5. Solicite mais ideias em um ou vários designs até estar pronto para compartilhar seu trabalho com um colega.
6. Selecione o frame que deseja compartilhar e peça ao agente para convertê-lo em um Artifact para exportação.
7. Exporte o artefato como HTML/CSS ou como PNG usando o botão de exportação no canto superior direito do frame.
8. Cole o artefato exportado no Slack, e-mail ou qualquer ferramenta de mensagens.


## Nossa Stack Tecnológica

| Camada | Stack |
|---|---|
| Desktop | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (Design system)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| Seu projeto | [Git](https://git-scm.com/) para trabalhar diretamente no seu repo · [node-pty](https://github.com/microsoft/node-pty) para executar seu servidor de desenvolvimento e shells |
| Ferramentas | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · análise de uso (veja [Dados de uso](#usage-data)) |
| Exportação | HTML · PNG e JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) e [pdf-lib](https://pdf-lib.js.org/) |


## Contribuindo

Se você tem uma sugestão para melhorar o projeto, faça um fork do repositório e abra um pull request. Você também pode explorar as [issues abertas](https://github.com/onlook-dev/onlook/issues).

Consulte [CONTRIBUTING.md](CONTRIBUTING.md) para instruções e código de conduta.

Para relatar uma vulnerabilidade de segurança, siga [SECURITY.md](SECURITY.md) em vez de abrir uma issue pública.

#### Contribuidores

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## Contato

- Fale conosco: [Discord](https://discord.gg/hERDfFZCsH) - [E-mail](mailto:contact@onlook.com)
- Atualizações: [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- Projeto: [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- Site: [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## Procurando a versão anterior do Onlook?

- **Onlook v1 (web):** a versão baseada em navegador fica na branch [`v1`](https://github.com/onlook-dev/onlook/tree/v1) deste repositório.
- **Onlook Desktop (Electron, original):** a primeira versão desktop está em [onlook-dev/desktop](https://github.com/onlook-dev/desktop).

## Dados de uso

O Onlook coleta análises de uso do produto para nos ajudar a melhorar o aplicativo. No download oficial, elas vêm ativadas por padrão; em um build a partir do código-fonte, perguntamos primeiro. Você pode desativá-las em Configurações ou definir `STUDIO_TELEMETRY=0` para executar ou compilar sem elas. Consulte a [política de privacidade](https://www.onlook.com/privacy-policy) para mais detalhes.

## Licença

O código-fonte do Onlook é distribuído sob a Licença Apache 2.0. Consulte [LICENSE](LICENSE) para mais detalhes.

A licença cobre o código-fonte, mas não todos os recursos deste repositório. Os ícones do Onlook vêm da [Central Icons](https://iconists.co/central), da Iconists. Eles são licenciados ao Onlook para uso em seu próprio produto, e essa licença não se estende a forks. As marcas do Onlook, artes de DMG e sons também não são cobertos. Consulte [ASSETS.md](ASSETS.md) para saber o que está coberto e o que substituir em caso de fork, e [NOTICE](NOTICE) para avisos de terceiros.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
