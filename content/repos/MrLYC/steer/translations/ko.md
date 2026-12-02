# Steer - Helm 테스트 가드레일(Guardrails)

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer는 Helm 테스트 기반 워크플로에 자동화된 수명 주기 관리를 제공하는 도구입니다. 일련의 Kyverno `ClusterPolicy`를 통해 임시 테스트 환경에 강력한 '가드레일'을 제공하여 리소스가 과도하게 점유되는 것을 방지하고 테스트 이력을 자동으로 기록합니다.

이 프로젝트는 초기 Operator 구현 방식에서 벗어나, 전적으로 Kyverno 정책을 기반으로 하는 경량 Helm Chart로 전환되었습니다.

## 핵심 기능

- **네임스페이스 자동 정리**: 특정 레이블과 일치하는 네임스페이스에 설정 가능한 '생존 시간(TTL)'을 지정하고, 만료 시 자동으로 삭제하여 리소스 누수를 방지합니다.
- **테스트 완료 즉시 정리**: `helm test`로 생성된 훅 리소스(예: Pod 또는 Job)가 삭제되면 해당 네임스페이스의 정리를 자동으로 트리거하여 리소스를 즉시 회수합니다.
- **테스트 이력 기록**: 네임스페이스가 정리되기 전에 내부의 주요 리소스(Pods, Deployments, Jobs 등) 상태를 자동으로 캡처하여 기록하고, 지정된 이력 네임스페이스에 ConfigMap으로 저장합니다.
- **이력 자동 아카이브**: 생성된 이력 ConfigMap에도 TTL을 설정하여 과거 데이터를 자동으로 정리합니다.
- **높은 구성 가능성**: 네임스페이스 셀렉터, TTL 기간, 이력 기록 범위 등 모든 기능을 Helm의 `values.yaml` 파일을 통해 켜고 끄거나 세부적으로 설정할 수 있습니다.
- **Kyverno 네이티브 통합**: Helm Chart로서 선택적으로 Kyverno를 서브 차트로 함께 배포하거나, 클러스터에 이미 설치된 Kyverno 인스턴스를 활용할 수 있습니다.
- **선택적 자동 관리 편입(기본 비활성화)**: 네임스페이스 이름 규칙(glob: `*`/`?`) 및/또는 생성자 사용자 이름 화이트리스트(`request.userInfo.username`)에 따라 자동으로 식별하여 관리 대상으로 편입할 수 있습니다(어느 한 규칙만 충족해도 일치).

## 동작 원리

Steer의 핵심은 서로 협력하여 완전한 자동화 파이프라인을 구현하는 일련의 Kyverno `ClusterPolicy` 리소스입니다:

1.  **대상 네임스페이스 식별**: 기본적으로 사용자는 네임스페이스에 특정 레이블(기본값: `steer.io/managed: "true"`)을 추가하여 Steer의 관리 범위에 포함시킵니다.
    
    선택적으로 `autoManageNamespaces`를 활성화하면 `Namespace CREATE` 시 네임스페이스 이름 규칙 및/또는 생성자 사용자 이름 화이트리스트에 따라 Steer가 자동으로 레이블을 부여합니다(규칙 중 하나라도 일치하면 관리 대상으로 편입).

2.  **초기 TTL 설정**: `Mutate` 정책이 새로 생성된 관리 대상 네임스페이스를 감지하고, 사용자 설정값(기본값: `2h`)을 가진 `cleanup.kyverno.io/ttl` 레이블을 자동으로 추가합니다. 이를 통해 네임스페이스의 최종 '수명'이 설정됩니다.

3.  **테스트 훅 모니터링**: 또 다른 `Mutate` 정책이 관리 대상 네임스페이스에서 `helm.sh/hook: test` 어노테이션이 붙은 Pod/Job을 지속적으로 모니터링합니다. 이 훅 리소스들이 삭제되고 네임스페이스 내에 다른 테스트 훅 리소스가 남아 있지 않으면(일반적으로 `helm test`가 모두 완료되었음을 의미), 해당 네임스페이스의 `cleanup.kyverno.io/ttl` 레이블을 더 짧은 값(기본값 `10m`, 설정 가능)으로 업데이트하여 정리 프로세스를 '조기' 트리거합니다.

4.  **이력 캡처 및 기록**: 네임스페이스의 `cleanup.kyverno.io/ttl` 레이블이 설정되거나 업데이트될 때 `Generate` 정책이 트리거됩니다. 이 정책은 Kyverno의 `apiCall` 컨텍스트 변수 기능을 사용하여 해당 네임스페이스 내 사전 정의된 모든 워크로드 리소스 유형을 실시간으로 조회하고, 리소스 상태(이름, 상태 등)를 JSON 문자열로 정리합니다.

5.  **이력 파일 생성**: 이어서 `Generate` 정책은 지정된 이력 네임스페이스(기본값: Steer 릴리스 네임스페이스)에 정리 대상 네임스페이스와 동일한 이름의 ConfigMap을 생성합니다. 리소스 상태 JSON 문자열은 이 ConfigMap의 `data` 필드에 저장됩니다. 동시에 새로 생성된 ConfigMap 자체에도 `cleanup.kyverno.io/ttl` 레이블(기본값 `24h`)이 부여되어 추후 자동으로 삭제됩니다.

