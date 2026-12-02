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

> Derzeit wurde nur die Win64-Version kompiliert und hochgeladen. Um andere Plattformen zu unterstützen, müssen lediglich `PlatformAllowList` und `SupportedTargetPlatforms` in `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin` angepasst werden.

> Bei Problemen während der Verwendung können Sie mich direkt auf `Github` kontaktieren oder eine Nachricht unter `https://www.bonan.online/ControlFlowsBlueprintSupport` hinterlassen.
---

# ControlFlowsBlueprintExampleActor Testdokumentation

## Übersicht

`AControlFlowsBlueprintExampleActor` ist ein Beispiel-Test-Actor für das ControlFlowsBlueprint-Plugin und demonstriert verschiedene Funktionen und Anwendungsweisen des Control-Flow-Systems.

## Beispieltypen

Wählen Sie das auszuführende Beispiel über das Enum `AutoRunExampleType`:

| Typ | Beschreibung |
|------|------|
| `SimpleSequence` | Einfache sequenzielle Ausführung |
| `AsyncWait` | Asynchroner Wartevorgang |
| `Branch` | Verzweigungsauswahl |
| `Concurrent` | Gleichzeitige Ausführung |
| `Loop` | Schleifenausführung |
| `SubFlow` | Verschachtelter Sub-Flow |
| `Complex` | Komplexes gemischtes Beispiel |

## Konfigurationseigenschaften

| Eigenschaft | Typ | Standardwert | Beschreibung |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Blueprint-Beispiel bei BeginPlay automatisch ausführen |
| `bAutoRunExampleOnBeginPlay` | bool | false | C++-Beispiel bei BeginPlay automatisch ausführen |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Automatisch auszuführender Beispieltyp |
| `ExampleDelayTime` | float | 2.0 | Verzögerungszeit für asynchrone Operationen (Sekunden) |
| `ExampleLoopCount` | int32 | 3 | Anzahl der Iterationen für das Schleifenbeispiel |

## Detaillierte Beispiele

### 1. SimpleSequence - Einfache sequenzielle Ausführung

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Führt Step1 → Step2 → Step3 der Reihe nach aus.

### 2. AsyncWait - Asynchrones Warten

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Ausführungsablauf:
1. Schritt Prepare ausführen
2. Asynchrone Operation starten und `ExampleDelayTime` Sekunden warten
3. `NodeRef->ContinueFlow()` aufrufen, um fortzufahren
4. Schritt Cleanup ausführen

### 3. Branch - Verzweigungsauswahl

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Zweige dynamisch in `ExampleBranchSelector` hinzufügen:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Wählt zufällig einen Zweig zur Ausführung aus.

### 4. Concurrent - Gleichzeitige Ausführung

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Parallele Aufgaben in `SetupConcurrentExample` hinzufügen:
- Task A
- Task B
- Task C

Alle Aufgaben werden parallel ausgeführt; nach Abschluss aller Aufgaben wird fortgefahren.

### 5. Loop - Schleifenausführung

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

In `ExampleLoopCondition`:
- Prüft `CurrentLoopIteration >= ExampleLoopCount`, um zu entscheiden, ob fortgefahren wird
- Führt in jeder Iteration den Schritt "Loop Work" und eine Verzögerung von 0,5 Sekunden aus
- Gibt `RunLoop` zurück, um die Schleife fortzusetzen, und `LoopFinished`, um sie zu beenden

### 6. SubFlow - Sub-Flow

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

Der Sub-Flow InitializeSubsystems umfasst:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

Der Sub-Flow LoadResources umfasst:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - Komplexes gemischtes Beispiel

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Kombiniert mehrere Control-Flow-Typen.

## Ereignis-Callbacks

| Ereignis | Beschreibung |
|------|------|
| `OnFlowComplete` | Wird ausgelöst, wenn der Flow abgeschlossen ist |
| `OnStepComplete` | Wird ausgelöst, wenn ein Schritt abgeschlossen ist |
| `OnFlowCancelled` | Wird ausgelöst, wenn der Flow abgebrochen wird |

## Blueprint-aufrufbare Funktionen

| Funktion | Beschreibung |
|------|------|
| `BP_CreateExampleFlow` | Beispiel-Control-Flow erstellen |
| `RunSimpleSequenceExample` | Einfaches Sequenzbeispiel ausführen |
| `RunAsyncWaitExample` | Asynchrones Wartebeispiel ausführen |
| `RunBranchExample` | Verzweigungsbeispiel ausführen |
| `RunConcurrentExample` | Gleichzeitiges Beispiel ausführen |
| `RunLoopExample` | Schleifenbeispiel ausführen |
| `RunSubFlowExample` | Sub-Flow-Beispiel ausführen |
| `RunComplexExample` | Komplexes gemischtes Beispiel ausführen |

## Blueprint-implementierbare Ereignisse

| Ereignis | Parameter | Beschreibung |
|------|------|------|
| `OnStepExecuted` | StepName | Wenn ein Schritt ausgeführt wird |
| `OnAsyncStepStarted` | StepName | Wenn ein asynchroner Schritt beginnt |
| `OnFlowCompleted` | FlowName | Wenn der Flow abgeschlossen ist |
| `OnFlowCancelled` | FlowName | Wenn der Flow abgebrochen wird |

## Verwendung

1. Platzieren Sie `AControlFlowsBlueprintExampleActor` im Level
2. Setzen Sie `bAutoRunExampleOnBeginPlay = true`
3. Wählen Sie `AutoRunExampleType`
4. Starten Sie das Spiel und prüfen Sie die Log-Ausgabe

Oder rufen Sie die `RunXxxExample()`-Funktionen manuell in Blueprint oder C++ auf.
