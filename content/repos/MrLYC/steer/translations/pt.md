# Steer - Guardrails para Testes Helm

[English Version](https://www.zdoc.app/en/MrLYC/steer)

O Steer é uma ferramenta que oferece gerenciamento automatizado de ciclo de vida para fluxos de trabalho baseados em `helm test`. Implementado por meio de um conjunto de políticas `ClusterPolicy` do Kyverno, ele fornece guardrails robustos para ambientes de teste temporários, evita o consumo excessivo de recursos e registra automaticamente o histórico de testes.

Este projeto não é mais uma implementação inicial baseada em Operator, mas sim um Helm Chart leve totalmente baseado em políticas do Kyverno.

## Recursos principais

- **Limpeza automática de namespaces**: Define um Tempo de Vida (TTL) configurável para namespaces que correspondem a determinados rótulos, excluindo-os automaticamente após a expiração para evitar vazamentos de recursos.
- **Limpeza ao concluir os testes**: Quando os recursos hook criados pelo `helm test` (como Pods ou Jobs) são removidos, aciona automaticamente a limpeza do namespace correspondente para recuperação imediata.
- **Registro do histórico de testes**: Antes de o namespace ser limpo, captura e registra automaticamente o estado dos recursos principais (como Pods, Deployments, Jobs, etc.) e o salva como um ConfigMap no namespace de histórico designado.
- **Arquivamento automático do histórico**: Também define um TTL para os ConfigMaps de histórico gerados, realizando a limpeza automática dos dados antigos.
- **Altamente configurável**: Todos os recursos podem ser habilitados, desabilitados e ajustados por meio do arquivo `values.yaml` do Helm, incluindo seletores de namespace, duração do TTL, escopo do histórico, etc.
- **Integração nativa com Kyverno**: Como um Helm Chart, pode implantar opcionalmente o Kyverno como sub-chart ou utilizar uma instância do Kyverno já existente no cluster.
- **Autogerenciamento opcional (desativado por padrão)**: Pode identificar e gerenciar namespaces automaticamente com base em regras de nome (glob: `*`/`?`) e/ou uma lista de permissões de nomes de usuário criadores (`request.userInfo.username`) (basta corresponder a qualquer uma das regras).

## Como funciona

O núcleo do Steer é composto por uma série de recursos `ClusterPolicy` do Kyverno que trabalham em conjunto para implementar um fluxo completo de automação:

1.  **Identificar namespaces de destino**: Por padrão, os usuários colocam um namespace sob o gerenciamento do Steer adicionando um rótulo específico a ele (padrão: `steer.io/managed: "true"`).
    
    Opcionalmente, você pode habilitar `autoManageNamespaces` para que o Steer rotule namespaces automaticamente no momento de `Namespace CREATE`, com base em regras de nome de namespace e/ou lista de permissões de criadores (gerenciado se qualquer regra corresponder).

2.  **Definir o TTL inicial**: Uma política `Mutate` captura os namespaces gerenciados recém-criados e adiciona automaticamente o rótulo `cleanup.kyverno.io/ttl` com o valor configurado pelo usuário (padrão: `2h`). Isso define o "tempo de vida" final do namespace.

3.  **Monitorar hooks de teste**: Outra política `Mutate` monitora continuamente Pods/Jobs com a anotação `helm.sh/hook: test` em namespaces gerenciados. Quando esses recursos hook são excluídos e não restam outros recursos hook de teste no namespace (o que normalmente indica que o `helm test` foi totalmente concluído), a política atualiza o rótulo `cleanup.kyverno.io/ttl` do namespace correspondente para um valor menor (padrão: `10m`, configurável), antecipando o processo de limpeza.

4.  **Capturar e registrar histórico**: Uma política `Generate` é acionada sempre que o rótulo `cleanup.kyverno.io/ttl` de um namespace é definido ou atualizado. Ela utiliza o recurso de variáveis de contexto `apiCall` do Kyverno para consultar em tempo real todos os tipos de cargas de trabalho predefinidos no namespace e organiza o estado desses recursos (nome, status, etc.) em uma string JSON.

5.  **Gerar arquivo de histórico**: Em seguida, a política `Generate` cria no namespace de histórico especificado (por padrão, o namespace de release do Steer) um ConfigMap com o mesmo nome do namespace que está sendo limpo. A string JSON com o estado dos recursos é armazenada no campo `data` desse ConfigMap. Ao mesmo tempo, o novo ConfigMap também recebe um rótulo `cleanup.kyverno.io/ttl` (padrão: `24h`) para ser excluído automaticamente no futuro.

6.  **Limpeza automática**: Por fim, o `cleanup-controller` integrado do Kyverno exclui com segurança tanto o namespace quanto o ConfigMap de histórico quando o prazo de `cleanup.kyverno.io/ttl` é atingido.

Esse design aproveita de forma inteligente as políticas declarativas e os recursos de automação do Kyverno, formando um sistema de guardrails totalmente autossuficiente dentro do cluster, sem necessidade de controladores externos ou Operators.

## Início rápido

### Pré-requisitos

- Um cluster Kubernetes em execução.
- `kubectl` e `helm` instalados e configurados.
- Kyverno instalado no cluster com o cleanup controller habilitado (usado para excluir namespaces/ConfigMaps de histórico com base em `cleanup.kyverno.io/ttl`).
  Se o seu cluster ainda não tiver o Kyverno, você poderá habilitar a dependência do Kyverno em `values.yaml` ao implantar o Steer (veja o exemplo abaixo).

### Instalação

1.  **Adicionar o repositório Helm (se publicado)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Instalar o Chart Steer**

    Clone este repositório localmente e instale usando o Helm.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Instalar e habilitar o Kyverno (se não estiver presente no cluster)**

    Se o Kyverno ainda não estiver instalado no seu cluster, você pode usar o arquivo `examples/values-with-kyverno.yaml` para implantar o Steer e o Kyverno juntos.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### Exemplo de uso

1.  **Crie um namespace para testes e aplique o rótulo de gerenciamento do Steer.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **Execute um Chart com hooks `helm test` nesse namespace.**

    O Helm criará nesse namespace um ou mais Pods com a anotação `helm.sh/hook: test`.

3.  **Observe o comportamento**

    - **TTL do namespace**: Inspecione o namespace `my-helm-test` e você verá que o rótulo `cleanup.kyverno.io/ttl: 2h` foi adicionado automaticamente.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **Conclusão do teste**: Quando o `helm test` terminar completamente e os recursos hook de teste forem excluídos, verifique o namespace novamente; o rótulo `cleanup.kyverno.io/ttl` será atualizado para um valor menor (padrão `10m`, configurável).

    - **Registro de histórico**: Após a exclusão do namespace, verifique o namespace onde o Steer está instalado (ou o namespace de histórico especificado em `values.yaml`) e você encontrará um ConfigMap chamado `my-helm-test`.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      O campo `data` desse ConfigMap contém um snapshot dos recursos do namespace `my-helm-test` antes de sua exclusão.

## Configuração

Todas as opções de configuração estão no arquivo `charts/steer/values.yaml` com comentários detalhados. As principais configurações incluem:

| Parâmetro | Descrição | Padrão |
|---|---|---|
| `namespaceSelector.key` | Chave de rótulo usada para identificar namespaces gerenciados. | `steer.io/managed` |
| `namespaceSelector.value` | Valor de rótulo usado para identificar namespaces gerenciados. | `true` |
| `namespaceTTL` | Tempo de vida padrão dos namespaces gerenciados. | `2h` |
| `cleanupOnTestComplete.enabled` | Se deve limpar o namespace imediatamente após a exclusão dos recursos hook de teste do Helm. | `true` |
| `cleanupOnTestComplete.ttl` | TTL mais curto usado para acelerar a limpeza após a exclusão dos recursos hook de teste. | `10m` |
| `history.enabled` | Se deve habilitar o registro do histórico de testes. | `true` |
| `history.namespace` | Namespace onde os ConfigMaps de histórico são armazenados. | `{{ .Release.Namespace }}` |
| `history.ttl` | Tempo de vida dos ConfigMaps de histórico. | `24h` |
| `history.resources` | Um array de objetos que define quais tipos de recursos e caminhos de API devem ser registrados. | Cargas de trabalho predefinidas do Kubernetes |
| `kyverno.enabled` | Se deve implantar o Kyverno como sub-chart. | `false` |
| `autoManageNamespaces.byName.enabled` | Se deve autogerenciar namespaces por regras de nome (glob: `*`/`?`). | `false` |
| `autoManageNamespaces.byName.patterns` | Lista de padrões de nome de namespace (por exemplo, `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | Se deve autogerenciar namespaces por lista de permissões de nomes de usuário criadores. | `false` |
| `autoManageNamespaces.byCreator.usernames` | Lista de permissões de criadores (correspondência exata com `request.userInfo.username`). | `[]` |
| `autoManageNamespaces.exclude` | Lista de nomes de namespaces que nunca serão autogerenciados (correspondência exata). | Namespaces comuns do sistema integrados |

## Contribuição

Contribuições por meio de Pull Requests ou Issues são bem-vindas. Para desenvolvimento e testes locais, você pode usar `helm template` ou `helm install --dry-run` para renderizar e validar a saída dos templates.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
