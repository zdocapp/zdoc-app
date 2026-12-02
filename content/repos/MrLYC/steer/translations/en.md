# Steer - Helm Test Guardrails

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer is an automated lifecycle management tool for Helm test-based workflows. Powered by a set of Kyverno `ClusterPolicies`, it provides robust guardrails for ephemeral test environments, prevents excessive resource consumption, and automatically records test history.

This project is no longer an early Operator implementation, but rather a lightweight Helm Chart built entirely on Kyverno policies.

## Core Features

- **Automatic Namespace Cleanup**: Sets a configurable Time-to-Live (TTL) on namespaces matching specific labels and automatically deletes them upon expiration to prevent resource leaks.
- **Cleanup on Test Completion**: Automatically triggers cleanup of the corresponding namespace when hook resources created by `helm test` (such as Pods or Jobs) are deleted, enabling immediate reclamation.
- **Test History Recording**: Automatically captures and records the status of key resources (such as Pods, Deployments, Jobs, etc.) in a namespace before it is cleaned up, saving them as a ConfigMap in a designated history namespace.
- **Automatic History Archiving**: Also sets a TTL on generated history ConfigMaps so historical data is automatically pruned.
- **Highly Configurable**: All features can be toggled and configured via Helm's `values.yaml`, including namespace selectors, TTL durations, history scope, and more.
- **Native Kyverno Integration**: As a Helm Chart, it can optionally deploy Kyverno as a sub-chart or rely on an existing Kyverno instance in the cluster.
- **Optional Auto-Management (Disabled by Default)**: Can automatically identify and manage namespaces based on namespace name patterns (glob: `*`/`?`) and/or a creator username allowlist (`request.userInfo.username`) (matches if any rule is satisfied).

## How It Works

At its core, Steer consists of a series of coordinated Kyverno `ClusterPolicy` resources that together implement a complete automation pipeline:

1.  **Identify Target Namespaces**: By default, users bring a namespace under Steer's management by adding a specific label to it (default: `steer.io/managed: "true"`).
    
    Optionally, you can enable `autoManageNamespaces` so Steer automatically labels namespaces on `Namespace CREATE` based on namespace name patterns and/or a creator username allowlist (managed if any rule matches).

2.  **Set Initial TTL**: A `Mutate` policy catches newly created managed namespaces and automatically adds a `cleanup.kyverno.io/ttl` label with a user-configured value (default: `2h`). This sets the ultimate lifespan of the namespace.

3.  **Monitor Test Hooks**: Another `Mutate` policy continuously monitors Pods/Jobs with the `helm.sh/hook: test` annotation in managed namespaces. When these hook resources are deleted and no other test hook resources remain in the namespace (typically indicating that `helm test` has completed), the policy updates the namespace's `cleanup.kyverno.io/ttl` label to a shorter value (default: `10m`, configurable), triggering cleanup earlier.

4.  **Capture and Record History**: A `Generate` policy triggers whenever a namespace's `cleanup.kyverno.io/ttl` label is set or updated. It leverages Kyverno's `apiCall` context variable feature to query all preset workload resource types in the namespace in real time and serializes their states (name, status, etc.) into a JSON string.

5.  **Create History Record**: The `Generate` policy then creates a ConfigMap in the designated history namespace (defaulting to Steer's release namespace) with the same name as the namespace being cleaned up. The JSON string of resource states is stored in the `data` field of this ConfigMap. Meanwhile, the newly created ConfigMap is itself labeled with `cleanup.kyverno.io/ttl` (default: `24h`) for automatic deletion later.

6.  **Automatic Cleanup**: Finally, Kyverno's built-in `cleanup-controller` safely deletes both the namespace and the history ConfigMap once their respective `cleanup.kyverno.io/ttl` timers expire.

This design cleverly leverages Kyverno's declarative policies and automation capabilities, forming a self-contained guardrail system inside the cluster without requiring an external controller or Operator.

## Quick Start

### Prerequisites

- A running Kubernetes cluster.
- `kubectl` and `helm` installed and configured.
- Kyverno installed in the cluster with the cleanup controller enabled (used to delete namespaces/history ConfigMaps based on `cleanup.kyverno.io/ttl`).
  If your cluster does not have Kyverno yet, you can enable the Kyverno dependency in `values.yaml` when deploying Steer (see example below).

### Installation

1.  **Add the Helm Repository (if published)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Install the Steer Chart**

    Clone this repository locally and install using Helm.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Install and Enable Kyverno (if not present in the cluster)**

    If Kyverno is not yet installed in your cluster, you can use `examples/values-with-kyverno.yaml` to deploy both Steer and Kyverno together.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### Usage Example

1.  **Create a namespace for testing and apply the Steer management label.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **Run a Chart with `helm test` hooks in that namespace.**

    Helm will create one or more Pods annotated with `helm.sh/hook: test` in this namespace.

3.  **Observe the Behavior**

    - **Namespace TTL**: Inspect the `my-helm-test` namespace and you will see that `cleanup.kyverno.io/ttl: 2h` was automatically added.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **Test Completion**: Once `helm test` finishes and the test hook resources are deleted, inspect the namespace again; the `cleanup.kyverno.io/ttl` label will be updated to a shorter value (default: `10m`, configurable).

    - **History Record**: After the namespace is deleted, check the namespace where Steer is installed (or the history namespace specified in `values.yaml`), and you will find a ConfigMap named `my-helm-test`.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      The `data` field of this ConfigMap contains a snapshot of the resources in `my-helm-test` before it was deleted.

## Configuration

All configuration options are located in `charts/steer/values.yaml` with detailed comments. Key options include:

| Parameter | Description | Default |
|---|---|---|
| `namespaceSelector.key` | Label key used to identify managed namespaces. | `steer.io/managed` |
| `namespaceSelector.value` | Label value used to identify managed namespaces. | `true` |
| `namespaceTTL` | Default Time-to-Live for managed namespaces. | `2h` |
| `cleanupOnTestComplete.enabled` | Whether to clean up the namespace immediately after Helm test hook resources are deleted. | `true` |
| `cleanupOnTestComplete.ttl` | Shorter TTL used to accelerate cleanup after test hook resources are deleted. | `10m` |
| `history.enabled` | Whether to enable test history recording. | `true` |
| `history.namespace` | Namespace where history ConfigMaps are stored. | `{{ .Release.Namespace }}` |
| `history.ttl` | Time-to-Live for history ConfigMaps. | `24h` |
| `history.resources` | An array of objects defining which resource types and API paths to record. | Preset Kubernetes workloads |
| `kyverno.enabled` | Whether to deploy Kyverno as a sub-chart. | `false` |
| `autoManageNamespaces.byName.enabled` | Whether to auto-manage namespaces by name pattern (glob: `*`/`?`). | `false` |
| `autoManageNamespaces.byName.patterns` | List of namespace name patterns (e.g., `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | Whether to auto-manage namespaces by creator username allowlist. | `false` |
| `autoManageNamespaces.byCreator.usernames` | Creator username allowlist (exact match on `request.userInfo.username`). | `[]` |
| `autoManageNamespaces.exclude` | List of namespace names to never auto-manage (exact match). | Built-in common system namespaces |

## Contributing

Contributions via Pull Requests or Issues are welcome. For local development and testing, you can use `helm template` or `helm install --dry-run` to render and validate template output.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
