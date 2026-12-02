[Deutsch](https://zdoc.app/de/CingZeoi/AudioLoopbackRecorder) | 
[English](https://zdoc.app/en/CingZeoi/AudioLoopbackRecorder) | 
[Español](https://zdoc.app/es/CingZeoi/AudioLoopbackRecorder) | 
[français](https://zdoc.app/fr/CingZeoi/AudioLoopbackRecorder) | 
[日本語](https://zdoc.app/ja/CingZeoi/AudioLoopbackRecorder) | 
[한국어](https://zdoc.app/ko/CingZeoi/AudioLoopbackRecorder) | 
[Português](https://zdoc.app/pt/CingZeoi/AudioLoopbackRecorder) | 
[Русский](https://zdoc.app/ru/CingZeoi/AudioLoopbackRecorder) | 
[中文](https://zdoc.app/zh/CingZeoi/AudioLoopbackRecorder)

---

## Gravador de Loopback de Áudio Isolado por Processo
Um programa de console simples escrito em C++ capaz de gravar internamente o som emitido por um processo específico (ou excluir um processo designado), além de suportar a gravação tradicional de mixagem global — implementado inteiramente com APIs nativas do Windows, sem necessidade de instalar nenhuma placa de som virtual.

---

### **1. Sobre este programa (contexto)**

No uso diário do computador, gravar o som interno do sistema é uma necessidade muito comum, mas na prática o resultado costuma deixar a desejar. Muitas vezes queremos salvar um trecho de áudio, mas somos constantemente atrapalhados por sons repentinos de notificação, mensagens de voz alheias ou música de fundo, tornando difícil obter uma gravação limpa e pura.

Por exemplo, você está participando de uma aula online importante e deseja gravá-la por completo para revisar depois. O conteúdo é rico e a voz do professor está nítida. Porém, ao mesmo tempo, você é puxado para uma reunião de voz urgente da equipe com discussões barulhentas acontecendo. Se usar o gravador nativo do sistema ou um software comum nesse momento, ele misturará indiscriminadamente a voz do professor, a discussão dos colegas e os alertas sonoros de vários aplicativos. O que você obtém no final é uma gravação confusa e praticamente inutilizável. Então, seria possível "gravar" apenas o som de um software específico, assim como se seleciona uma janela para fazer uma captura de tela?

Outro exemplo são pessoas que usam leitores de tela e querem gravar um podcast. Elas dependem da voz do leitor de tela para navegar pelos documentos e executar ações, mas esses avisos jamais podem aparecer no trabalho final compartilhado. Ou então deseja-se gravar apenas o som de um programa específico e nada mais, como gravar um tutorial capturando também o áudio do leitor de tela. Mais complicado ainda: muitos notebooks modernos simplesmente removeram o recurso "Mixagem Estéreo" (Stereo Mix) para simplificar os drivers de áudio, tornando até a gravação interna básica do sistema inacessível e trazendo enorme transtorno ao processo criativo.

Para desenvolvedores, existem dores semelhantes. Suponha que seja necessário desenvolver um aplicativo de karaokê para PC que grave simultaneamente a voz seca do usuário (entrada do microfone) e o acompanhamento musical vindo de um player. Nas implementações tradicionais de núcleo de áudio, isso é quase impossível: os métodos convencionais só gravam a mixagem do sistema — a saída combinada de todos os sons — sem conseguir isolar o fluxo de áudio puro do player de acompanhamento (como QQ Music ou NetEase Cloud Music). Desenvolvedores muitas vezes precisam recorrer a roteamento de áudio virtual ou interceptação por injeção em processos, soluções complexas que elevam a barreira de uso e introduzem instabilidade.

É como um software de captura de tela que só consegue capturar a tela inteira, sem permitir selecionar a área de uma única janela. A gravação interna tradicional equivale a uma "captura de tela cheia", misturando todos os sons em reprodução em um único bloco sem que o usuário possa separar o áudio de um processo específico. Já a captura de áudio em nível de processo que implementamos equivale a uma operação precisa de "captura de janela": permite apontar um aplicativo específico e capturar exclusivamente seu fluxo sonoro, alcançando verdadeiro isolamento em nível de áudio.

Todos os cenários acima apontam para um problema central: **a captura precisa e isolada de fluxos de áudio em nível de processo**.

No passado, a saída mais comum era usar dispositivos de áudio virtuais (como VB-CABLE, Voicemeeter, etc.). Drivers de áudio virtuais criam canais virtuais de entrada e saída no computador, permitindo que o usuário "interligue" manualmente os fluxos de áudio de diferentes aplicativos, o que de fato proporciona certa separação. Contudo, isso geralmente exige que o usuário compreenda conceitos relativamente complexos de roteamento de áudio e configure tudo manualmente, além de a camada de software adicional poder introduzir latência ou problemas de estabilidade difíceis de diagnosticar.

O ponto de virada surgiu por volta do Windows 10 2004 (build 19041). A Microsoft liberou pela primeira vez na arquitetura de áudio subjacente WASAPI o suporte nativo à **captura de loopback de áudio em nível de processo**. Isso significa que os desenvolvedores finalmente podem solicitar diretamente ao sistema operacional a captura do fluxo de áudio de um processo específico, sem depender de "atalhos" com ferramentas de terceiros.

Este projeto é um programa leve de linha de comando construído sobre essa capacidade do sistema. Ele visa oferecer aos usuários uma nova abordagem, aproveitando as interfaces nativas de sessão de áudio do Windows para capturar de forma rápida e precisa a saída de áudio de aplicativos específicos.

Mais importante ainda, esse recurso tem uma aplicação de altíssimo valor: fornecer entrada de alta qualidade para reconhecimento de fala por IA. Modelos de transcrição como o OpenAI Whisper são muito sensíveis à relação sinal-ruído do áudio de entrada. Com a solução demonstrada neste projeto, ao isolar o fluxo de áudio por modo de exclusão ou inclusão de processo, o usuário pode filtrar facilmente música de fundo, vozes irrelevantes e notificações do sistema vindas de outros aplicativos, entregando um fluxo de áudio muito mais limpo ao motor de reconhecimento e elevando significativamente a precisão e a confiabilidade de legendas em tempo real, atas de reunião e aplicações afins. Tudo isso sem hardware adicional nem configurações complexas, executado nativamente no nível do sistema com excelente desempenho.

---

### **2. Recursos e Instruções de Uso**

#### **2.1 Visão Geral dos Recursos**

Este programa é uma ferramenta simples de gravação interna via linha de comando focada em diferentes níveis de captura de loopback de áudio:

*   **Gravação de Loopback Global**: Captura todo o som do dispositivo de saída de áudio padrão atual do sistema, equivalente ao recurso tradicional de "Mixagem Estéreo", sem depender de suporte de hardware.
*   **Gravação com Inclusão de Processo**: Tem como alvo um ID de Processo (PID) e grava apenas o som emitido por esse processo específico e todos os seus processos filhos.
*   **Gravação com Exclusão de Processo**: Também tem como alvo um ID de Processo (PID) e grava todo o som do sistema, exceto o emitido por esse processo específico e seus processos filhos.
*   **Saída em Formato Padrão**: Todo áudio capturado é salvo como arquivo `.wav` PCM bruto (formato: taxa de amostragem de 44,1 kHz, profundidade de 16 bits, estéreo de dois canais).
*   **Nativo e Leve**: O programa chama diretamente as APIs nativas do Windows, sem exigir instalação de drivers de terceiros ou bibliotecas dependentes; é um executável único portátil com sobrecarga muito baixa.
*   **Assíncrono e de Baixo Consumo**: Construído sobre um modelo assíncrono orientado a eventos, com consumo de CPU muito baixo durante a gravação, sem prejudicar o desempenho do sistema.

#### **2.2 Como Usar**

##### **2.2.1 Preparação: obter o ID do Processo (PID)**

Antes de usar o modo "Inclusão de processo" (mode 1) ou "Exclusão de processo" (mode 2), é necessário saber o ID do Processo (PID) do programa alvo. Trata-se de um número dinâmico que pode mudar a cada inicialização do programa. Você pode encontrá-lo no Gerenciador de Tarefas do Windows seguindo estas etapas:

1.  Pressione o atalho `Ctrl + Shift + Esc` para abrir o Gerenciador de Tarefas.
2.  Se ele estiver no modo simplificado, clique em "Mais detalhes" no canto inferior esquerdo para expandir.
3.  Alterne para a guia "Detalhes".
4.  Na coluna "Nome", localize o nome do processo do aplicativo que deseja gravar ou excluir, como `chrome.exe` (Google Chrome), `msedge.exe` (Edge), `wmplayer.exe` (Windows Media Player), etc.
5.  Ao lado dele, o número exibido na coluna "PID" é o ID do processo de que você precisa.

##### **2.2.2 Descrição dos Parâmetros de Linha de Comando**

O programa é controlado pelos três parâmetros de linha de comando abaixo:

*   `--pid <PID>`: Especifica o ID do processo alvo. Este parâmetro é obrigatório nos modos `1` e `2`.
*   `--mode <MODE>`: Define o modo de gravação. Este parâmetro é obrigatório.
    *   `0`: Modo de loopback global
    *   `1`: Modo de inclusão de processo
    *   `2`: Modo de exclusão de processo
*   `--path <FILEPATH>`: Especifica o caminho completo e o nome do arquivo `.wav` de saída. Este parâmetro é obrigatório.

##### **2.2.3 Exemplos de Uso**

**Modo 0: Gravação Global (grava todos os sons do sistema)**

*   **Cenário**: Você deseja gravar todos os sons reproduzidos atualmente no computador e salvá-los na unidade `D:\` com o nome `system_audio.wav`.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --mode 0 --path D:\system_audio.wav
    ```

**Modo 1: Modo de Inclusão de Processo (grava apenas o som do programa especificado)**

*   **Cenário**: Você está assistindo a um vídeo online no navegador Chrome e deseja gravar apenas o som do navegador. Pelo Gerenciador de Tarefas, verificou que o PID de `chrome.exe` é `8888`. Deseja salvar a gravação em `D:\` como `chrome_audio.wav`.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --pid 8888 --mode 1 --path D:\chrome_audio.wav
    ```

**Modo 2: Modo de Exclusão de Processo (grava todos os sons, exceto o do programa especificado)**

*   **Cenário**: Você está participando de uma reunião online importante enquanto um reprodutor de música em segundo plano (suponha PID `9999`) está tocando música. Você deseja gravar apenas a reunião e os demais processos, excluindo completamente a música.
*   **Comando**:
    ```shell
    ProcessAudioRecorder.exe --pid 9999 --mode 2 --path D:\meeting_audio.wav
    ```

##### **2.2.4 Parar a Gravação**

Quando o comando for executado com sucesso, o programa iniciará a gravação e você verá no console uma mensagem de status em tempo real semelhante a esta:

```
● Recording [00:00:15] - Press Ctrl+C to stop
```

Isso exibe dinamicamente a duração gravada até o momento.

Quando quiser parar a gravação, certifique-se de que o foco de entrada esteja na janela do console e pressione `Ctrl + C`. O programa responderá imediatamente, encerrará a captura de áudio de forma graciosa, gravará todos os dados em buffer no arquivo, corrigirá o cabeçalho WAV e sairá automaticamente. O arquivo estará salvo por completo no caminho especificado.

---

### **3. Ideia de Implementação**

Todo o código central deste programa está concentrado na classe `CLoopbackCapture`. Durante o desenvolvimento, o projeto girou principalmente em torno de alguns problemas-chave. A seguir, compartilhamos esse raciocínio e os detalhes técnicos específicos de implementação.

#### **3.1 Arquitetura Geral: Por Que Desacoplar Captura e Escrita?**

Uma ideia inicial era fazer tudo em um único loop simples: verificar se há dados de áudio, capturá-los e gravá-los diretamente no arquivo. Mas isso logo se mostrou inviável.

O problema é que a captura de áudio é uma tarefa extremamente sensível ao tempo. O motor de áudio do Windows prepara um novo lote de dados de áudio em intervalos fixos (por exemplo, a cada 10 milissegundos). O programa precisa responder dentro dessa janela minúscula e retirar os dados do buffer. Qualquer pequeno atraso — algumas dezenas de milissegundos — pode fazer com que, na chegada do próximo pacote, o buffer ainda não tenha sido esvaziado, causando sobrescrita de dados, ou seja, os famosos "estalidos" ou "perda de quadros".

Já a operação de escrita em arquivo é essencialmente uma operação de E/S. Seu tempo de conclusão depende de muitos fatores incontroláveis: se o disco é mecânico ou SSD, se a E/S do sistema está ocupada, se há antivírus fazendo varredura, etc. O tempo gasto pode variar de alguns milissegundos a centenas de milissegundos, sendo muito instável.

Colocar essas duas tarefas na mesma thread seria o equivalente a fazer um velocista de 100 metros correr carregando um saco de areia de peso imprevisível. O resultado é fácil de imaginar.

Portanto, a primeira decisão arquitetural crucial foi **separar completamente essas duas tarefas**. O programa adota um padrão clássico de fila produtor-consumidor:

1.  **Criar uma thread "produtora"**: Esse papel é desempenhado pela thread de callback do Windows Media Foundation (WMF). Sua responsabilidade foi projetada para ser única e pura: assim que é acordada pelo sistema, captura os dados da memória compartilhada do motor de áudio o mais rápido possível via `m_AudioCaptureClient->GetBuffer()` e, em seguida, **move** imediatamente o bloco de dados (um `std::vector<BYTE>`) para uma fila compartilhada em memória `m_AudioQueue`. Concluída essa ação, sua tarefa termina e ela cede o controle imediatamente aguardando o próximo despertar. Todo o processo ocorre em memória, em altíssima velocidade.

2.  **Criar uma thread "consumidora"**: Trata-se de uma thread C++ padrão (`std::thread`) criada manualmente na função `OnStartCapture`, executando a função `WriterThreadProc`. Essa thread pode seguir um ritmo tranquilo. Seu único trabalho é verificar se há dados pendentes na fila `m_AudioQueue`; se houver, retira-os e chama `WriteFile` sem pressa para gravá-los em disco. Mesmo que essa escrita demore mais, ela nunca bloqueia o produtor que roda em alta velocidade.

Ambas trocam dados por meio da fila `m_AudioQueue` e se sincronizam com o mutex `m_QueueMutex`, alcançando um desacoplamento espaço-temporal perfeito e garantindo na raiz a fluidez da captura de áudio e a integridade dos dados.

#### **3.2 API Principal: Explorando o "Canal Secreto" dos Fluxos de Áudio por Processo**

A mágica do isolamento por processo não vem de nenhuma técnica complexa de análise de pacotes de áudio em tempo real, mas de ter encontrado a implementação correta de API do sistema. Para gravação global, usamos o tradicional `IMMDevice::Activate` da `WASAPI` para obter a interface `IAudioClient` do dispositivo de áudio padrão. Porém, para alcançar o isolamento por processo, é indispensável usar a função `ActivateAudioInterfaceAsync`.

O ponto central dessa função está no seu terceiro parâmetro, uma estrutura `PROPVARIANT`. O chamador precisa passar ali uma estrutura `AUDIOCLIENT_ACTIVATION_PARAMS`. Dois campos são fundamentais:
*   `ActivationType` deve ser definido como `AUDIOCLIENT_ACTIVATION_TYPE_PROCESS_LOOPBACK`.
*   `ProcessLoopbackParams.TargetProcessId` é definido como o PID do processo alvo que desejamos capturar.

Ao chamar `ActivateAudioInterfaceAsync` com esses parâmetros, estamos na prática enviando uma solicitação especial ao subsistema de áudio do Windows (`AudioSrv.dll`). Ao receber essa solicitação, o sistema não nos retorna um endpoint de áudio correspondente a um dispositivo físico (como alto-falantes), mas sim **constrói dinamicamente no kernel um endpoint de captura virtual associado exclusivamente ao fluxo de áudio do processo alvo**.

Todos os dados que posteriormente capturamos desse endpoint via `IAudioCaptureClient` já são naturalmente um fluxo de áudio puro "filtrado" pelo sistema. A eficiência e a estabilidade desse suporte nativo fornecido pelo sistema operacional superam de longe qualquer solução em camada de aplicação. Falando sério, na primeira vez em que consegui chamá-la e capturar o áudio puro de um processo, tive mesmo a sensação empolgante de ter encontrado um "canal secreto".

#### **3.3 Modelo Assíncrono: Evoluindo de "Espera Ocupada" para "Orientado a Eventos"**

Definida a forma de obter os dados, a próxima questão era: como saber *quando* ir buscá-los?

A ideia mais ingênua é iniciar um loop chamando continuamente `IAudioCaptureClient::GetNextPacketSize()` para verificar se há dados novos, adicionando um breve `Sleep` no meio para evitar uso excessivo de CPU. Embora simples, essa abordagem de "espera ocupada" ou polling tem desvantagens claras: é difícil acertar a duração do `Sleep` — longa demais aumenta a latência, curta demais desperdiça recursos de CPU.

Felizmente, a WASAPI oferece um modelo orientado a eventos muito mais elegante. Em `ActivateCompleted` e `ActivateAudioInterfaceGlobal`, configuramos o seguinte:
1.  Primeiro, por meio de `m_AudioClient->SetEventHandle(m_SampleReadyEvent.get())`, informamos ao cliente de áudio um handle de evento de kernel (`m_SampleReadyEvent`) criado por nós. Assim, sempre que o motor de áudio prepara um novo lote de dados, ele dispara (Set) esse evento automaticamente.
2.  Em seguida, utilizamos a função `MFPutWaitingWorkItem` da Media Foundation. Ela funciona como um agendador inteligente ao qual dizemos: "Monitore o evento `m_SampleReadyEvent` para mim. Assim que ele for disparado, aloque uma thread do seu pool para executar minha função de callback `OnSampleReady`."
3.  O passo mais crucial é que, após processar os dados em `OnSampleReady`, enquanto o programa ainda estiver capturando, ao final da função **chamamos `MFPutWaitingWorkItem` novamente**, renovando a inscrição de monitoramento para o próximo evento.

Isso fecha um ciclo perfeito. Na maior parte do tempo em que não há dados de áudio, não existe nenhuma thread de captura ativa e o uso de CPU relacionado é praticamente zero. Somente quando uma interrupção de hardware notifica a CPU sobre novos dados e o motor de áudio conclui o processamento e dispara o evento é que nosso código acorda e é executado. É um padrão assíncrono muito eficiente.

#### **3.4 Prática de Engenharia: Uma Macro C++ para Simplificar Callbacks COM**

Lidar com APIs de baixo nível do Windows — especialmente APIs centrais como Media Foundation — significa inevitavelmente lidar com COM. Isso implica implementar diversas interfaces de callback, como `IActivateAudioInterfaceCompletionHandler` e `IMFAsyncCallback`. O código de livro exige uma `class` separada para cada interface, implementando integralmente os três métodos de `IUnknown`: `QueryInterface`, `AddRef` e `Release`. O projeto precisa de pelo menos três objetos de callback assim; escrever tudo desse jeito gera muito código repetitivo idêntico que muda apenas de nome.

Eu particularmente detesto escrever esse tipo de código repetitivo, e aposto que você também. Para manter a classe principal `CLoopbackCapture` mais limpa, aproveitei uma técnica comum de engenharia em C++ e defini a macro `METHODASYNCCALLBACK` em `common.h`.

Não se trata de uma simples substituição de texto. Quando usamos `METHODASYNCCALLBACK(CLoopbackCapture, SampleReady, OnSampleReady)` na classe `CLoopbackCapture`, o pré-processador expande e **define dentro de `CLoopbackCapture` uma classe aninhada chamada `CallbackSampleReady`**. Essa classe aninhada herda de `IMFAsyncCallback` e implementa todos os seus métodos.

O truque-chave aqui é a macro `offsetof`. No construtor e nos métodos da classe aninhada, conseguimos obter pelo ponteiro `this` o endereço do objeto aninhado atual. Como ele é declarado como variável membro dentro de `CLoopbackCapture`, existe um deslocamento fixo, calculável em tempo de compilação, entre o seu endereço e o do objeto `CLoopbackCapture` externo. Por meio da linha `(Parent*)((BYTE*)this - offsetof(Parent, m_x##AsyncCallback))`, calculamos de volta com segurança o ponteiro para o objeto pai e delegamos perfeitamente a chamada `Invoke` do callback para a função membro `OnSampleReady` da classe pai.

Com essa abordagem, substituímos dezenas de linhas repetitivas de implementação COM por uma única linha de macro na classe principal, garantindo segurança de tipos e alto desempenho.

#### **3.5 Detalhes de Concorrência: Uso Correto de `std::condition_variable`**

Na thread consumidora `WriterThreadProc`, quando a fila de áudio `m_AudioQueue` está vazia, é preciso aguardar. Aguardar com um loop como `while(m_AudioQueue.empty()) {}` levaria um núcleo de CPU a 100%.

Aqui utilizamos `std::condition_variable`, introduzida no C++11, para realizar uma espera eficiente. A chamada `m_QueueCV.wait(lock, ...)` coloca a thread consumidora para dormir e libera atomicamente o mutex `lock`, permitindo que a thread produtora entre na seção crítica.

Vale destacar o segundo parâmetro da função `wait`, a expressão lambda `[this] { return !m_AudioQueue.empty() || !m_bIsCapturing; }`. Ela não é apenas uma condição de despertar. Quem conhece programação multithread sabe que variáveis de condição estão sujeitas a "despertares espúrios" (spurious wakeups), quando uma thread acorda inesperadamente sem ter recebido `notify`. Sem esse predicado lambda, uma thread acordada de forma espúria seguiria adiante mesmo com a fila ainda vazia, causando erros. Com o lambda, toda vez que a thread acorda — seja de forma normal ou espúria — ela reavalia essa condição e `wait` só retorna quando a condição for verdadeira (fila não vazia ou captura encerrada). Esse é um detalhe fundamental para garantir a correção de código concorrente.

#### **3.6 Garantia de Robustez: Gerenciamento de Recursos com WIL**

Por fim, vale falar sobre a robustez do código. Ao escrever programas Windows em C++, uma das maiores dores de cabeça é o gerenciamento de recursos. Ponteiros de interface COM precisam de `Release`, handles de kernel (`HANDLE`) precisam de `CloseHandle`. Em funções complexas com múltiplos caminhos de `return` ou possibilidade de exceções, esquecer de liberar um recurso em algum ramo é algo muito comum — e a raiz de muitos programas ficarem instáveis após longos períodos em execução.

Para resolver isso de vez, o projeto adota integralmente a biblioteca oficial Windows Implementation Library (WIL) da Microsoft. Trata-se de uma biblioteca header-only que oferece classes wrapper inteligentes baseadas no conceito de RAII (Resource Acquisition Is Initialization).

No código, você verá muitas declarações como:
*   `wil::com_ptr_nothrow<IAudioClient> m_AudioClient;` em vez de ponteiros brutos `IAudioClient*`. Quando o objeto `m_AudioClient` é destruído, seu destrutor chama `Release()` automaticamente.
*   `wil::unique_hfile m_hFile;` em vez de `HANDLE`. Quando o objeto `m_hFile` sai de escopo, seu destrutor chama `CloseHandle()` automaticamente.
*   `wil::unique_event_nothrow m_SampleReadyEvent;` da mesma forma, para gerenciar handles de eventos.

Com o uso completo da WIL, não precisamos mais escrever manualmente nenhuma instrução de liberação de recursos no código. Os mecanismos de escopo e destrutores do C++ garantem que, independentemente de como uma função retorne, todos os recursos gerenciados sejam liberados de forma correta e pontual. Isso torna a lógica muito mais limpa, elimina vazamentos de recursos na raiz e aumenta enormemente a satisfação de escrever código de sistema de baixo nível.

---

### **4. Compilação e Build**

Este projeto é compilado com o Visual Studio 2022 e depende do conjunto de ferramentas padrão de C++ e do Windows SDK.

#### **4.1 Requisitos de Ambiente**

*   **IDE**: Visual Studio 2022
*   **Carga de trabalho**: É necessário instalar a carga de trabalho "Desenvolvimento para desktop com C++" (Desktop development with C++).
*   **Windows SDK**: Versão 10.0.19041.0 ou superior.

#### **4.2 Etapas de Build**

1.  **Clonar o repositório**
    ```bash
    git clone https://github.com/CingZeoi/AudioLoopbackRecorder.git
    ```

2.  **Abrir a solução**
    Abra `ProcessAudioRecorder.sln` na raiz do repositório usando o Visual Studio 2022.

3.  **Restaurar pacotes NuGet**
    O projeto depende de `Microsoft.Windows.ImplementationLibrary` (WIL), gerenciada via NuGet. No Gerenciador de Soluções, clique com o botão direito na solução `ProcessAudioRecorder` e selecione "Restaurar Pacotes NuGet" (Restore NuGet Packages). O Visual Studio baixará e configurará automaticamente as dependências necessárias.

4.  **Compilar o projeto**
    *   Na barra de ferramentas superior do Visual Studio, selecione "Release" como configuração da solução.
    *   Selecione "x64" como plataforma da solução.
    *   No menu principal, selecione "Compilar" (Build) -> "Compilar Solução" (Build Solution), ou pressione diretamente `F7`.

---

### **5. Limitações Atuais e Possíveis Melhorias Futuras**

O objetivo original deste projeto era validar a viabilidade da nova interface de áudio do Windows na resolução de cenários específicos; portanto, a implementação atual se assemelha mais a um "protótipo de demonstração" funcional voltado a apresentar uma nova abordagem do que a um produto maduro completo. Por limitações de tempo e esforço pessoal, muitas direções promissoras foram apenas tocadas superficialmente.

A captura de áudio em nível de processo é uma demanda relativamente de nicho, mas resolve dores reais e essenciais para determinados públicos e cenários. Este programa estabilizou o fluxo central de captura, mas ainda é um diamante bruto a ser lapidado. Se você tiver interesse nessa direção, seguem algumas ideias de melhoria que considero muito valiosas e ainda não foram implementadas:

*   **Expansão de formatos de saída**
    Atualmente o programa suporta apenas a saída em arquivos WAV não comprimidos. Essa é a escolha mais direta para garantir a máxima qualidade sonora, mas resulta em arquivos grandes. Uma melhoria evidente é integrar bibliotecas de codificação de áudio — por exemplo, integrar a biblioteca `lame` para suportar saída em MP3 ou a biblioteca `libopus` para suportar o formato Opus, mais moderno e com maior taxa de compressão. Isso aumentaria muito a utilidade prática do programa.

*   **Otimização da forma de interação**
    A interface de linha de comando é eficiente para desenvolvedores, mas para usuários comuns ter de abrir o Gerenciador de Tarefas todas as vezes para procurar o PID e digitar comandos é pouco prático. Desenvolver uma interface gráfica simples reduziria drasticamente a barreira de uso — por exemplo, uma lista exibindo todos os processos que estão reproduzindo áudio no momento, permitindo iniciar ou parar a gravação com um clique, o que seria um enorme salto de experiência.

*   **Encapsulamento modular da lógica central**
    Atualmente toda a lógica de captura está encapsulada na classe C++ `CLoopbackCapture`, projetada justamente para alta coesão e boa independência. Em tese, podemos refatorar levemente essa classe, compilá-la como uma biblioteca de vínculo dinâmico (DLL) e exportar uma API estável em estilo C. Se isso for alcançado, o `ProcessAudioRecorder` deixará de ser apenas uma ferramenta e se tornará um "motor de captura de áudio" reutilizável, permitindo que Python, C#, Rust ou qualquer outra linguagem com suporte a FFI integre facilmente a captura de áudio por processo e dê origem a aplicações ainda mais interessantes.

Este programa é apenas o primeiro passo nessa direção. Disponibilizo-o em código aberto na esperança de oferecer uma ideia viável e uma implementação de referência para quem enfrenta problemas semelhantes. Se você tiver novas ideias ou um entendimento mais profundo em alguma direção, será muito bem-vindo para abrir uma Issue para discussão ou enviar um Pull Request diretamente.

---

### **6. Agradecimentos e Licença**

#### **Agradecimentos**

Antes de tudo, agradeço aos engenheiros da Microsoft por fornecerem na plataforma Windows uma interface de captura de áudio em nível de processo tão poderosa e bem projetada — ela é a base de toda esta implementação.

Agradeço também à equipe de desenvolvimento da Windows Implementation Library (WIL), cuja excelente biblioteca torna a programação de sistema moderna e segura em C++ para Windows muito mais eficiente e prazerosa.

Durante o desenvolvimento e a exploração, também me beneficiei enormemente de diversos artigos técnicos, documentações e discussões da comunidade sobre WASAPI e Media Foundation compartilhados na internet — fica aqui o meu agradecimento a todos.

#### **Acordo de Licença**

**Copyright (c) 2025 CingZeoi(Cirong.Zhang). All rights reserved.**

Este projeto é licenciado sob a **Licença MIT**.

É concedida permissão gratuita a qualquer pessoa que obtenha uma cópia deste software e dos arquivos de documentação associados (o "Software") para lidar com o Software sem restrições, incluindo, sem limitação, os direitos de usar, copiar, modificar, fundir, publicar, distribuir, sublicenciar e/ou vender cópias do Software, e permitir que as pessoas a quem o Software é fornecido o façam, sujeito às seguintes condições:

**O aviso de direitos autorais acima e este aviso de permissão devem ser incluídos em todas as cópias ou partes substanciais do Software.**

O propósito original deste software é servir como uma ferramenta técnica para atender a necessidades legítimas e autorizadas de processamento e gravação de áudio.

**É proibido usar este software para qualquer finalidade que viole leis locais, nacionais ou internacionais.** Isso inclui, sem limitação, gravar, interceptar ou coletar conversas ou dados de áudio privados sem o consentimento explícito de todas as partes envolvidas. A gravação de áudio é regida por rigorosas leis de privacidade em muitas jurisdições.

O usuário deste software assume total responsabilidade por garantir que seu uso esteja em conformidade com todas as leis aplicáveis de proteção à privacidade e segurança de dados. O autor não assume qualquer responsabilidade por qualquer uso indevido deste software ou por quaisquer consequências legais decorrentes de tal uso indevido. Utilize esta ferramenta de forma responsável, respeitando a privacidade e os direitos legítimos de terceiros.

O software é fornecido "como está", sem garantia de qualquer tipo, expressa ou implícita, incluindo, mas não se limitando às garantias de comercialização, adequação a uma finalidade específica e não violação. Em nenhuma circunstância os autores ou detentores dos direitos autorais serão responsáveis por qualquer reclamação, dano ou outra responsabilidade, seja em ação contratual, delito ou de outra natureza, decorrente de, fora de ou em conexão com o software ou o uso ou outras negociações no software.

---

### **7. Referências**

Durante o desenvolvimento, os seguintes documentos oficiais da Microsoft forneceram orientação e referência essenciais:

1.  **[Capturing an Audio Stream](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/capturing-a-stream.md)**
    *   Detalha o fluxo básico e os conceitos centrais para capturar fluxos de áudio usando WASAPI.

2.  **[Loopback Recording](https://github.com/MicrosoftDocs/win32/blob/docs/desktop-src/CoreAudio/loopback-recording.md)**
    *   Explica como realizar a gravação de loopback de áudio, servindo como base teórica para o recurso "Mixagem Estéreo".

---

### **Sobre o autor:**

**Cirong Zhang (张赐荣)**, pessoa com deficiência visual, promotor da acessibilidade digital.

Há muitos anos dedicado profundamente à pesquisa e prática de acessibilidade em Web/PC/Mobile, com sólida teoria própria e ampla experiência prática em soluções de acessibilidade multiplataforma.

Especialista em design de experiência de software para usuários com deficiência visual, dedicado a melhorar a acessibilidade dos produtos por meio de sua competência profissional.
