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

> На данный момент скомпилирована и загружена только версия для Win64. Чтобы добавить поддержку других платформ, достаточно изменить `PlatformAllowList` и `SupportedTargetPlatforms` в `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`.

> Если при использовании возникнут какие-либо проблемы, вы можете связаться со мной напрямую на `Github` или оставить сообщение на `https://www.bonan.online/ControlFlowsBlueprintSupport`.
---

# Документация по тестированию ControlFlowsBlueprintExampleActor

## Обзор

`AControlFlowsBlueprintExampleActor` — это тестовый Actor-пример для плагина ControlFlowsBlueprint, демонстрирующий различные возможности и способы использования системы потоков управления.

## Типы примеров

Выберите пример для запуска с помощью перечисления `AutoRunExampleType`:

| Тип | Описание |
|------|------|
| `SimpleSequence` | Простое последовательное выполнение |
| `AsyncWait` | Асинхронная операция ожидания |
| `Branch` | Выбор ветви |
| `Concurrent` | Параллельное выполнение |
| `Loop` | Выполнение в цикле |
| `SubFlow` | Вложенный подпоток |
| `Complex` | Сложный смешанный пример |

## Свойства конфигурации

| Свойство | Тип | По умолчанию | Описание |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Автоматически запускать Blueprint-пример при BeginPlay |
| `bAutoRunExampleOnBeginPlay` | bool | false | Автоматически запускать C++-пример при BeginPlay |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Тип примера для автоматического запуска |
| `ExampleDelayTime` | float | 2.0 | Время задержки для асинхронных операций (секунды) |
| `ExampleLoopCount` | int32 | 3 | Количество итераций для примера с циклом |

## Подробное описание примеров

### 1. SimpleSequence — простое последовательное выполнение

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Последовательно выполняет Step1 → Step2 → Step3.

### 2. AsyncWait — асинхронное ожидание

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Ход выполнения:
1. Выполнить шаг Prepare
2. Запустить асинхронную операцию и подождать `ExampleDelayTime` секунд
3. Вызвать `NodeRef->ContinueFlow()` для продолжения
4. Выполнить шаг Cleanup

### 3. Branch — выбор ветви

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Динамическое добавление ветвей в `ExampleBranchSelector`:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Случайным образом выбирает одну ветвь для выполнения.

### 4. Concurrent — параллельное выполнение

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Добавление параллельных задач в `SetupConcurrentExample`:
- Task A
- Task B
- Task C

Все задачи выполняются параллельно; выполнение продолжается после завершения всех задач.

### 5. Loop — выполнение в цикле

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

В `ExampleLoopCondition`:
- Проверяет `CurrentLoopIteration >= ExampleLoopCount`, чтобы решить, продолжать ли цикл
- На каждой итерации выполняется шаг "Loop Work" и задержка 0,5 секунды
- Возвращает `RunLoop` для продолжения цикла и `LoopFinished` для его завершения

### 6. SubFlow — подпоток

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

Подпоток InitializeSubsystems включает:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

Подпоток LoadResources включает:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex — сложный смешанный пример

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Комбинирует несколько типов потоков управления.

## Обратные вызовы событий

| Событие | Описание |
|------|------|
| `OnFlowComplete` | Срабатывает при завершении потока |
| `OnStepComplete` | Срабатывает при завершении шага |
| `OnFlowCancelled` | Срабатывает при отмене потока |

## Функции, вызываемые из Blueprint

| Функция | Описание |
|------|------|
| `BP_CreateExampleFlow` | Создать пример потока управления |
| `RunSimpleSequenceExample` | Запустить пример простой последовательности |
| `RunAsyncWaitExample` | Запустить пример асинхронного ожидания |
| `RunBranchExample` | Запустить пример ветвления |
| `RunConcurrentExample` | Запустить пример параллельного выполнения |
| `RunLoopExample` | Запустить пример цикла |
| `RunSubFlowExample` | Запустить пример подпотока |
| `RunComplexExample` | Запустить сложный смешанный пример |

## События, реализуемые в Blueprint

| Событие | Параметр | Описание |
|------|------|------|
| `OnStepExecuted` | StepName | При выполнении шага |
| `OnAsyncStepStarted` | StepName | При запуске асинхронного шага |
| `OnFlowCompleted` | FlowName | При завершении потока |
| `OnFlowCancelled` | FlowName | При отмене потока |

## Использование

1. Поместите `AControlFlowsBlueprintExampleActor` на уровень
2. Установите `bAutoRunExampleOnBeginPlay = true`
3. Выберите `AutoRunExampleType`
4. Запустите игру и проверьте вывод в журнале

Или вручную вызовите функции `RunXxxExample()` в Blueprint или C++.
