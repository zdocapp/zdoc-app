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

> 現在は Win64 版のみコンパイルおよびアップロードされています。他のプラットフォームに対応するには、`Plugins/ControlFlowsBlueprint/ControlFlowsBlueprint.uplugin` の `PlatformAllowList` と `SupportedTargetPlatforms` を変更するだけで対応できます。

> 使用中に問題が発生した場合は、`Github` で直接ご連絡いただくか、`https://www.bonan.online/ControlFlowsBlueprintSupport` にメッセージをお残しください。
---

# ControlFlowsBlueprintExampleActor テストドキュメント

## 概要

`AControlFlowsBlueprintExampleActor` は ControlFlowsBlueprint プラグインのサンプルテスト用 Actor であり、コントロールフローシステムの各種機能と使用方法を示しています。

## サンプルの種類

`AutoRunExampleType` 列挙型で実行するサンプルを選択します：

| 種類 | 説明 |
|------|------|
| `SimpleSequence` | シンプルな順次実行 |
| `AsyncWait` | 非同期待機操作 |
| `Branch` | 分岐選択 |
| `Concurrent` | 並列実行 |
| `Loop` | ループ実行 |
| `SubFlow` | サブフローのネスト |
| `Complex` | 複雑な混合サンプル |

## 設定プロパティ

| プロパティ | 型 | デフォルト値 | 説明 |
|------|------|--------|------|
| `bAutoRunBPExampleOnBeginPlay` | bool | false | BeginPlay 時に Blueprint サンプルを自動実行 |
| `bAutoRunExampleOnBeginPlay` | bool | false | BeginPlay 時に C++ サンプルを自動実行 |
| `AutoRunExampleType` | EExampleType | SimpleSequence | 自動実行するサンプルの種類 |
| `ExampleDelayTime` | float | 2.0 | 非同期操作の遅延時間（秒） |
| `ExampleLoopCount` | int32 | 3 | ループサンプルの反復回数 |

## サンプル詳細

### 1. SimpleSequence - シンプルな順次実行

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Step 1"), Step1)
    ->QueueStep(TEXT("Step 2"), Step2)
    ->QueueStep(TEXT("Step 3"), Step3);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SimpleSequence.png)

Step1 → Step2 → Step3 の順に実行します。

### 2. AsyncWait - 非同期待機

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueWait(TEXT("Async Operation"), AsyncWait)
    ->QueueStep(TEXT("Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/AsyncWait.png)

実行フロー：
1. Prepare ステップを実行
2. 非同期操作を開始し、`ExampleDelayTime` 秒待機
3. `NodeRef->ContinueFlow()` を呼び出して続行
4. Cleanup ステップを実行

### 3. Branch - 分岐選択

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize"), Init)
    ->QueueBranch(TEXT("Decision Point"), Decide)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Branch.png)

`ExampleBranchSelector` で分岐を動的に追加：
- Branch 0: "Branch A"
- Branch 1: "Branch B"  
- Branch 2: "Branch C"

ランダムに 1 つの分岐を選択して実行します。

### 4. Concurrent - 並列実行

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Setup"), Setup)
    ->QueueConcurrent(TEXT("Parallel Tasks"), Parallel)
    ->QueueStep(TEXT("Merge Results"), Merge);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Concurrent.png)

`SetupConcurrentExample` で並列タスクを追加：
- Task A
- Task B
- Task C

すべてのタスクが並列に実行され、すべて完了した後に続行します。

### 5. Loop - ループ実行

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Loop Setup"), Setup)
    ->QueueLoop(TEXT("Repeat Process"), LoopCond)
    ->QueueStep(TEXT("Loop Cleanup"), Cleanup);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Loop.png)

`ExampleLoopCondition` 内：
- `CurrentLoopIteration >= ExampleLoopCount` をチェックして続行するかを判定
- 各反復で "Loop Work" ステップと 0.5 秒の遅延を実行
- `RunLoop` を返してループを継続し、`LoopFinished` でループを終了

### 6. SubFlow - サブフロー

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Prepare"), Prepare)
    ->QueueSubFlow(TEXT("InitializeSubsystems"), InitSubsystems)
    ->QueueSubFlow(TEXT("LoadResources"), LoadResources)
    ->QueueStep(TEXT("Finalize"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/SubFlow.png)

サブフロー InitializeSubsystems の内容：
- InitAudio → InitNetwork → InitUI → SubsystemWarmup (0.5s delay)

サブフロー LoadResources の内容：
- LoadTextures → LoadMeshes → LoadSounds

### 7. Complex - 複雑な混合

```cpp
CurrentControlFlow
    ->QueueStep(TEXT("Initialize System"), Init)
    ->QueueDelay(TEXT("Startup Delay"), 1.0f)
    ->QueueBranch(TEXT("System Check"), Decide)
    ->QueueConcurrent(TEXT("Parallel Loading"), Parallel)
    ->QueueStep(TEXT("Finalize System"), Finalize);
```

![](https://unrealenginelibrary-1252512735.cos.ap-guangzhou.myqcloud.com/image/Complex.png)

複数のコントロールフロータイプを組み合わせて使用します。

## イベントコールバック

| イベント | 説明 |
|------|------|
| `OnFlowComplete` | フロー完了時にトリガー |
| `OnStepComplete` | ステップ完了時にトリガー |
| `OnFlowCancelled` | フローキャンセル時にトリガー |

## Blueprint 呼び出し可能関数

| 関数 | 説明 |
|------|------|
| `BP_CreateExampleFlow` | サンプルコントロールフローを作成 |
| `RunSimpleSequenceExample` | シンプル順次サンプルを実行 |
| `RunAsyncWaitExample` | 非同期待機サンプルを実行 |
| `RunBranchExample` | 分岐サンプルを実行 |
| `RunConcurrentExample` | 並列サンプルを実行 |
| `RunLoopExample` | ループサンプルを実行 |
| `RunSubFlowExample` | サブフローサンプルを実行 |
| `RunComplexExample` | 複雑な混合サンプルを実行 |

## Blueprint 実装可能イベント

| イベント | パラメータ | 説明 |
|------|------|------|
| `OnStepExecuted` | StepName | ステップ実行時 |
| `OnAsyncStepStarted` | StepName | 非同期ステップ開始時 |
| `OnFlowCompleted` | FlowName | フロー完了時 |
| `OnFlowCancelled` | FlowName | フローキャンセル時 |

## 使用方法

1. `AControlFlowsBlueprintExampleActor` をレベルに配置
2. `bAutoRunExampleOnBeginPlay = true` を設定
3. `AutoRunExampleType` を選択
4. ゲームを実行してログ出力を確認

または、Blueprint や C++ から手動で `RunXxxExample()` 関数を呼び出します。
