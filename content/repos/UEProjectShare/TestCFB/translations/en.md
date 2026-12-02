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

> Currently only the Win64 build has been compiled and uploaded. To support other platforms, simply modify `PlatformAllowList` and `SupportedTargetPlatforms` in `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`.

> If you encounter any issues during use, you can contact me directly on `Github` or leave a message at `https://www.bonan.online/ControlFlowsBlueprintSupport`.
---

# ControlFlowsBlueprintExampleActor Test Documentation

## Overview

`AControlFlowsBlueprintExampleActor` is an example test Actor for the ControlFlowsBlueprint plugin, demonstrating the various features and usage patterns of the Control Flow system.

## Example Types

Select the example to run via the `AutoRunExampleType` enum:

| Type | Description |
|------|------|
| `SimpleSequence` | Simple sequential execution |
| `AsyncWait` | Asynchronous wait operation |
| `Branch` | Branch selection |
| `Concurrent` | Concurrent execution |
| `Loop` | Loop execution |
| `SubFlow` | Nested sub-flow |
| `Complex` | Complex mixed example |

## Configuration Properties

| Property | Type | Default | Description |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Automatically run Blueprint example on BeginPlay |
| `bAutoRunExampleOnBeginPlay` | bool | false | Automatically run C++ example on BeginPlay |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Example type to run automatically |
| `ExampleDelayTime` | float | 2.0 | Delay time for async operations (seconds) |
| `ExampleLoopCount` | int32 | 3 | Iteration count for the loop example |

## Example Details

### 1. SimpleSequence - Simple Sequential Execution

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Executes Step1 → Step2 → Step3 in order.

### 2. AsyncWait - Asynchronous Wait

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Execution flow:
1. Execute the Prepare step
2. Start the async operation and wait `ExampleDelayTime` seconds
3. Call `NodeRef->ContinueFlow()` to continue
4. Execute the Cleanup step

### 3. Branch - Branch Selection

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Dynamically add branches in `ExampleBranchSelector`:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Randomly selects a branch to execute.

### 4. Concurrent - Concurrent Execution

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Add concurrent tasks in `SetupConcurrentExample`:
- Task A
- Task B
- Task C

All tasks execute in parallel, and execution continues once all have completed.

### 5. Loop - Loop Execution

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

In `ExampleLoopCondition`:
- Checks `CurrentLoopIteration >= ExampleLoopCount` to decide whether to continue
- Each iteration executes the "Loop Work" step and a 0.5-second delay
- Returns `RunLoop` to continue the loop, or `LoopFinished` to end the loop

### 6. SubFlow - Sub-Flow

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

The InitializeSubsystems sub-flow includes:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

The LoadResources sub-flow includes:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - Complex Mixed Example

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Combines multiple control flow types.

## Event Callbacks

| Event | Description |
|------|------|
| `OnFlowComplete` | Triggered when the flow completes |
| `OnStepComplete` | Triggered when a step completes |
| `OnFlowCancelled` | Triggered when the flow is cancelled |

## Blueprint-Callable Functions

| Function | Description |
|------|------|
| `BP_CreateExampleFlow` | Create an example control flow |
| `RunSimpleSequenceExample` | Run the simple sequence example |
| `RunAsyncWaitExample` | Run the async wait example |
| `RunBranchExample` | Run the branch example |
| `RunConcurrentExample` | Run the concurrent example |
| `RunLoopExample` | Run the loop example |
| `RunSubFlowExample` | Run the sub-flow example |
| `RunComplexExample` | Run the complex mixed example |

## Blueprint-Implementable Events

| Event | Parameter | Description |
|------|------|------|
| `OnStepExecuted` | StepName | When a step is executed |
| `OnAsyncStepStarted` | StepName | When an async step starts |
| `OnFlowCompleted` | FlowName | When the flow completes |
| `OnFlowCancelled` | FlowName | When the flow is cancelled |

## Usage

1. Place `AControlFlowsBlueprintExampleActor` into the level
2. Set `bAutoRunExampleOnBeginPlay = true`
3. Select `AutoRunExampleType`
4. Run the game and check the log output

Or manually call the `RunXxxExample()` functions in Blueprint or C++.
