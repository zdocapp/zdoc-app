# Steer - Helm テスト向けガードレール

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer は、Helm テストに基づくワークフローに対して自動化されたライフサイクル管理を提供するツールです。Kyverno の一連の `ClusterPolicy` によって実現されており、一時的なテスト環境に対して強力な「ガードレール」を提供し、リソースの過剰な占有を防ぎつつテスト履歴を自動的に記録します。

このプロジェクトは初期の Operator 実装ではなく、完全に Kyverno ポリシーをベースとした軽量な Helm Chart です。

## 主な機能

- **Namespace の自動クリーンアップ**：特定のラベルに一致する Namespace に設定可能な「有効期限（TTL）」を付与し、期限切れ後に自動削除してリソースリークを防ぎます。
- **テスト完了時の即時クリーンアップ**：`helm test` によって作成されたフックリソース（Pod や Job など）が削除されると、対応する Namespace のクリーンアップを自動的にトリガーし、即座にリソースを回収します。
- **テスト履歴の記録**：Namespace がクリーンアップされる前に、その中の主要リソース（Pods、Deployments、Jobs など）の状態を自動的に取得・記録し、指定された履歴用 Namespace に ConfigMap として保存します。
- **履歴の自動アーカイブ**：生成された履歴用 ConfigMap にも TTL を設定し、履歴データの自動整理・削除を行います。
- **高い設定柔軟性**：Namespace セレクター、TTL 時間、履歴記録の範囲など、すべての機能を Helm の `values.yaml` から有効化・無効化・設定できます。
- **Kyverno とのネイティブ統合**：Helm Chart として Kyverno をサブチャートとして同時にデプロイするか、クラスター内に既存の Kyverno インスタンスを利用するかを選択できます。
- **任意の自動管理（デフォルト無効）**：Namespace 名のルール（glob：`*`/`?`）および／または作成者ユーザー名の許可リスト（`request.userInfo.username`）に基づいて自動的に対象として識別・管理できます（いずれかのルールに一致すれば対象となります）。

## 動作の仕組み

Steer の中核は、連携して動作する一連の Kyverno `ClusterPolicy` リソースであり、これらが一体となって完全な自動化フローを実現します：

1.  **対象 Namespace の識別**：デフォルトでは、ユーザーは Namespace に特定のラベル（デフォルトは `steer.io/managed: "true"`）を付与することで、その Namespace を Steer の管理対象に加えます。
    
    オプションで `autoManageNamespaces` を有効にすると、`Namespace CREATE` 時に Namespace 名ルールおよび／または作成者ユーザー名の許可リストに基づいて Steer が自動的にラベルを付与します（いずれかのルールに一致すると管理対象になります）。

2.  **初期 TTL の設定**：`Mutate` ポリシーが新しく作成された管理対象 Namespace を捕捉し、自動的に `cleanup.kyverno.io/ttl` ラベルを付与します（値はユーザー設定可能、デフォルトは `2h`）。これにより Namespace の最終的な「生存期限」が設定されます。

3.  **テストフックの監視**：別の `Mutate` ポリシーが、管理対象 Namespace 内の `helm.sh/hook: test` アノテーションを持つ Pod/Job を継続的に監視します。これらのフックリソースが削除され、かつその Namespace 内に他のテストフックリソースが存在しなくなると（通常 `helm test` がすべて完了したことを意味します）、このポリシーは該当 Namespace の `cleanup.kyverno.io/ttl` ラベルをより短い値（デフォルト `10m`、設定可能）に更新し、クリーンアップを「前倒し」でトリガーします。

4.  **履歴の捕捉と記録**：`Generate` ポリシーは、Namespace の `cleanup.kyverno.io/ttl` ラベルが設定または更新されたときにトリガーされます。Kyverno の `apiCall` コンテキスト変数機能を用いて、その Namespace 内の事前定義されたすべてのワークロードリソース種別をリアルタイムに照会し、それらの状態（名前、ステータスなど）を JSON 文字列にまとめます。

5.  **履歴ファイルの生成**：続いて `Generate` ポリシーは、指定された履歴用 Namespace（デフォルトは Steer のリリース Namespace）に、クリーンアップ対象 Namespace と同じ名前の ConfigMap を作成します。リソース状態の JSON 文字列はこの ConfigMap の `data` フィールドに格納されます。同時に、この新しく作成された ConfigMap 自体にも `cleanup.kyverno.io/ttl` ラベル（デフォルト `24h`）が付与され、後で自動削除されるようになります。

6.  **自動クリーンアップ**：最後に、Kyverno 組み込みの `cleanup-controller` が `cleanup.kyverno.io/ttl` ラベルに従って、指定時間の経過後に Namespace と履歴用 ConfigMap を安全に削除します。

