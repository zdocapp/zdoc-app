# Steer - Garde-fous pour les tests Helm

[English Version](https://www.zdoc.app/en/MrLYC/steer)

Steer est un outil de gestion automatisée du cycle de vie pour les workflows basés sur `helm test`. Il s'appuie sur un ensemble de politiques `ClusterPolicy` de Kyverno pour fournir des garde-fous robustes aux environnements de test éphémères, éviter la surconsommation de ressources et enregistrer automatiquement l'historique des tests.

Ce projet n'est plus une ancienne implémentation d'Operator, mais un Helm Chart léger entièrement basé sur des politiques Kyverno.

## Fonctionnalités principales

- **Nettoyage automatique des namespaces** : Définit une durée de vie (TTL) configurable sur les namespaces correspondant à certains labels et les supprime automatiquement à expiration afin d'éviter les fuites de ressources.
- **Nettoyage dès la fin des tests** : Lorsque les ressources hook créées par `helm test` (telles que les Pods ou Jobs) sont supprimées, déclenche automatiquement le nettoyage du namespace associé pour une libération immédiate.
- **Enregistrement de l'historique des tests** : Capture et enregistre automatiquement l'état des ressources clés (Pods, Deployments, Jobs, etc.) avant la suppression du namespace, et le stocke dans une ConfigMap au sein d'un namespace d'historique dédié.
- **Archivage automatique de l'historique** : Applique également une TTL aux ConfigMaps d'historique générées afin de purger automatiquement les anciennes données.
- **Hautement configurable** : Toutes les fonctionnalités peuvent être activées, désactivées et configurées via le fichier `values.yaml` de Helm, y compris les sélecteurs de namespaces, les durées de TTL, le périmètre d'historique, etc.
- **Intégration native à Kyverno** : En tant que Helm Chart, il peut déployer Kyverno en option comme sous-chart ou s'appuyer sur une instance Kyverno déjà présente dans le cluster.
- **Prise en charge automatique optionnelle (désactivée par défaut)** : Peut identifier et gérer automatiquement les namespaces selon des règles de nommage (glob : `*`/`?`) et/ou une liste blanche de créateurs (`request.userInfo.username`) (correspondance dès qu'une règle est satisfaite).

## Fonctionnement

Au cœur de Steer se trouve une série de ressources Kyverno `ClusterPolicy` qui collaborent pour mettre en œuvre un workflow d'automatisation complet :

1.  **Identifier les namespaces cibles** : Par défaut, les utilisateurs placent un namespace sous la gestion de Steer en lui ajoutant un label spécifique (par défaut `steer.io/managed: "true"`).
    
    En option, vous pouvez activer `autoManageNamespaces` pour que Steer étiquette automatiquement les namespaces lors de leur création (`Namespace CREATE`) selon des règles de nommage et/ou une liste blanche de créateurs (pris en charge si l'une des règles correspond).

2.  **Définir la TTL initiale** : Une politique `Mutate` intercepte les namespaces gérés nouvellement créés et leur ajoute automatiquement le label `cleanup.kyverno.io/ttl` avec la valeur configurée par l'utilisateur (par défaut `2h`). Cela fixe la durée de vie maximale du namespace.

3.  **Surveiller les hooks de test** : Une autre politique `Mutate` surveille en continu les Pods/Jobs portant l'annotation `helm.sh/hook: test` dans les namespaces gérés. Lorsque ces ressources hook sont supprimées et qu'il ne reste plus d'autres ressources hook de test dans le namespace (ce qui signifie généralement que `helm test` est entièrement terminé), cette politique met à jour le label `cleanup.kyverno.io/ttl` du namespace vers une valeur plus courte (par défaut `10m`, configurable), déclenchant ainsi le nettoyage de façon anticipée.

4.  **Capturer et enregistrer l'historique** : Une politique `Generate` se déclenche lorsque le label `cleanup.kyverno.io/ttl` d'un namespace est défini ou mis à jour. Elle utilise les variables de contexte `apiCall` de Kyverno pour interroger en temps réel tous les types de charges de travail prédéfinis dans le namespace et rassemble leur état (nom, statut, etc.) dans une chaîne JSON.

5.  **Générer l'enregistrement d'historique** : La politique `Generate` crée ensuite, dans le namespace d'historique indiqué (par défaut le namespace de release de Steer), une ConfigMap portant le même nom que le namespace en cours de nettoyage. La chaîne JSON d'état des ressources est stockée dans le champ `data` de cette ConfigMap. Parallèlement, la ConfigMap nouvellement créée reçoit elle-même un label `cleanup.kyverno.io/ttl` (par défaut `24h`) pour être supprimée automatiquement par la suite.

6.  **Nettoyage automatique** : Enfin, le `cleanup-controller` intégré à Kyverno supprime en toute sécurité le namespace et la ConfigMap d'historique une fois le délai `cleanup.kyverno.io/ttl` écoulé.

Cette architecture tire habilement parti des politiques déclaratives et des capacités d'automatisation de Kyverno, formant un système de garde-fous autonome au sein du cluster sans contrôleur externe ni Operator.

## Démarrage rapide

### Prérequis

- Un cluster Kubernetes opérationnel.
- `kubectl` et `helm` installés et configurés.
- Kyverno installé dans le cluster avec le cleanup controller activé (utilisé pour supprimer les namespaces et ConfigMaps d'historique selon `cleanup.kyverno.io/ttl`).
  Si Kyverno n'est pas encore installé sur votre cluster, vous pouvez activer la dépendance Kyverno via `values.yaml` lors du déploiement de Steer (voir l'exemple ci-dessous).

### Installation

1.  **Ajouter le dépôt Helm (s'il est publié)**

    ```bash
    # 此步骤仅在未来图表发布到公共仓库后需要
    # helm repo add steer <repo-url>
    # helm repo update
    ```

2.  **Installer le Chart Steer**

    Clonez ce dépôt localement puis installez-le avec Helm.

    ```bash
    git clone https://github.com/<your-username>/steer.git
    cd steer

    # 安装到 steer 命名空间（建议加上 --dependency-update 以自动拉取子 chart 依赖）
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update
    ```

3.  **Installer et activer Kyverno (s'il est absent du cluster)**

    Si Kyverno n'est pas encore installé dans votre cluster, vous pouvez utiliser le fichier `examples/values-with-kyverno.yaml` pour déployer simultanément Steer et Kyverno.

    ```bash
    helm install steer ./charts/steer -n steer --create-namespace --dependency-update \
      -f examples/values-with-kyverno.yaml
    ```

### Exemple d'utilisation

1.  **Créez un namespace de test et appliquez-lui le label de gestion Steer.**

    ```bash
    kubectl create namespace my-helm-test
    kubectl label namespace my-helm-test steer.io/managed=true
    ```

2.  **Exécutez dans ce namespace un Chart doté de hooks `helm test`.**

    Helm créera dans ce namespace un ou plusieurs Pods portant l'annotation `helm.sh/hook: test`.

3.  **Observer le comportement**

    - **TTL du namespace** : Inspectez le namespace `my-helm-test`, vous constaterez que le label `cleanup.kyverno.io/ttl: 2h` a été ajouté automatiquement.
      ```bash
      kubectl get namespace my-helm-test --show-labels
      ```

- **Fin des tests** : Une fois `helm test` entièrement terminé et les ressources hook de test supprimées, vérifiez de nouveau le namespace : le label `cleanup.kyverno.io/ttl` est mis à jour vers une valeur plus courte (par défaut `10m`, configurable).

    - **Historique** : Après la suppression du namespace, vérifiez le namespace où Steer est installé (ou le namespace d'historique défini dans `values.yaml`) : vous y trouverez une ConfigMap nommée `my-helm-test`.
      ```bash
      # 假设 steer 安装在 "steer" 命名空间
      kubectl get configmap my-helm-test -n steer -o yaml
      ```
      Le champ `data` de cette ConfigMap contient l'instantané des ressources du namespace `my-helm-test` avant sa suppression.

## Configuration

Toutes les options de configuration se trouvent dans le fichier `charts/steer/values.yaml` avec des commentaires détaillés. Les principaux paramètres sont :

| Paramètre | Description | Valeur par défaut |
|---|---|---|
| `namespaceSelector.key` | Clé de label servant à identifier les namespaces gérés. | `steer.io/managed` |
| `namespaceSelector.value` | Valeur de label servant à identifier les namespaces gérés. | `true` |
| `namespaceTTL` | Durée de vie par défaut des namespaces gérés. | `2h` |
| `cleanupOnTestComplete.enabled` | Indique s'il faut nettoyer le namespace immédiatement après la suppression des ressources hook de test Helm. | `true` |
| `cleanupOnTestComplete.ttl` | TTL réduite utilisée pour accélérer le nettoyage après la suppression des ressources hook de test. | `10m` |
| `history.enabled` | Indique s'il faut activer l'enregistrement de l'historique des tests. | `true` |
| `history.namespace` | Namespace où sont stockées les ConfigMaps d'historique. | `{{ .Release.Namespace }}` |
| `history.ttl` | Durée de vie des ConfigMaps d'historique. | `24h` |
| `history.resources` | Tableau d'objets définissant les types de ressources et chemins d'API à enregistrer. | Charges de travail Kubernetes prédéfinies |
| `kyverno.enabled` | Indique s'il faut déployer Kyverno en tant que sous-chart. | `false` |
| `autoManageNamespaces.byName.enabled` | Indique s'il faut gérer automatiquement les namespaces selon des règles de nommage (glob : `*`/`?`). | `false` |
| `autoManageNamespaces.byName.patterns` | Liste des motifs de noms de namespaces (par ex. `steer-ci-*`). | `[]` |
| `autoManageNamespaces.byCreator.enabled` | Indique s'il faut gérer automatiquement les namespaces selon une liste blanche de créateurs. | `false` |
| `autoManageNamespaces.byCreator.usernames` | Liste blanche des noms d'utilisateur créateurs (correspondance exacte avec `request.userInfo.username`). | `[]` |
| `autoManageNamespaces.exclude` | Liste des noms de namespaces à ne jamais gérer automatiquement (correspondance exacte). | Namespaces système courants intégrés |

## Contribution

Les contributions via Pull Request ou Issue sont les bienvenues. Pour le développement et les tests en local, vous pouvez utiliser `helm template` ou `helm install --dry-run` afin de générer et vérifier le rendu des templates.

```bash
# 渲染模板并查看输出
helm template steer ./charts/steer -n steer --dependency-update
```
