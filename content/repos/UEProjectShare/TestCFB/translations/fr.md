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

> Actuellement, seule la version Win64 a été compilée et téléversée. Pour prendre en charge d'autres plateformes, il suffit de modifier `PlatformAllowList` et `SupportedTargetPlatforms` dans `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`.

> En cas de problème lors de l'utilisation, vous pouvez me contacter directement sur `Github` ou laisser un message sur `https://www.bonan.online/ControlFlowsBlueprintSupport`.
---

# Documentation de test de ControlFlowsBlueprintExampleActor

## Aperçu

`AControlFlowsBlueprintExampleActor` est un Actor de test d'exemple pour le plugin ControlFlowsBlueprint, illustrant les différentes fonctionnalités et utilisations du système de flux de contrôle.

## Types d'exemples

Sélectionnez l'exemple à exécuter via l'énumération `AutoRunExampleType` :

| Type | Description |
|------|------|
| `SimpleSequence` | Exécution séquentielle simple |
| `AsyncWait` | Opération d'attente asynchrone |
| `Branch` | Sélection de branche |
| `Concurrent` | Exécution concurrente |
| `Loop` | Exécution en boucle |
| `SubFlow` | Sous-flux imbriqué |
| `Complex` | Exemple mixte complexe |

## Propriétés de configuration

| Propriété | Type | Valeur par défaut | Description |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | Exécuter automatiquement l'exemple Blueprint lors de BeginPlay |
| `bAutoRunExampleOnBeginPlay` | bool | false | Exécuter automatiquement l'exemple C++ lors de BeginPlay |
| `AutoRunExampleType` | EExampleType | SimpleSequence | Type d'exemple exécuté automatiquement |
| `ExampleDelayTime` | float | 2.0 | Durée du délai pour les opérations asynchrones (secondes) |
| `ExampleLoopCount` | int32 | 3 | Nombre d'itérations pour l'exemple de boucle |

## Détails des exemples

### 1. SimpleSequence - Exécution séquentielle simple

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Exécute Step1 → Step2 → Step3 dans l'ordre.

### 2. AsyncWait - Attente asynchrone

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

Flux d'exécution :
1. Exécuter l'étape Prepare
2. Lancer l'opération asynchrone et attendre `ExampleDelayTime` secondes
3. Appeler `NodeRef->ContinueFlow()` pour continuer
4. Exécuter l'étape Cleanup

### 3. Branch - Sélection de branche

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

Ajouter dynamiquement des branches dans `ExampleBranchSelector` :
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

Sélectionne aléatoirement une branche à exécuter.

### 4. Concurrent - Exécution concurrente

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

Ajouter des tâches concurrentes dans `SetupConcurrentExample` :
- Task A
- Task B
- Task C

Toutes les tâches s'exécutent en parallèle, et l'exécution reprend une fois qu'elles sont toutes terminées.

### 5. Loop - Exécution en boucle

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

Dans `ExampleLoopCondition` :
- Vérifie `CurrentLoopIteration >= ExampleLoopCount` pour décider s'il faut continuer
- Chaque itération exécute l'étape "Loop Work" et un délai de 0,5 seconde
- Renvoie `RunLoop` pour poursuivre la boucle et `LoopFinished` pour la terminer

### 6. SubFlow - Sous-flux

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

Le sous-flux InitializeSubsystems comprend :
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

Le sous-flux LoadResources comprend :
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - Exemple mixte complexe

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

Combine plusieurs types de flux de contrôle.

## Rappels d'événements

| Événement | Description |
|------|------|
| `OnFlowComplete` | Déclenché lorsque le flux est terminé |
| `OnStepComplete` | Déclenché lorsqu'une étape est terminée |
| `OnFlowCancelled` | Déclenché lorsque le flux est annulé |

## Fonctions appelables depuis Blueprint

| Fonction | Description |
|------|------|
| `BP_CreateExampleFlow` | Créer un flux de contrôle d'exemple |
| `RunSimpleSequenceExample` | Exécuter l'exemple de séquence simple |
| `RunAsyncWaitExample` | Exécuter l'exemple d'attente asynchrone |
| `RunBranchExample` | Exécuter l'exemple de branche |
| `RunConcurrentExample` | Exécuter l'exemple concurrent |
| `RunLoopExample` | Exécuter l'exemple de boucle |
| `RunSubFlowExample` | Exécuter l'exemple de sous-flux |
| `RunComplexExample` | Exécuter l'exemple mixte complexe |

## Événements implémentables dans Blueprint

| Événement | Paramètre | Description |
|------|------|------|
| `OnStepExecuted` | StepName | Lorsqu'une étape est exécutée |
| `OnAsyncStepStarted` | StepName | Lorsqu'une étape asynchrone démarre |
| `OnFlowCompleted` | FlowName | Lorsque le flux est terminé |
| `OnFlowCancelled` | FlowName | Lorsque le flux est annulé |

## Utilisation

1. Placez `AControlFlowsBlueprintExampleActor` dans le niveau
2. Définissez `bAutoRunExampleOnBeginPlay = true`
3. Sélectionnez `AutoRunExampleType`
4. Lancez le jeu et consultez la sortie du journal

Ou appelez manuellement les fonctions `RunXxxExample()` en Blueprint ou en C++.