この設計は Kyverno の宣言的ポリシーと自動化機能を巧みに活用しており、外部コントローラーや Operator を必要とせず、クラスター内部だけで完結して動作するガードレールシステムを構成しています。

## クイックスタート

### 前提条件

- 稼働中の Kubernetes クラスター
- `kubectl` および `helm` がインストール・設定済みであること
- クラスターに Kyverno がインストールされており、cleanup controller が有効であること（`cleanup.kyverno.io/ttl` に基づいて Namespace や履歴 ConfigMap を削除するため）。
  クラスターにまだ Kyverno がない場合は、Steer のデプロイ時に `values.yaml` で Kyverno 依存関係を有効にできます（下記の例を参照）。

### インストール

1.  **Helm リポジトリを追加（公開される場合）**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Steer Chart をインストール**

    このリポジトリをローカルにクローンし、Helm を使ってインストールします。

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Kyverno を同時にインストールして有効化（クラスターに未導入の場合）**

    クラスターにまだ Kyverno がインストールされていない場合は、`examples/values-with-kyverno.yaml` を使用して Steer と Kyverno を同時にデプロイできます。

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### 使用例

1.  **テスト用の Namespace を作成し、Steer 管理ラベルを付与します。**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **その Namespace で `helm test` フック付きの Chart を実行します。**

    Helm はこの Namespace 内に `helm.sh/hook: test` アノテーション付きの Pod を 1 つ以上作成します。

3.  **動作を確認する**

    - **Namespace TTL**：`my-helm-test` Namespace を確認すると、`cleanup.kyverno.io/ttl: 2h` ラベルが自動的に追加されていることがわかります。
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **テスト完了**：`helm test` がすべて終了しテストフックリソースが削除された後、再度その Namespace を確認すると、`cleanup.kyverno.io/ttl` ラベルがより短い値（デフォルト `10m`、設定可能）に更新されています。

    - **履歴記録**：Namespace が削除された後、Steer がインストールされている Namespace（または `values.yaml` で指定した履歴用 Namespace）を確認すると、`my-helm-test` という名前の ConfigMap が作成されています。
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      この ConfigMap の `data` フィールドには、`my-helm-test` Namespace が削除される直前のリソーススナップショットが含まれています。

## 設定

すべての設定項目は `charts/steer/values.yaml` ファイル内に詳細なコメント付きで記載されています。主な設定は以下のとおりです：

| パラメーター | 説明 | デフォルト値 |
|---|---|---|
| `namespaceSelector.key` | 管理対象 Namespace を識別するためのラベルキー。 | `steer.io/managed` |
| `namespaceSelector.value` | 管理対象 Namespace を識別するためのラベル値。 | `true` |
| `namespaceTTL` | 管理対象 Namespace のデフォルト有効期限（TTL）。 | `2h` |
| `cleanupOnTestComplete.enabled` | Helm テストフックリソースの削除後に Namespace を即座にクリーンアップするかどうか。 | `true` |
| `cleanupOnTestComplete.ttl` | テストフックリソース削除後にクリーンアップを早めるための TTL。 | `10m` |
| `history.enabled` | テスト履歴の記録を有効にするかどうか。 | `true` |
| `history.namespace` | 履歴用 ConfigMap を保存する Namespace。 | `{{ .Release.Namespace }}` |
| `history.ttl` | 履歴用 ConfigMap の有効期限（TTL）。 | `24h` |
| `history.resources` | 記録するリソース種別と API パスを定義するオブジェクト配列。 | 事前定義された Kubernetes ワークロード |
| `kyverno.enabled` | Kyverno をサブチャートとして同時にデプロイするかどうか。 | `false` |
| `autoManageNamespaces.byName.enabled` | Namespace 名ルール（glob：`*`/`?`）による自動管理を有効にするかどうか。 | `false` |
| `autoManageNamespaces.byName.patterns` | Namespace 名パターンのリスト（例：`steer-ci-*`）。 | `[]` |
| `autoManageNamespaces.byCreator.enabled` | 作成者ユーザー名の許可リストによる自動管理を有効にするかどうか。 | `false` |
| `autoManageNamespaces.byCreator.usernames` | 作成者ユーザー名の許可リスト（`request.userInfo.username` と完全一致）。 | `[]` |
| `autoManageNamespaces.exclude` | 自動管理の対象外とする Namespace 名のリスト（完全一致）。 | 組み込みの一般的なシステム Namespace |

## コントリビューション

Pull Request や Issue による貢献を歓迎します。ローカルでの開発・テスト時には、`helm template` や `helm install --dry-run` コマンドを使ってテンプレートの出力をレンダリング・検証できます。

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