6.  **자동 정리**: 마지막으로 Kyverno 내장 `cleanup-controller`가 `cleanup.kyverno.io/ttl` 레이블에 따라 지정된 시간이 지나면 네임스페이스와 이력 ConfigMap을 안전하게 삭제합니다.

이 설계는 Kyverno의 선언적 정책과 자동화 기능을 영리하게 활용하여, 외부 컨트롤러나 Operator 없이도 클러스터 내부에서 완전히 자립적으로 동작하는 가드레일 시스템을 구현합니다.

## 빠른 시작

### 사전 요구 사항

- 실행 중인 Kubernetes 클러스터
- `kubectl` 및 `helm` 설치 및 구성 완료
- 클러스터에 Kyverno가 설치되어 있고 cleanup controller가 활성화되어 있어야 함(`cleanup.kyverno.io/ttl`에 따라 네임스페이스/이력 ConfigMap을 삭제하기 위해 필요).
  클러스터에 아직 Kyverno가 없다면 Steer 배포 시 `values.yaml`에서 Kyverno 의존성을 활성화할 수 있습니다(아래 예시 참고).

### 설치

1.  **Helm 저장소 추가(배포된 경우)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Steer Chart 설치**

    이 저장소를 로컬에 클론한 후 Helm으로 설치합니다.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Kyverno 함께 설치 및 활성화(클러스터에 없는 경우)**

    클러스터에 아직 Kyverno가 설치되어 있지 않다면 `examples/values-with-kyverno.yaml` 파일을 사용하여 Steer와 Kyverno를 동시에 배포할 수 있습니다.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### 사용 예시

1.  **테스트용 네임스페이스를 생성하고 Steer 관리 레이블을 지정합니다.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **해당 네임스페이스에서 `helm test` 훅이 포함된 Chart를 실행합니다.**

    Helm이 이 네임스페이스 안에 `helm.sh/hook: test` 어노테이션이 붙은 하나 이상의 Pod를 생성합니다.

3.  **동작 확인**

    - **네임스페이스 TTL**: `my-helm-test` 네임스페이스를 확인하면 `cleanup.kyverno.io/ttl: 2h` 레이블이 자동으로 추가된 것을 볼 수 있습니다.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **테스트 완료**: `helm test`가 모두 끝나고 테스트 훅 리소스가 삭제된 후 해당 네임스페이스를 다시 확인하면, `cleanup.kyverno.io/ttl` 레이블이 더 짧은 값(기본값 `10m`, 설정 가능)으로 업데이트되어 있습니다.

    - **이력 기록**: 네임스페이스가 삭제된 후 Steer가 설치된 네임스페이스(또는 `values.yaml`에 지정된 이력 네임스페이스)를 확인하면 `my-helm-test`라는 이름의 ConfigMap을 찾을 수 있습니다.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      이 ConfigMap의 `data` 필드에는 `my-helm-test` 네임스페이스가 삭제되기 전의 리소스 스냅샷이 포함되어 있습니다.

## 구성

모든 구성 항목은 `charts/steer/values.yaml` 파일에 상세한 주석과 함께 정의되어 있습니다. 주요 구성 항목은 다음과 같습니다:

| 매개변수 | 설명 | 기본값 |
|---|---|---|
| `namespaceSelector.key` | 관리 대상 네임스페이스를 식별하는 레이블 키. | `steer.io/managed` |
| `namespaceSelector.value` | 관리 대상 네임스페이스를 식별하는 레이블 값. | `true` |
| `namespaceTTL` | 관리 대상 네임스페이스의 기본 생존 시간(TTL). | `2h` |
| `cleanupOnTestComplete.enabled` | Helm 테스트 훅 리소스 삭제 후 네임스페이스를 즉시 정리할지 여부. | `true` |
| `cleanupOnTestComplete.ttl` | 테스트 훅 리소스 삭제 후 정리를 가속하기 위한 TTL. | `10m` |
| `history.enabled` | 테스트 이력 기록 활성화 여부. | `true` |
| `history.namespace` | 이력 ConfigMap이 저장될 네임스페이스. | `{{ .Release.Namespace }}` |
| `history.ttl` | 이력 ConfigMap의 생존 시간(TTL). | `24h` |
| `history.resources` | 기록할 리소스 유형 및 API 경로를 정의하는 객체 배열. | 사전 정의된 Kubernetes 워크로드 |
| `kyverno.enabled` | Kyverno를 서브 차트로 함께 배포할지 여부. | `false` |
| `autoManageNamespaces.byName.enabled` | 네임스페이스 이름 규칙(glob: `*`/`?`)에 따라 자동으로 관리할지 여부. | `false` |
| `autoManageNamespaces.byName.patterns` | 네임스페이스 이름 패턴 목록(예: `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | 생성자 사용자 이름 화이트리스트에 따라 자동으로 관리할지 여부. | `false` |
| `autoManageNamespaces.byCreator.usernames` | 생성자 사용자 이름 화이트리스트(`request.userInfo.username`과 정확히 일치). | `[]` |
| `autoManageNamespaces.exclude` | 절대 자동으로 관리하지 않을 네임스페이스 이름 목록(정확히 일치). | 내장된 주요 시스템 네임스페이스 |

## 기여하기

Pull Request 또는 Issue를 통한 기여를 환영합니다. 로컬 개발 및 테스트 시에는 `helm template` 또는 `helm install --dry-run` 명령을 사용하여 템플릿 출력을 렌더링하고 검증할 수 있습니다.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
