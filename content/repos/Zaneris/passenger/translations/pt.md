# Passenger

**Depurador, profiler e Hot Reload integrados.** A IDE gratuita para C# e .NET: volte a partir de qualquer parada por tudo o que levou até ela, leia os valores de cada linha, altere o código enquanto executa, veja para onde vão o tempo e a memória, consulte e edite seus bancos de dados, acompanhe seu XAML ganhar forma enquanto digita e depure cada serviço de um arquivo compose ou de um app Aspire. Seu agente de codificação também pode usar tudo isso. Construída sobre .NET 11, lê C# 15 e executa passo a passo o async em tempo de execução exatamente como foi escrito ([.NET 11](#net-11-and-c-15)). Gratuita e de código aberto sob licença MIT, para Windows, macOS e Linux ([instalação](#installing)), em inglês e mais dez idiomas ([no seu idioma](#in-your-language)).

<p align="center">
  <a href="https://passenger-ide.net">Site</a> •
  <a href="https://passenger-ide.net/#download">Download</a> •
  <a href="docs/release-notes/0.5.9.md">Novidades da 0.5.9</a> •
  <a href="#what-it-does">O que faz</a> •
  <a href="#installing">Instalação</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">Seu agente de codificação</a> •
  <a href="#building">Compilação</a> •
  <a href="CONTRIBUTING.md">Contribuir</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History: repositório em destaque no GitHub, ranking global" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History: repositório em alta do dia no GitHub" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="Passenger parado em uma exceção não tratada em um método C#: o cartão da exceção abaixo da linha que a lançou, com sua mensagem, Voltar para a chamada que lançou e seu stack trace, e abaixo a Timeline da janela Debug listando as três chamadas registradas do método com seus argumentos e resultados, ao lado dos frames e valores">
</picture>

Ferramentas assim costumam estar em IDEs pagas ou complementos. No Passenger, fazem parte da IDE — gratuita e de código aberto sob MIT, tanto para trabalho quanto para projetos pessoais, sem conta, sem chave de licença e sem telemetria:

- **Depuração com retrocesso, ativa desde a primeira sessão:** todo programa que você depura é gravado enquanto roda; de qualquer parada — incluindo exceções não tratadas — você volta pelas chamadas que levaram até ali com seus valores e vê qual código adiante não será executado.
- **Um depurador com Hot Reload:** suas edições aplicadas no programa em execução, valores retornados pelos métodos, Smart Step Into, snapshot points que não param o programa, bibliotecas descompiladas e vários programas depurados ao mesmo tempo.
- **Profiling de CPU e memória:** árvores de chamadas, gráficos de chama (flame graphs) e comparação de snapshots de heap.
- **DB Deck, para seus bancos de dados:** SQLite, PostgreSQL, SQL Server, MySQL, MongoDB, Redis, DynamoDB, bancos da Azure e AWS e mais, navegados, consultados com autocompletar do esquema ao vivo e editados em uma única transação.
- **Designers e árvores ao vivo:** um designer de Windows Forms no Windows, desenhado pelo próprio Windows Forms, prévias de XAML para Avalonia, WPF e .NET MAUI enquanto você digita, a Live Visual Tree do app em execução (inclusive WinUI) e XAML Hot Reload.
- **Cobertura e testes contínuos:** linhas e ramos alcançados por uma execução de testes são marcados na margem, e os testes afetados pela sua alteração são executados novamente ao salvar.
- **Uma IDE que seu agente de IA pode operar:** Claude Code, Codex, GitHub Copilot, Antigravity ou qualquer agente MCP compila, testa, depura e faz profiling pelo Passenger, e testa o app ou jogo que constrói.
- **Requisições ao vivo com seu SQL,** casos N+1 destacados, e **migrações EF Core** corrigindo antes o que pararia o `dotnet ef`.
- **Depuração em contêineres e sob Aspire:** cada serviço .NET de um arquivo compose, Dockerfile ou AppHost é depurado, recarregado e analisado onde roda; as métricas do Aspire são exibidas em gráficos.
- **Blazor WebAssembly, depurado no navegador,** ao lado do código do servidor, com Hot Reload mantendo a página aberta.
- **Testes com falha ilustrados:** um teste headless Avalonia que falhou (xUnit v3) traz uma imagem de cada janela como estava, na janela Unit Tests que executa xUnit, NUnit, MSTest e TUnit, além de GdUnit4, GUT e GoDotTest do Godot.
- **Histórico local e merge de três vias:** todas as versões dos seus arquivos vistas pelo Passenger, e conflitos do Git resolvidos.
- **Jogos Godot 4, em C# e GDScript:** o jogo é executado, depurado, analisado e usa Hot Reload; seu C# é verificado em relação às cenas, seu GDScript e shaders são lidos como o Godot lê, e a árvore e valores do jogo em execução ficam ao lado do código.

