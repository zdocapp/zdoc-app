# Steer - Barreras de protección para pruebas de Helm

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer es una herramienta de gestión automatizada del ciclo de vida para flujos de trabajo basados en pruebas de Helm. Se implementa mediante un conjunto de políticas `ClusterPolicy` de Kyverno para proporcionar barreras de protección (guardrails) sólidas a entornos de prueba efímeros, evitar el consumo excesivo de recursos y registrar automáticamente el historial de pruebas.

Este proyecto ya no es una implementación temprana de Operator, sino un Helm Chart ligero basado completamente en políticas de Kyverno.

## Funcionalidades principales

- **Limpieza automática de namespaces**: Asigna un tiempo de vida (TTL) configurable a los namespaces que coinciden con determinadas etiquetas y los elimina automáticamente al expirar para evitar fugas de recursos.
- **Limpieza al completar las pruebas**: Cuando se eliminan los recursos hook creados por `helm test` (como Pods o Jobs), activa automáticamente la limpieza del namespace correspondiente para una recuperación inmediata.
- **Registro del historial de pruebas**: Antes de limpiar un namespace, captura y registra automáticamente el estado de los recursos clave (como Pods, Deployments, Jobs, etc.) y lo guarda como un ConfigMap en el namespace de historial designado.
- **Archivado automático del historial**: También asigna un TTL a los ConfigMaps de historial generados para purgar automáticamente los datos antiguos.
- **Altamente configurable**: Todas las funciones pueden activarse, desactivarse y configurarse mediante el archivo `values.yaml` de Helm, incluidos los selectores de namespaces, la duración del TTL, el alcance del historial, etc.
- **Integración nativa con Kyverno**: Como Helm Chart, puede desplegar Kyverno opcionalmente como sub-chart o depender de una instancia de Kyverno ya existente en el clúster.
- **Autogestión opcional (desactivada por defecto)**: Puede identificar y gestionar namespaces automáticamente según reglas de nombre (glob: `*`/`?`) y/o una lista blanca de nombres de usuario creadores (`request.userInfo.username`) (basta con que se cumpla una regla).

## Cómo funciona

El núcleo de Steer es una serie de recursos `ClusterPolicy` de Kyverno que colaboran entre sí para ejecutar un flujo completo de automatización:

1.  **Identificar namespaces objetivo**: Por defecto, los usuarios incorporan un namespace bajo la gestión de Steer añadiéndole una etiqueta específica (por defecto `steer.io/managed: "true"`).
    
    Opcionalmente, puedes habilitar `autoManageNamespaces` para que Steer etiquete automáticamente los namespaces al crearlos (`Namespace CREATE`) según reglas de nombre y/o una lista blanca de creadores (se gestiona si coincide alguna regla).

2.  **Establecer el TTL inicial**: Una política `Mutate` intercepta los namespaces gestionados recién creados y les añade automáticamente la etiqueta `cleanup.kyverno.io/ttl` con el valor configurado por el usuario (por defecto `2h`). Esto define el «tiempo máximo de vida» del namespace.

3.  **Supervisar hooks de prueba**: Otra política `Mutate` supervisa continuamente los Pods/Jobs con la anotación `helm.sh/hook: test` en los namespaces gestionados. Cuando estos recursos hook se eliminan y no quedan otros recursos hook de prueba en el namespace (lo que suele indicar que `helm test` ha finalizado por completo), la política actualiza la etiqueta `cleanup.kyverno.io/ttl` del namespace a un valor más corto (por defecto `10m`, configurable), activando la limpieza de forma anticipada.

4.  **Capturar y registrar el historial**: Una política `Generate` se activa cuando se establece o actualiza la etiqueta `cleanup.kyverno.io/ttl` de un namespace. Utiliza las variables de contexto `apiCall` de Kyverno para consultar en tiempo real todos los tipos de cargas de trabajo predefinidos en el namespace y serializa su estado (nombre, estado, etc.) en una cadena JSON.

5.  **Generar el registro de historial**: A continuación, la política `Generate` crea en el namespace de historial especificado (por defecto, el namespace de lanzamiento de Steer) un ConfigMap con el mismo nombre que el namespace que se va a limpiar. La cadena JSON del estado de los recursos se almacena en el campo `data` de este ConfigMap. Al mismo tiempo, el nuevo ConfigMap recibe la etiqueta `cleanup.kyverno.io/ttl` (por defecto `24h`) para su eliminación automática posterior.

6.  **Limpieza automática**: Por último, el `cleanup-controller` integrado de Kyverno elimina de forma segura tanto el namespace como el ConfigMap de historial una vez transcurrido el tiempo indicado en `cleanup.kyverno.io/ttl`.

