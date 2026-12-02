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

> 현재는 Win64 버전만 컴파일하여 업로드했습니다. 다른 플랫폼을 지원하려면 `Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin`의 `PlatformAllowList`와 `SupportedTargetPlatforms`만 수정하면 됩니다.

> 사용 중 문제가 발생하면 `Github`에서 직접 연락하거나 `https://www.bonan.online/ControlFlowsBlueprintSupport`에 메시지를 남겨주세요.
---

# ControlFlowsBlueprintExampleActor 테스트 문서

## 개요

`AControlFlowsBlueprintExampleActor`는 ControlFlowsBlueprint 플러그인의 예제 테스트 Actor로, 제어 흐름 시스템의 다양한 기능과 사용 방식을 보여줍니다.

## 예제 유형

`AutoRunExampleType` 열거형을 통해 실행할 예제를 선택합니다:

| 유형 | 설명 |
|------|------|
| `SimpleSequence` | 단순 순차 실행 |
| `AsyncWait` | 비동기 대기 작업 |
| `Branch` | 분기 선택 |
| `Concurrent` | 동시 실행 |
| `Loop` | 반복 실행 |
| `SubFlow` | 하위 흐름 중첩 |
| `Complex` | 복합 혼합 예제 |

## 구성 속성

| 속성 | 유형 | 기본값 | 설명 |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | BeginPlay 시 블루프린트 예제 자동 실행 |
| `bAutoRunExampleOnBeginPlay` | bool | false | BeginPlay 시 C++ 예제 자동 실행 |
| `AutoRunExampleType` | EExampleType | SimpleSequence | 자동 실행할 예제 유형 |
| `ExampleDelayTime` | float | 2.0 | 비동기 작업 지연 시간(초) |
| `ExampleLoopCount` | int32 | 3 | 반복 예제의 반복 횟수 |

## 예제 상세

### 1. SimpleSequence - 단순 순차 실행

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Step1 → Step2 → Step3 순서로 실행합니다.

### 2. AsyncWait - 비동기 대기

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

실행 흐름:
1. Prepare 단계 실행
2. 비동기 작업 시작 후 `ExampleDelayTime`초 대기
3. `NodeRef->ContinueFlow()` 호출하여 계속 진행
4. Cleanup 단계 실행

### 3. Branch - 분기 선택

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

`ExampleBranchSelector`에서 동적으로 분기 추가:
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

무작위로 하나의 분기를 선택해 실행합니다.

### 4. Concurrent - 동시 실행

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

`SetupConcurrentExample`에서 동시 작업 추가:
- Task A
- Task B
- Task C

모든 작업이 병렬로 실행되며, 모두 완료된 후 계속 진행합니다.

### 5. Loop - 반복 실행

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

`ExampleLoopCondition`에서:
- `CurrentLoopIteration >= ExampleLoopCount`를 확인하여 계속할지 결정
- 매 반복마다 "Loop Work" 단계와 0.5초 지연을 실행
- `RunLoop`을 반환하면 반복을 계속하고, `LoopFinished`를 반환하면 반복을 종료

### 6. SubFlow - 하위 흐름

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

하위 흐름 InitializeSubsystems 포함 항목:
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

하위 흐름 LoadResources 포함 항목:
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - 복합 혼합

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

여러 제어 흐름 유형을 조합하여 사용합니다.

## 이벤트 콜백

| 이벤트 | 설명 |
|------|------|
| `OnFlowComplete` | 흐름이 완료될 때 트리거됨 |
| `OnStepComplete` | 단계가 완료될 때 트리거됨 |
| `OnFlowCancelled` | 흐름이 취소될 때 트리거됨 |

## 블루프린트 호출 가능 함수

| 함수 | 설명 |
|------|------|
| `BP_CreateExampleFlow` | 예제 제어 흐름 생성 |
| `RunSimpleSequenceExample` | 단순 순차 예제 실행 |
| `RunAsyncWaitExample` | 비동기 대기 예제 실행 |
| `RunBranchExample` | 분기 예제 실행 |
| `RunConcurrentExample` | 동시 실행 예제 실행 |
| `RunLoopExample` | 반복 예제 실행 |
| `RunSubFlowExample` | 하위 흐름 예제 실행 |
| `RunComplexExample` | 복합 혼합 예제 실행 |

## 블루프린트 구현 가능 이벤트

| 이벤트 | 매개변수 | 설명 |
|------|------|------|
| `OnStepExecuted` | StepName | 단계가 실행될 때 |
| `OnAsyncStepStarted` | StepName | 비동기 단계가 시작될 때 |
| `OnFlowCompleted` | FlowName | 흐름이 완료될 때 |
| `OnFlowCancelled` | FlowName | 흐름이 취소될 때 |

## 사용 방법

1. 레벨에 `AControlFlowsBlueprintExampleActor` 배치
2. `bAutoRunExampleOnBeginPlay = true` 설정
3. `AutoRunExampleType` 선택
4. 게임을 실행하고 로그 출력 확인

또는 블루프린트/C++에서 `RunXxxExample()` 함수를 수동으로 호출할 수 있습니다.