Vindo do Visual Studio? Os atalhos dele são o padrão, e os do VS Code e IntelliJ IDEA estão a uma configuração de distância, conforme os keymaps do Rider. No Mac, onde o Visual Studio for Mac foi descontinuado em agosto de 2024, o Passenger é uma IDE .NET completa que roda nativamente em Macs Apple Silicon e Intel.

O que vem por aí está nos [milestones](https://github.com/Zaneris/passenger/milestones), incluindo a versão em andamento. As imagens aqui são de projetos de exemplo deste repositório, no tema claro ou escuro do seu sistema.

## O que faz

### .NET 11 e C# 15

O Passenger é construído sobre .NET 11 e roda com sua própria cópia embutida; seus projetos podem ter como alvo .NET 8 ou posterior. C# 15 é entendido como C# 15: uma union é colorida onde é declarada e exibida no depurador como o valor que contém, argumentos `with(…)` de uma expressão de coleção compilam sem erro de preview, e arquivos de projeto completam `net11.0` e `LangVersion` 15. Código compilado com o runtime async do .NET 11 avança passo a passo como você escreveu: Step Over em um `await` para na próxima linha do método quando ele retoma — seja em qual thread for — e Step Out para no chamador que o aguardou, mostrando o valor retornado. Métricas ao vivo, a janela Requests e a telemetria de um agente leem um programa .NET 11 desde o início (os mais antigos aguardam alguns segundos primeiro), e um snapshot de memória lê seu heap. Com Hot Reload, páginas abertas de um app web depurado acompanham suas edições pelo refresh de navegador do SDK .NET 11, a janela Migrations executa o `dotnet ef` do EF Core 11 com os padrões definidos em `.config/dotnet-ef.json`, e um projeto compilado para .NET 10 e .NET 11 executa seus testes em ambos. Se você abrir um projeto .NET 11 sem seu SDK, o Passenger informa qual falta e o assume assim que for instalado.

### Depuração

Todo programa que você depura é gravado enquanto roda, sem precisar ativar nada: em qualquer parada, inclusive em exceções não tratadas, Step Back e Step Forward percorrem as chamadas do seu código com seus argumentos, valores de retorno e exceções, seguindo métodos assíncronos entre threads, e a Timeline lista cada chamada do método atual. O gravador roda dentro do seu programa e não para nada (cerca de 0,27 µs por chamada gravada), e em Settings você pode desativá-lo onde até isso importar ([o que ele grava e custa](docs/breakpoints.md#recorded-calls)). Em cada parada, o editor esmaece o código adiante que os valores indicam que não será executado, mostrando os valores que as variáveis locais terão — inclusive em métodos assíncronos — e um snapshot point captura a pilha e os valores de um programa em execução em uma linha sem pará-lo.

O depurador próprio do Passenger (iniciado a partir de SharpDbg e ICorDebugSharp, sobre ICorDebug): breakpoints com condições, contadores de ocorrência e mensagens de log, breakpoints de exceção, depuração passo a passo em código assíncrono (incluindo o runtime async do .NET 11), Smart Step Into, valores retornados por métodos, Run to Cursor e Set Next Statement, watches e avaliação, e os valores usados em cada linha exibidos após ela. Vários programas depurados ao mesmo tempo, cada um em sua própria aba. Um frame em uma biblioteca sem símbolos mostra seu código descompilado. Breakpoints de dados funcionam no Windows x64, onde o runtime oferece suporte.

Edite o código durante a depuração e o Hot Reload aplica no programa, pausado ou em execução. Uma edição que não pode ser aplicada aparece em Problems com o motivo, e por padrão o programa reinicia para aplicá-la. Sem o depurador, o Hot Reload roda via `dotnet watch`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="Parado em um breakpoint: os valores após as linhas e os frames e variáveis na janela Debug">
</picture>

Run | Attach to Process (Ctrl+Alt+P, ⌘⌥P no Mac) lista os programas .NET na sua máquina e em cada contêiner em execução, e depura o escolhido como se o Passenger o tivesse iniciado; Reattach to Process (Alt+Shift+P) reconecta ao último. No Mac isso não exige configuração: sem acesso a Developer Tools, sem entitlement de depuração, sem assinatura. O depurador alcança o runtime do programa por pipes na sua pasta temporária, então o programa precisa rodar como seu usuário, com seu `TMPDIR` e sem `DOTNET_EnableDiagnostics` definido como 0. .NET Framework e Mono não são suportados pelo Passenger.

Os componentes WebAssembly de um Blazor Web App são depurados no navegador assim como o código do servidor: breakpoints, passos, frames e valores, no Chrome, Edge ou outro Chromium, pelo proxy de depuração de navegador do próprio .NET, inclusive sob Aspire e em contêineres. Com Hot Reload, a edição de um componente aparece imediatamente e uma folha de estilo salva é aplicada sem recarregar.

### Profiling

Um profiler por amostragem sobre o EventPipe do runtime, desde a primeira instrução de um programa ou anexado a um já em execução: árvore de chamadas, hot spots, flame graph, alocações e coletas de lixo, filtrados para qualquer trecho da timeline. Um snapshot de memória conta o heap por tipo, com o tamanho retido de cada objeto e os caminhos mais curtos que o mantêm vivo; dois snapshots comparados mostram quais objetos são novos, quais morreram e quais sobreviveram.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="Um perfil de execução: sua timeline acima da árvore de chamadas">
</picture>

### Designers e XAML

Arquivos `.axaml` recebem a mesma ajuda que C#, diretamente dos assemblies do projeto e do compilador e previewer do Avalonia: autocompletar para controles, propriedades, valores, recursos, seletores e caminhos de binding verificados contra `x:DataType`, erros do compilador XAML nas suas linhas, Go to Declaration para C#, renomeação bidirecional entre C# e XAML, Extract Resource e Extract Style, e criação de propriedade, comando ou conversor ausente a partir de onde é usado. O XAML Preview desenha o arquivo ao lado enquanto você digita, e o espaço de trabalho XAML coloca o arquivo, sua prévia e a árvore do app em execução lado a lado com seleção única entre eles. Um arquivo XAML salvo chega ao app Avalonia ou WPF em execução com XAML Hot Reload.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="Um arquivo .axaml do Avalonia com o autocompletar XAML aberto e o XAML Preview desenhando ao lado do editor">
</picture>

Ao depurar um app Avalonia, a Live Visual Tree mostra seus controles como estão e a janela Properties o selecionado, cada propriedade com a origem do seu valor e cada estilo com o motivo de se aplicar ou não, enquanto o XAML mostra o valor de cada binding após sua linha. Breakpoints podem ir em um elemento, em um atributo ou na próxima alteração de uma propriedade, e um binding com falha vira uma linha em Problems com uma correção que pode parar o depurador como uma exceção. O profiler exibe os frames de um app Avalonia, e um teste Avalonia.Headless com falha (xUnit v3) traz uma imagem de cada janela como estava.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Depurando um app Avalonia: a Live Visual Tree com os detalhes de um elemento e valores de binding após as linhas XAML">
</picture>

Projetos WPF recebem a mesma ajuda XAML em todos os sistemas, com caminhos de binding verificados contra o data context de tempo de design. No Windows, o XAML Preview desenha arquivos WPF, e a Live Visual Tree de um app WPF depurado mostra de onde veio cada valor e quais estilos e triggers o definiram, com Break When Value Changes e bindings com falha. Em outros sistemas, um projeto WPF ou Windows Forms é compilado para ajuda de código e avisa que roda apenas no Windows.

No Windows, o design de um formulário Windows Forms aparece ao lado do código, desenhado pelo próprio Windows Forms enquanto você digita: arraste controles da Toolbox, posicione, ancore e fixe, edite propriedades e eventos, e cada alteração é escrita no `.Designer.cs` como o próprio designer do Windows Forms escreve, em um único passo de Undo. O XAML do WinUI autocompleta e verifica enquanto você digita (`{x:Bind}` contra o código da página), e seus apps empacotados e não empacotados rodam e são depurados com Hot Reload. Uma página .NET MAUI tem prévia como telefone, tablet ou desktop em todos os sistemas, redesenhada ao editar uma view que ela inclui, e o XAML Hot Reload alcança o app rodando em um dispositivo ou emulador Android, simulador iOS ou no Mac. A [página de designers](https://passenger-ide.net/designers) do site traz o restante.

### Contêineres e Aspire

Cada arquivo compose (com seu override), cada projeto com Dockerfile ou que peça sua imagem ao SDK .NET, cada `.dcproj` e cada AppHost Aspire vira uma configuração de execução ao abrir a solução, e cada serviço .NET nela roda sob o depurador, Hot Reload e profiler. O Passenger trabalha pelo seu próprio comando `docker` e tudo o que o contexto dele alcançar: Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman ou engine remota. Por padrão, ele compila os serviços .NET e executa cada um a partir do build, então uma mudança de código não exige reconstruir a imagem e Rerun reinicia só os serviços cujo build mudou. Debug segura cada serviço no início e se anexa dentro do contêiner, permitindo depurar, reiniciar ou analisar um serviço enquanto os outros continuam rodando. New Solution e New Project criam o Dockerfile, compose ou AppHost de um novo serviço, pronto para Run ou Debug.

A janela Containers lista projetos Compose com seus serviços, todos os outros contêineres, imagens, volumes e redes, com logs, estatísticas, arquivos e detalhes. Dockerfiles e arquivos compose ganham servidores de linguagem, checagens do BuildKit e leitura nativa do Compose enquanto você digita. Publish envia a imagem de contêiner do SDK com várias tags e plataformas, e vulnerabilidades conhecidas de uma imagem aparecem pelo seu próprio Docker Scout quando você solicitar.

O orquestrador do Aspire pede ao Passenger para iniciar cada recurso de projeto de um AppHost. A janela Aspire mostra os recursos com estado, saúde e endereços, consoles, logs e traces, referências e esperas nos dois sentidos, gráficos de métricas de cada um e o AppHost como grafo; os contêineres criados acompanham a execução. Um serviço que lê uma string de conexão que o AppHost não fornece é marcado, com uma correção que adiciona o `WithReference`.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Um AppHost Aspire depurado no Passenger: o serviço API parado em um breakpoint com valores após as linhas, uma aba Debug para cada serviço e a janela Aspire listando os dois serviços ativos com os detalhes da API">
</picture>

### Apps web e seus dados

A janela Requests mostra cada requisição atendida por um app web em execução e os comandos de banco de dados executados, com tempos e linhas, destacando N+1 ou consultas lentas, para Run, Debug e Profile e para serviços de um compose ou AppHost: o Passenger lê os próprios eventos do ASP.NET Core e EF Core, somente enquanto você olha. A janela Migrations lista as migrações de cada DbContext e se o banco já as possui, no ambiente escolhido (o da execução, Staging ou um digitado), e corrige o que pararia o `dotnet ef` (a ferramenta, o pacote Design, um provedor desatualizado) antes de rodar. A janela Endpoints lista as requisições dos seus arquivos `.http` e as rotas de cada projeto web, lidas do código sem build, e cria requisições a partir do documento OpenAPI do app. Ative Collect logs and traces para ver logs e traces OpenTelemetry da execução ao lado do console.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="A janela Requests do Passenger acompanhando a API ASP.NET Core de um app Aspire em execução, sob o handler minimal API que percorre as plantas: cada requisição GET /plants/thirsty marcada como N+1 e sua consulta SQL repetida marcada como ×6 com leituras e tempos">
</picture>

### DB Deck

DB Deck são as ferramentas de banco de dados do Passenger: SQLite, PostgreSQL, SQL Server, MySQL e MariaDB, DuckDB, ClickHouse, Snowflake, Redshift e IBM Netezza, bancos Azure com Entra ID e AWS com IAM ou Secrets Manager, e Cosmos DB, MongoDB, Redis, DynamoDB e Cassandra, cada um por um driver incluído no Passenger. Ele encontra as conexões que seu app, seus user secrets e sua execução Compose ou Aspire já usam, e só conecta quando você pede; SQLite e DuckDB, que rodam dentro do Passenger, não acessam arquivos fora da pasta aberta. Navegue no esquema, escreva SQL com autocompletar do banco ao vivo, edite linhas em uma grade e envie em uma única transação, leia planos de execução, compare esquemas, desenhe diagramas e conecte-se via SSL ou túnel SSH. A [página do DB Deck](https://passenger-ide.net/databases) no site traz o restante.

Para Azure SQL, escolha SQL Server e, em Cloud sign-in, Microsoft Entra ID. Connect e Test Connection abrem o navegador quando você precisa entrar, no tenant do seu servidor, e continuam sozinhos depois. Seu login fica guardado no cofre de credenciais do sistema, nunca em arquivo.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="DB Deck no Passenger: o banco SQLite da API encontrado a partir da string de conexão em appsettings.json, aberto na árvore à direita com as tabelas Plants e Waterings, e as linhas da tabela Plants em uma grade entre as abas do editor com ferramentas para adicionar, excluir, filtrar e enviar">
</picture>

### Godot 4

Um jogo Godot 4, em C# ou só em GDScript, executa, depura, faz profiling e usa Hot Reload com o Godot configurado em Settings | Languages and Frameworks | Godot ou encontrado automaticamente. Um breakpoint em C# ou GDScript para o jogo e um script salvo recarrega nele; Run Current Scene roda a cena aberta, Run Another Copy abre até 16 cópias para multiplayer e, no Windows, macOS e Linux com X11, o jogo pode renderizar em um painel ao lado do código. New Project cria um jogo, Publish exporta pelos presets e `project.godot` abre como uma página de configurações.

O C# do jogo é verificado contra as cenas: caminhos e tipos `GetNode<T>`, caminhos `res://` e `uid://`, valores `[Export]`, sinais e handlers, e toda string usada pelo Godot (ações de entrada, grupos, animações, autoloads, parâmetros de shader, traduções, camadas, itens de tema) autocompletam, são verificados e renomeados; uma cena que o Godot não carregaria é marcada com correções. GDScript é lido pelo porte do Passenger do parser e analisador do Godot: avisos e erros do Godot com suas correções, autocompletar, hover, Find Usages, refatorações que alcançam C# e cenas, e Reformat Code no guia de estilo do Godot, quase sempre sem iniciar o Godot. Shaders são verificados como o compilador do Godot verifica, com todos os erros e avisos de uma vez.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Um GDScript no Passenger com ajuda de código aberta e um aviso do Godot nas próprias palavras dele, sem editor do Godot rodando">
</picture>

Enquanto o jogo roda, a Live Visual Tree mostra sua árvore de cenas e valores, ajustáveis em tempo real e salvos na cena, com seleção de nós ao clicar no jogo; os valores dos membros aparecem após suas linhas e os erros ficam fixados nelas após a execução. Um perfil reúne funções GDScript e tempos de frame do Godot ao lado do C# em uma mesma árvore de chamadas. Testes GdUnit4, GUT e GoDotTest rodam e são depurados na janela Unit Tests. O addon do Passenger para o editor Godot depura no Passenger o jogo iniciado pelo Play do Godot, e o Passenger vira o editor de scripts do Godot em um passo. A [página do Godot](https://passenger-ide.net/godot) no site traz o restante.

### O editor e C#

Um controle de texto próprio sobre um rope imutável: múltiplos cursores, folding, soft wrap, Extend Selection, templates live, postfix e surround, inlay hints, e splits e abas em janelas separadas; cada tecla custa apenas o que mudou, não o tamanho do arquivo. C# vem do Roslyn: diagnósticos, autocompletar, quick fixes pela lâmpada, refatorações (Change Signature, Extract Interface, Move, Pull Members Up, Safe Delete e mais), Go to Declaration, Implementation e Base Symbols, Find Usages, hierarquias de chamada e de tipo e código de bibliotecas descompilado; Problems lista toda a solução sem compilar. Clique na amostra antes de uma cor em C#, XAML ou CSS para escolher outra. Um programa baseado em arquivo (`dotnet run app.cs`) abre como projeto próprio, e um filtro de solução (`.slnf`) carrega só os projetos que nomeia. O modo Vim está a uma configuração de distância.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Editor C# do Passenger: autocompletar aberto após um ponto, inlay hints e barras de alteração de linhas não confirmadas">
</picture>

Arquivos Razor e Blazor recebem ajuda de C# e HTML juntos, e um atributo `class` autocompleta de todas as folhas de estilo usadas pela página. Arquivos de projeto completam propriedades, itens e versões de pacotes com o valor avaliado de cada propriedade, e Reformat Code formata todos — inclusive `NuGet.config` e qualquer outro XML — conforme seu `.editorconfig`. JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles e YAML passam por seus servidores de linguagem em Node.js ou Bun, com ESLint, Prettier, Oxlint, Oxfmt e Biome do próprio projeto verificando, corrigindo e formatando conforme solicitado. O Passenger tem treze temas próprios, todos exceto três tanto escuros quanto claros, e cada arquivo tem um ícone nas cores de cada tema.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="Janela do Passenger trocando de tema a cada dois segundos, cada um nomeado na barra de título: Passenger, Cubicle, Harbour, Sorbet, Nocturne, Saffron, Bonbon, Ledger, Slate, Orbit, Nightjar, Moss e Phosphor, com a página clara passando por Nocturne, Slate e Nightjar, que são apenas escuros">
</picture>

### No seu idioma

O Passenger fala alemão, francês, espanhol, italiano, português brasileiro, turco, chinês simplificado, japonês, hindi e punjabi além do inglês, seguindo o idioma do sistema ou o escolhido em Settings | General | Language, trocando na hora sem reiniciar. Números, datas, ordenação e busca também seguem o idioma, e erros comuns do .NET aparecem nele. As traduções foram feitas por máquina e continuam marcadas como tal até que alguém que fale o idioma as revise, como está acontecendo com o alemão agora; [docs/translating](docs/translating/README.md) explica como melhorar uma.

### E o restante

- **Git:** janela Commit, log com grafo de branches, diffs lado a lado com palavras alteradas destacadas, blame, barras de mudança que revertem uma edição, histórico de arquivo, pasta ou seleção, stashes, resolução de conflitos em merge de três vias e commits assinados com SSH, GPG ou X.509, com cada assinatura exibida no log.
- **Busca:** Search Everywhere, Go to File, Go to Symbol e Find Action, Find and Replace in Files, Find Usages e Show Usages, Recent Files e Recent Locations, bookmarks e File Structure; um clique com modificador ou botão próprio do mouse executa qualquer ação vinculada.
- **Compilar, executar e publicar:** visualização Solution conforme avaliada pelo MSBuild, builds com erros em Problems, configurações de execução dos seus perfis de launch, consoles cujos stack frames linkam para suas linhas e Publish para pasta, imagem de contêiner ou os próprios publicadores e passos de deploy de um AppHost Aspire.
- **Testes unitários:** xUnit, NUnit, MSTest e TUnit, via VSTest ou Microsoft.Testing.Platform, e testes GdUnit4, GUT e GoDotTest de um jogo Godot, descobertos do código antes de qualquer build, inclusive os do bUnit em arquivos `.razor`, qualquer teste depurável e últimos resultados mantidos entre reinicializações; Run with Coverage marca linhas atingidas e testes contínuos reexecutam os afetados pela edição ao salvar.
- **NuGet:** os feeds do seu `nuget.config`, instalação, atualização e remoção de pacotes, gerenciamento central de pacotes e versões vulneráveis marcadas com a menor que corrige.
- **Histórico local, terminal, tabelas e prévias:** todas as versões dos arquivos vistas pelo Passenger; emulador de terminal próprio; arquivos CSV, TSV, Excel, `.resx` e XLIFF como tabelas, e prévia de imagens, fontes, SVG e HTML.
- **Atualizações** que se instalam sozinhas no Windows, macOS e Linux e depois mostram as novidades.

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="O log da janela Git com seu grafo de branches e os detalhes de um commit">
</picture>

## Instalação

[passenger-ide.net](https://passenger-ide.net/#download) tem o download de cada sistema:

- **macOS:** uma imagem de disco para Macs Apple Silicon ou uma para Intel. Arraste o Passenger para Aplicativos. Para o comando, escolha Tools | Add the passenger-ide Command…: ele cria o link `~/.local/bin/passenger-ide`, sem administrador, e caso `~/.local/bin` falte no seu `PATH`, adiciona no arquivo de inicialização do shell (`~/.zshrc` para zsh), informando qual antes de perguntar. Tools | Remove the passenger-ide Command… remove o link. Ou instale com Homebrew, `brew install passenger-ide`, que também coloca o comando `passenger-ide` no `PATH`.
- **Windows:** um instalador para x64 ou Arm64, que instala apenas para você, sem administrador, e adiciona o comando `passenger-ide` ao seu `Path`; desinstalar remove. Um terminal aberto após a instalação o encontra; um já aberto mantém o `Path` antigo, então abra um novo. Ou instale com WinGet, `winget install PassengerIDE.Passenger`, que executa o mesmo instalador.
- **Linux:** um pacote para x64 ou Arm64. Extraia e execute `install.sh`, só para você ou com `--system` para todos, o que cria o link `passenger-ide` em `~/.local/bin` (`/usr/local/bin` para todos). A [página Linux](https://passenger-ide.net/linux) lista as bibliotecas necessárias; `install.sh` indica o pacote de fontes da distribuição se nenhuma fonte for encontrada e atualiza o cache do fontconfig se não listar nenhuma instalada.
- **Portátil:** um zip para Windows (x64 ou Arm64) ou macOS (Apple Silicon ou Intel), ou o pacote Linux. Extraia em qualquer lugar — incluindo pen drive — e crie uma pasta chamada `data` dentro da pasta Passenger: essa cópia guarda configurações, layout, pastas confiáveis e histórico ali, nunca nas suas pastas pessoais, e avisa quando há uma versão nova sem se substituir.

Em um terminal, `passenger-ide [folder, solution or file]` abre no Passenger (passando para a instância já aberta se houver), e `passenger-ide . --file Program.cs --caret 12:5` abre um arquivo da pasta na linha especificada. `passenger-ide --worktree NAME`, executado dentro de um repositório Git, abre o worktree da branch ou pasta chamada NAME, na solução que uma janela do repositório mostra, como Open Worktree…. O comando é o mesmo em todos os sistemas e nunca `passenger`, que pertence ao Phusion Passenger.

Uma cópia instalada pelo instalador, imagem de disco ou `install.sh` se atualiza sozinha e depois mostra as novidades. O Passenger precisa de:

- **um SDK .NET** para os projetos abertos (.NET 8 ou posterior), usado para compilar e executar. Sem um, o Passenger informa qual está faltando; seu servidor de linguagem, host de projeto e depurador rodam no .NET embutido, seja qual for o da máquina;
- **Git**, para controle de versão;
- **Node.js**, ou **Bun** para uma pasta que o utilize, para JavaScript, TypeScript, HTML, CSS, JSON, Dockerfiles e YAML; C#, XAML, GDScript e shaders funcionam sem eles;
- para jogos Godot, **Godot 4** (compilação .NET para C#), encontrado por `GODOT`, `PATH` ou aplicativos, ou configurado em Settings | Languages and Frameworks | Godot; o Passenger é testado com Godot 4.7 e 4.8;
- para depuração WebAssembly do Blazor, **Chrome, Edge ou outro navegador Chromium**;
- para contêineres, **uma engine de contêineres rodando contêineres Linux** (Docker Desktop, Colima, OrbStack, Rancher Desktop, Podman ou engine remota).


## Seu agente de codificação usando a IDE como você

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Um agente no terminal do Passenger operando o app Avalonia em construção via MCP: inicia o app no depurador, encontra o botão Water, clica nele e lê a umidade das plantas, enquanto a Live Visual Tree mostra o botão clicado, agora focado">
</picture>

Conecte um agente de codificação de IA como Claude Code, Codex, GitHub Copilot ou Antigravity ao Passenger e ele trabalhará pela IDE, não só nos seus arquivos. Ele encontra declarações e usos, lê avisos e renomeia, corrige e formata código como a IDE faz. Compila, executa e testa, define breakpoints, avança passo a passo, lê e altera variáveis, aplica Hot Reload e analisa uma execução. Inicia, depura e para um serviço compose ou recurso Aspire e lê logs, traces e métricas, consulta rotas e requisições ao vivo de um app web, roda migrações EF Core, faz commits, resolve conflitos e adiciona pacotes. Quando o programa é um app Avalonia, jogo Godot ou app WPF no Windows, ele vê e opera como uma pessoa testando, sem tomar seu foco nem seu cursor, e pelo addon do Passenger altera cenas no seu editor Godot, cada alteração como um passo de Undo do Godot. Ao se conectar, o Passenger informa ao agente qual ferramenta faz o quê, para que você não precise explicar nada.

Existem duas formas de acesso, cada uma como uma flag no executável do Passenger:

- **`--mcp-attach`** conecta-se à janela aberta sobre a pasta em que o agente trabalha, ou sobre uma pasta dentro dela (`--mcp-attach PID` escolhe uma janela específica), de modo que breakpoints e paradas aparecem no seu editor e execuções na janela Run; nunca traz a janela para frente. A primeira chamada abre a pasta no Passenger (iniciando-o se necessário), e nunca se conecta a uma janela de uma pasta não relacionada.

  A janela pergunta antes de permitir o agente (Allow, Don't allow ou Always for this folder), a menos que Settings | Agents | Enable MCP Server esteja ativo. Ela pergunta novamente antes de cada chamada a uma ferramenta que altera algo, no seu idioma: Allow Once para aquela chamada, Allow until Close para aquela ferramenta até você fechar a janela ou abrir outra pasta nela, ou Allow Always para aquela ferramenta nesta pasta, que Settings | Agents revoga. Um agente que vai fazer várias alterações pode pedir uma vez para todas as ferramentas: Allow Once então vale até ele desconectar, e Deny mantém a pergunta por ferramenta. Uma pergunta não respondida em dois minutos retorna ao agente como sem resposta.
- **`--mcp FOLDER`** inicia um Passenger próprio do agente sem janela, sobre uma pasta ou solução, para trabalho autônomo. Não pergunta nada, sendo ideal para agentes que você deixa trabalhando enquanto está ausente.

Ajudantes de um mesmo agente que compartilham sua conexão podem cada um trabalhar em seu próprio worktree Git: uma pergunta que nomeia um arquivo ou pasta em outro worktree do repositório é respondida sobre o código daquele worktree, por um Passenger sem janela que termina quando ninguém o consulta por um tempo, ou pela sua própria janela se você tiver uma aberta ali. Ao seu lado, ele apenas lê: uma alteração ali precisa de uma janela sua naquele worktree para perguntar a você. Um build ou uma execução de testes é sempre da pasta que está aberta, e diz isso.

O Passenger detecta os agentes de IA instalados no computador e oferece uma vez conectá-los em um clique, para este projeto ou globalmente; Settings | Agents lista cada um com Connect e Disconnect e mostra exatamente o que muda antes. Para configurar manualmente, a mesma página mostra a configuração de cada agente com o caminho preenchido e um botão Copy, e a [página de agentes](https://passenger-ide.net/agents#setup) do site traz as mesmas configurações: Claude Code, Claude Desktop, Codex, GitHub Copilot, Antigravity, Grok Build, OpenCode, Pi e T3 Code. O Passenger fica em `/Applications/Passenger.app/Contents/MacOS/Passenger` no Mac, `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe` no Windows e `~/.local/bin/passenger-ide` no Linux (`/usr/local/bin/passenger-ide` quando instalado para todos). Um `.mcp.json` no repositório disponibiliza para todos que trabalham ali com Claude Code ou GitHub Copilot:

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

Ou adicione para você:

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

Uma chamada demorada (build, testes, sessão de depuração aguardando parada) informa o agente sobre o progresso a cada 10 segundos quando solicitado. Com Settings | General | Diagnostics | Trace protocol messages ativo, `mcp.log` na pasta de logs registra cada chamada, o que aguardou e por quanto tempo.

O próprio [`.mcp.json`](.mcp.json) deste repositório executa [`tools/mcp.sh`](tools/mcp.sh), o mesmo script que `just mcp` executa: o último build Debug com `--mcp` sobre esta pasta, rodado a partir de um clone do build para que recompilar o Passenger nunca altere os arquivos sob a IDE do agente.

## Compilação

Compilar exige o SDK .NET 11 (11.0.101 ou um SDK 11.0 posterior, conforme [`global.json`](global.json)) e `just`, o executor de comandos. Os testes exigem mais:

- **o SDK .NET 10** ao lado, já que os programas depurados pelos testes do depurador ([`tests/Debuggees`](tests/Debuggees)) e a maioria dos projetos criados pelos testes rodam em .NET 10;
- **Git**, usado pela IDE para funções Git e pelos testes;
- no Linux, **as bibliotecas X11 e fontconfig** listadas na [página Linux do Passenger](https://passenger-ide.net/linux), que os testes headless também usam para renderizar texto;
- **Node.js**, para os testes de linguagens web, que são pulados sem ele informando o motivo;
- **uma engine de contêineres rodando contêineres Linux** (Docker Desktop, Docker Engine, Colima, OrbStack), para os testes de contêineres, que são pulados sem ela informando o motivo.

**Python 3** executa `just test` e as receitas que escrevem ou conferem arquivos gerados (`just icons`, `just file-icons`, `just themes`, `just unicode-widths`, `just notices`, `just test-times`) e algumas de macOS (`just app-icon`, `just package-mac`, `just site-shots`). Para usar o que você compila, o Passenger precisa do mesmo que uma versão publicada ([instalação](#installing)).

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

Cada receita define `AVALONIA_TELEMETRY_OPTOUT=1`. Caso contrário, a tarefa de build do Avalonia (Avalonia.BuildServices, trazida por todo pacote Avalonia) envia à AvaloniaUI um registro de cada build: um ID de máquina mantido, hashes dos nomes da máquina, usuário e projeto, sistema, IDE e CI. Ela lê o opt-out apenas do ambiente, então defina a variável você mesmo em builds fora do `just` (`dotnet build`, IDE, etc.).

Pacotes vêm somente do nuget.org (`nuget.config`), nas versões e conteúdos fixados pelo `packages.lock.json` de cada projeto, e no Windows e Linux apenas conforme assinados pelo nuget.org (o NuGet não verifica assinaturas no macOS). Um restore na sua máquina atualiza um lock file ao adicionar ou alterar um pacote; faça commit junto com a alteração, pois a CI restaura somente o que os lock files indicam.

O site está em [`site/`](site), HTML e CSS puros que `just site` gera a partir de [`site-src/`](site-src) (páginas Astro escritas uma vez como componentes Svelte, textos de cada idioma de `tools/site-words`), implantado em [passenger-ide.net](https://passenger-ide.net) quando o workflow Site é executado manualmente.

## Contribuir

Relatar um problema é o que mais ajuda. [`CONTRIBUTING.md`](CONTRIBUTING.md) explica como fazer isso, quais issues aceitam pull request (`help wanted`) e o que é necessário para trabalhar no Passenger.

## Licença

MIT (`LICENSE`). Código e recursos de terceiros mantêm suas próprias licenças, listadas em `THIRD_PARTY_NOTICES.md`.
