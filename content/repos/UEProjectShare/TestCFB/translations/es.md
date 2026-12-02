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

> Actualmente solo se ha compilado y subido la versión Win64. Para admitir otras plataformas, basta con modificar `PlatformAllowList` y `SupportedTargetPlatforms` en `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`.

> Si encuentras algún problema durante el uso, puedes contactarme directamente en `Github` o dejar un mensaje en `https://www.bonan.online/ControlFlowsBlueprintSupport`.
---

# Documentación de pruebas de ControlFlowsBlueprintExampleActor

## Descripción general

`AControlFlowsBlueprintExampleActor` es un Actor de prueba de ejemplo para el plugin ControlFlowsBlueprint que demuestra las distintas funciones y formas de uso del sistema de flujo de control.

## Tipos de ejemplo

Selecciona el ejemplo a ejecutar mediante el enum `AutoRunExampleType`:

| Tipo | Descripción |
|------|------|
| `SimpleSequence` | Ejecución secuencial simple |
| `AsyncWait` | Operación de espera asíncrona |
| `Branch` | Selección de ramas |
| `Concurrent` | Ejecución concurrente |
| `Loop` | Ejecución en bucle |
| `SubFlow` | Subflujo anidado |
| `Complex` | Ejemplo mixto complejo |

## Propiedades de configuración

| Propiedad | Tipo | Valor predeterminado | Descripción |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Ejecutar automáticamente el ejemplo de Blueprint en BeginPlay |
| `bAutoRunExampleOnBeginPlay` | bool | false | Ejecutar automáticamente el ejemplo de C++ en BeginPlay |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Tipo de ejemplo que se ejecuta automáticamente |
| `ExampleDelayTime` | float | 2.0 | Tiempo de retardo para operaciones asíncronas (segundos) |
| `ExampleLoopCount` | int32 | 3 | Número de iteraciones para el ejemplo de bucle |

## Ejemplos detallados

### 1. SimpleSequence - Ejecución secuencial simple

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Ejecuta Step1 → Step2 → Step3 en orden.

### 2. AsyncWait - Espera asíncrona

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Flujo de ejecución:
1. Ejecutar el paso Prepare
2. Iniciar la operación asíncrona y esperar `ExampleDelayTime` segundos
3. Llamar a `NodeRef->ContinueFlow()` para continuar
4. Ejecutar el paso Cleanup

### 3. Branch - Selección de ramas

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Añadir ramas dinámicamente en `ExampleBranchSelector`:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Selecciona aleatoriamente una rama para ejecutarla.

### 4. Concurrent - Ejecución concurrente

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Añadir tareas concurrentes en `SetupConcurrentExample`:
- Task A
- Task B
- Task C

Todas las tareas se ejecutan en paralelo y se continúa cuando todas han finalizado.

### 5. Loop - Ejecución en bucle

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

En `ExampleLoopCondition`:
- Comprueba `CurrentLoopIteration >= ExampleLoopCount` para decidir si continuar
- Cada iteración ejecuta el paso "Loop Work" y un retardo de 0,5 segundos
- Devuelve `RunLoop` para continuar el bucle y `LoopFinished` para finalizarlo

### 6. SubFlow - Subflujo

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

El subflujo InitializeSubsystems incluye:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

El subflujo LoadResources incluye:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - Ejemplo mixto complejo

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Combina múltiples tipos de flujo de control.

## Callbacks de eventos

| Evento | Descripción |
|------|------|
| `OnFlowComplete` | Se dispara cuando el flujo se completa |
| `OnStepComplete` | Se dispara cuando un paso se completa |
| `OnFlowCancelled` | Se dispara cuando el flujo se cancela |

## Funciones invocables desde Blueprint

| Función | Descripción |
|------|------|
| `BP_CreateExampleFlow` | Crear flujo de control de ejemplo |
| `RunSimpleSequenceExample` | Ejecutar ejemplo de secuencia simple |
| `RunAsyncWaitExample` | Ejecutar ejemplo de espera asíncrona |
| `RunBranchExample` | Ejecutar ejemplo de ramas |
| `RunConcurrentExample` | Ejecutar ejemplo concurrente |
| `RunLoopExample` | Ejecutar ejemplo de bucle |
| `RunSubFlowExample` | Ejecutar ejemplo de subflujo |
| `RunComplexExample` | Ejecutar ejemplo mixto complejo |

## Eventos implementables en Blueprint

| Evento | Parámetro | Descripción |
|------|------|------|
| `OnStepExecuted` | StepName | Al ejecutarse un paso |
| `OnAsyncStepStarted` | StepName | Al iniciarse un paso asíncrono |
| `OnFlowCompleted` | FlowName | Al completarse el flujo |
| `OnFlowCancelled` | FlowName | Al cancelarse el flujo |

## Uso

1. Coloca `AControlFlowsBlueprintExampleActor` en el nivel
2. Configura `bAutoRunExampleOnBeginPlay = true`
3. Selecciona `AutoRunExampleType`
4. Ejecuta el juego y revisa la salida del registro

O llama manualmente a las funciones `RunXxxExample()` en Blueprint o C++.