Este diseño aprovecha de forma elegante las políticas declarativas y la automatización de Kyverno, formando un sistema de protección autónomo dentro del clúster sin necesidad de controladores externos ni Operators.

## Inicio rápido

### Requisitos previos

- Un clúster de Kubernetes en funcionamiento.
- `kubectl` y `helm` instalados y configurados.
- Kyverno instalado en el clúster con el cleanup controller habilitado (para eliminar namespaces/ConfigMaps de historial según `cleanup.kyverno.io/ttl`).
  Si tu clúster aún no tiene Kyverno, puedes habilitar la dependencia de Kyverno en `values.yaml` al desplegar Steer (ver ejemplo más abajo).

### Instalación

1.  **Añadir el repositorio de Helm (si se publica)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Instalar el Chart de Steer**

    Clona este repositorio localmente e instálalo con Helm.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Instalar y habilitar Kyverno (si no está en el clúster)**

    Si Kyverno aún no está instalado en tu clúster, puedes usar `examples/values-with-kyverno.yaml` para desplegar Steer y Kyverno juntos.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### Ejemplo de uso

1.  **Crea un namespace de prueba y aplícale la etiqueta de gestión de Steer.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **Ejecuta un Chart con hooks `helm test` en ese namespace.**

    Helm creará uno o varios Pods con la anotación `helm.sh/hook: test` en este namespace.

3.  **Observa el comportamiento**

    - **TTL del namespace**: Inspecciona el namespace `my-helm-test` y verás que se le ha añadido automáticamente la etiqueta `cleanup.kyverno.io/ttl: 2h`.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **Finalización de la prueba**: Cuando `helm test` termine por completo y se eliminen los recursos hook de prueba, vuelve a inspeccionar el namespace: la etiqueta `cleanup.kyverno.io/ttl` se actualizará a un valor más corto (por defecto `10m`, configurable).

    - **Historial**: Después de que se elimine el namespace, revisa el namespace donde está instalado Steer (o el namespace de historial especificado en `values.yaml`) y encontrarás un ConfigMap llamado `my-helm-test`.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      El campo `data` de este ConfigMap contiene la instantánea de recursos del namespace `my-helm-test` antes de su eliminación.

## Configuración

Todas las opciones de configuración se encuentran en `charts/steer/values.yaml` con comentarios detallados. Las principales opciones incluyen:

| Parámetro | Descripción | Valor predeterminado |
|---|---|---|
| `namespaceSelector.key` | Clave de etiqueta para identificar los namespaces gestionados. | `steer.io/managed` |
| `namespaceSelector.value` | Valor de etiqueta para identificar los namespaces gestionados. | `true` |
| `namespaceTTL` | Tiempo de vida predeterminado para los namespaces gestionados. | `2h` |
| `cleanupOnTestComplete.enabled` | Indica si se debe limpiar el namespace inmediatamente después de eliminar los recursos hook de prueba de Helm. | `true` |
| `cleanupOnTestComplete.ttl` | TTL más corto para acelerar la limpieza tras eliminar los recursos hook de prueba. | `10m` |
| `history.enabled` | Indica si se habilita el registro del historial de pruebas. | `true` |
| `history.namespace` | Namespace donde se almacenan los ConfigMaps de historial. | `{{ .Release.Namespace }}` |
| `history.ttl` | Tiempo de vida de los ConfigMaps de historial. | `24h` |
| `history.resources` | Matriz de objetos que define qué tipos de recursos y rutas de API se registran. | Cargas de trabajo predefinidas de Kubernetes |
| `kyverno.enabled` | Indica si se despliega Kyverno como sub-chart. | `false` |
| `autoManageNamespaces.byName.enabled` | Indica si se autogestionan los namespaces según reglas de nombre (glob: `*`/`?`). | `false` |
| `autoManageNamespaces.byName.patterns` | Lista de patrones de nombre de namespace (p. ej., `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | Indica si se autogestionan los namespaces mediante lista blanca de creadores. | `false` |
| `autoManageNamespaces.byCreator.usernames` | Lista blanca de nombres de usuario creadores (coincidencia exacta con `request.userInfo.username`). | `[]` |
| `autoManageNamespaces.exclude` | Lista de nombres de namespaces que nunca se autogestionarán (coincidencia exacta). | Namespaces comunes del sistema integrados |

## Contribuciones

Las contribuciones mediante Pull Requests o Issues son bienvenidas. Para desarrollo y pruebas locales, puedes usar `helm template` o `helm install --dry-run` para renderizar y validar la salida de las plantillas.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
