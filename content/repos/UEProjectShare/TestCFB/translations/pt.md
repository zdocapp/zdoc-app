<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/UEProjectShare/TestCFB) | 
[English](https://zdoc.app/en/UEProjectShare/TestCFB) | 
[Español](https://zdoc.app/es/UEProjectShare/TestCFB) | 
[français](https://zdoc.app/fr/UEProjectShare/TestCFB) | 
[日本語](https://zdoc.app/ja/UEProjectShare/TestCFB) | 
[한국어](https://zdoc.app/ko/UEProjectShare/TestCFB) | 
[Português](https://zdoc.app/pt/UEProjectShare/TestCFB) | 
[Русский](https://zdoc.app/ru/UEProjectShare/TestCFB) | 
[中文](https://zdoc.app/zh/UEProjectShare/TestCFB)

---

> Atualmente apenas a versão Win64 foi compilada e enviada. Para oferecer suporte a outras plataformas, basta modificar `PlatformAllowList` e `SupportedTargetPlatforms` em `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`.

> Se encontrar qualquer problema durante o uso, você pode entrar em contato diretamente comigo no `Github` ou deixar uma mensagem em `https://www.bonan.online/ControlFlowsBlueprintSupport`.
---

# Documentação de testes do ControlFlowsBlueprintExampleActor

## Visão geral

`AControlFlowsBlueprintExampleActor` é um Actor de teste de exemplo para o plugin ControlFlowsBlueprint, demonstrando os diversos recursos e formas de uso do sistema de fluxo de controle.

## Tipos de exemplo

Selecione o exemplo a ser executado por meio da enumeração `AutoRunExampleType`:

| Tipo | Descrição |
|------|------|
| `SimpleSequence` | Execução sequencial simples |
| `AsyncWait` | Operação de espera assíncrona |
| `Branch` | Seleção de ramificação |
| `Concurrent` | Execução concorrente |
| `Loop` | Execução em loop |
| `SubFlow` | Subfluxo aninhado |
| `Complex` | Exemplo misto complexo |

## Propriedades de configuração

| Propriedade | Tipo | Padrão | Descrição |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Executar automaticamente o exemplo em Blueprint no BeginPlay |
| `bAutoRunExampleOnBeginPlay` | bool | false | Executar automaticamente o exemplo em C++ no BeginPlay |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Tipo de exemplo executado automaticamente |
| `ExampleDelayTime` | float | 2.0 | Tempo de atraso para operações assíncronas (segundos) |
| `ExampleLoopCount` | int32 | 3 | Número de iterações para o exemplo de loop |

## Detalhes dos exemplos

### 1. SimpleSequence - Execução sequencial simples

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Executa Step1 → Step2 → Step3 em ordem.

### 2. AsyncWait - Espera assíncrona

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Fluxo de execução:
1. Executar a etapa Prepare
2. Iniciar a operação assíncrona e aguardar `ExampleDelayTime` segundos
3. Chamar `NodeRef->ContinueFlow()` para continuar
4. Executar a etapa Cleanup

### 3. Branch - Seleção de ramificação

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Adicionar ramificações dinamicamente em `ExampleBranchSelector`:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Seleciona aleatoriamente uma ramificação para executar.

### 4. Concurrent - Execução concorrente

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Adicionar tarefas concorrentes em `SetupConcurrentExample`:
- Task A
- Task B
- Task C

Todas as tarefas são executadas em paralelo, prosseguindo após todas serem concluídas.

### 5. Loop - Execução em loop

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

Em `ExampleLoopCondition`:
- Verifica `CurrentLoopIteration >= ExampleLoopCount` para decidir se continua
- Cada iteração executa a etapa "Loop Work" e um atraso de 0,5 segundo
- Retorna `RunLoop` para continuar o loop e `LoopFinished` para encerrá-lo

### 6. SubFlow - Subfluxo

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

O subfluxo InitializeSubsystems inclui:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

O subfluxo LoadResources inclui:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - Exemplo misto complexo

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Combina vários tipos de fluxo de controle.

## Callbacks de eventos

| Evento | Descrição |
|------|------|
| `OnFlowComplete` | Disparado quando o fluxo é concluído |
| `OnStepComplete` | Disparado quando uma etapa é concluída |
| `OnFlowCancelled` | Disparado quando o fluxo é cancelado |

## Funções chamáveis em Blueprint

| Função | Descrição |
|------|------|
| `BP_CreateExampleFlow` | Criar fluxo de controle de exemplo |
| `RunSimpleSequenceExample` | Executar exemplo de sequência simples |
| `RunAsyncWaitExample` | Executar exemplo de espera assíncrona |
| `RunBranchExample` | Executar exemplo de ramificação |
| `RunConcurrentExample` | Executar exemplo concorrente |
| `RunLoopExample` | Executar exemplo de loop |
| `RunSubFlowExample` | Executar exemplo de subfluxo |
| `RunComplexExample` | Executar exemplo misto complexo |

## Eventos implementáveis em Blueprint

| Evento | Parâmetro | Descrição |
|------|------|------|
| `OnStepExecuted` | StepName | Quando uma etapa é executada |
| `OnAsyncStepStarted` | StepName | Quando uma etapa assíncrona é iniciada |
| `OnFlowCompleted` | FlowName | Quando o fluxo é concluído |
| `OnFlowCancelled` | FlowName | Quando o fluxo é cancelado |

## Como usar

1. Coloque `AControlFlowsBlueprintExampleActor` no nível
2. Defina `bAutoRunExampleOnBeginPlay = true`
3. Selecione `AutoRunExampleType`
4. Execute o jogo e verifique a saída do log

Ou chame manualmente as funções `RunXxxExample()` em Blueprint/C++.
