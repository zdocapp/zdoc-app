[![RustFS](https://repository-images.githubusercontent.com/722597620/0fa936a2-8164-4f53-867f-def4beb64b21)](https://rustfs.com)

<p align="center">RustFS est un système de stockage objet distribué haute performance développé en Rust.</p>

<p align="center">
  <a href="https://github.com/rustfs/rustfs/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/rustfs/rustfs/actions/workflows/ci.yml/badge.svg" /></a>
  <a href="https://github.com/rustfs/rustfs/actions/workflows/docker.yml"><img alt="Build and Push Docker Images" src="https://github.com/rustfs/rustfs/actions/workflows/docker.yml/badge.svg" /></a>
  <a href="https://www.bestpractices.dev/projects/17421"><img alt="OpenSSF Best Practices" src="https://www.bestpractices.dev/projects/17421/badge" /></a>
  <img alt="GitHub commit activity" src="https://img.shields.io/github/commit-activity/m/rustfs/rustfs"/>
  <img alt="Github Last Commit" src="https://img.shields.io/github/last-commit/rustfs/rustfs"/>
  <a href="https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA"><img alt="Slack" src="https://img.shields.io/badge/Slack-Join%20Chat-4A154B?logo=slack&logoColor=white" /></a>
  <a href="https://hellogithub.com/repository/rustfs/rustfs" target="_blank"><img src="https://abroad.hellogithub.com/v1/widgets/recommend.svg?rid=b95bcb72bdc340b68f16fdf6790b7d5b&claim_uid=MsbvjYeLDKAH457&theme=small" alt="Featured｜HelloGitHub" /></a>
</p>

<p align="center">
<a href="https://trendshift.io/repositories/14181" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14181" alt="rustfs%2Frustfs | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://docs.rustfs.com/en/installation">Démarrage rapide</a>
  · <a href="https://docs.rustfs.com/">Documentation</a>
  · <a href="https://github.com/rustfs/rustfs/issues">Signaler un bug</a>
  · <a href="https://github.com/rustfs/rustfs/discussions">Discussions</a>
</p>

<p align="center">
English | <a href="https://github.com/rustfs/rustfs/blob/main/README_ZH.md">简体中文</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=de">Deutsch</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=es">Español</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=fr">français</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ja">日本語</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ko">한국어</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=pt">Portuguese</a> |
  <a href="https://readme-i18n.com/rustfs/rustfs?lang=ru">Русский</a>
</p>

RustFS est un système de stockage objet distribué haute performance conçu en Rust — l'un des langages de programmation les plus appréciés au monde. RustFS associe la simplicité de MinIO à la sûreté mémoire et aux performances brutes de Rust. Il offre une large compatibilité avec l'API S3 pour les fonctionnalités prises en charge, est entièrement open source et est optimisé pour les lacs de données (data lakes), l'IA et les charges de travail big data.

Contrairement à d'autres systèmes de stockage, RustFS est publié sous la licence permissive Apache 2.0, évitant ainsi les restrictions de l'AGPL. S'appuyant sur Rust, RustFS fournit une vitesse supérieure et des fonctionnalités distribuées sécurisées pour le stockage objet nouvelle génération.

## Fonctionnalités et statut

- **Haute performance** : Développé en Rust pour garantir une vitesse maximale et une grande efficacité des ressources.
- **Architecture distribuée** : Conception évolutive et tolérante aux pannes, adaptée aux déploiements à grande échelle.
- **Compatibilité S3** : Intégration fluide avec les applications et outils compatibles S3 courants ; la couverture actuelle est suivie dans la [matrice de compatibilité S3](docs/architecture/s3-compatibility-matrix.md).
- **OpenStack Swift API** : Prise en charge native du protocole Swift avec authentification Keystone.
- **Intégration OpenStack Keystone** : Prise en charge native de l'authentification OpenStack Keystone avec les en-têtes `X-Auth-Token`.
- **Support Data Lake** : Optimisé pour les charges de travail big data et IA à haut débit.
- **Open Source** : Distribué sous licence Apache 2.0, encourageant les contributions communautaires et l'usage commercial sans restriction.
- **Simple d'utilisation** : Pensé pour la simplicité afin de faciliter le déploiement et l'administration.

Légende des statuts : ✅ Disponible — livré et couvert par les contrôles CI ; 🧪 Aperçu — livré derrière une option activable ou avec une promesse de compatibilité délimitée ; 🧬 Alpha — fonctionnalité précoce susceptible d'évoluer.

| Fonctionnalité                   | Statut        | Fonctionnalité                     | Statut        |
| :------------------------------- | :------------ | :--------------------------------- | :------------ |
| **Fonctions de base S3**         | ✅ Disponible | **Mode distribué**                 | ✅ Disponible |
| **Envoi / Téléchargement**       | ✅ Disponible | **Mode nœud unique**               | ✅ Disponible |
| **Gestion des versions**         | ✅ Disponible | **Protection contre le bitrot**    | ✅ Disponible |
| **Object Lock (WORM)**           | ✅ Disponible | **Réparation et scanner**          | ✅ Disponible |
| **Chiffrement côté serveur**     | ✅ Disponible | **Extension / retrait de pool**    | ✅ Disponible |
| **RustFS KMS**                   | ✅ Disponible | **Réplication de buckets**         | ✅ Disponible |
| **Gestion du cycle de vie (ILM)**| ✅ Disponible | **Réplication inter-sites**        | ✅ Disponible |
| **ILM Tiering (S3 distant)**     | ✅ Disponible | **Quota de bucket**                | ✅ Disponible |
| **S3 Select**                    | ✅ Disponible | **Notifications d'événements**     | ✅ Disponible |
| **S3 Tables (Iceberg REST)**     | ✅ Disponible | **Journalisation d'audit**         | ✅ Disponible |
| **IAM / Politiques**             | ✅ Disponible | **Journaux et observabilité**      | ✅ Disponible |
| **OIDC / SSO**                   | ✅ Disponible | **Console web**                    | ✅ Disponible |
| **Authentification Keystone**    | ✅ Disponible | **K8s Helm Charts**                | ✅ Disponible |
| **Swift API**                    | ✅ Disponible | **FTPS / WebDAV**                  | ✅ Disponible |
| **Multi-locataires**             | ✅ Disponible | **SFTP**                           | ✅ Disponible |
| **Migration MinIO**              | ✅ Disponible | **Extension sans interruption**    | ✅ Disponible |
| **S3 Over RDMA**                 | 🧬 Alpha      | **KV Bucket**                      | 🧬 Alpha      |
| **S3 Vector**                    | 🧬 Alpha      | **Erasure Code**                   | ✅ Disponible |
| **CLI native (rc)**              | ✅ Disponible |                                    |               |

Notes :

- **RustFS KMS** : Les backends Vault (KV2 / Transit) et AWS KMS sont pris en charge en production. Les backends `Local` et `Static` sont destinés uniquement au développement et aux tests. Voir [propriétés de sécurité des backends KMS](docs/operations/kms-backend-security.md).
- **Swift API / SFTP** : fonctionnalités Cargo optionnelles (`--features swift`, `--features sftp` ou `full`). FTPS et WebDAV sont activés dans le build par défaut.
- **S3 Tables** : livré en tant que Iceberg REST Catalog avec couverture automatisée PyIceberg et DuckDB ; les autres moteurs et profils fournisseurs disposent de garanties délimitées listées dans la [matrice de support S3 Tables](docs/architecture/s3-tables-support-matrix.md).
- **Migration MinIO** : les builds par défaut lisent les fichiers `xl.meta` non chiffrés de MinIO (meta_ver 1–3) et importent de manière unidirectionnelle dans `.rustfs.sys` les métadonnées de buckets `.minio.sys` ainsi que les enregistrements IAM en clair ou chiffrés avec les identifiants root, en échouant de manière sécurisée (fail-closed) sur les objets chiffrés par MinIO. Les builds depuis les sources avec `--features m-compatible` (absent de `default`, `full` et des binaires/images de release) lisent en plus les objets chiffrés par le KMS statique intégré de MinIO (`SSE-S3` / `SSE-KMS` avec clé maître partagée), les objets `SSE-C` et les enregistrements IAM avec KMS statique ; les objets scellés par KES / MinKMS ne sont pris en charge dans aucun build. Voir [interopérabilité des formats de fichiers MinIO](docs/architecture/minio-file-format-compat.md).

## Performances : RustFS face à MinIO

**Environnement de test de charge :**

| Type    | Paramètre | Remarque                                                 |
| ------- | --------- | -------------------------------------------------------- |
| CPU     | 2 Core    | Intel Xeon (Sapphire Rapids) Platinum 8475B, 2.7/3.2 GHz |
| Mémoire | 4GB       |                                                          |
| Réseau  | 15Gbps    |                                                          |
| Disque  | 40GB x 4  | IOPS 3800 / Disque                                       |

<https://github.com/user-attachments/assets/2e4979b5-260c-4f2c-ac12-c87fd558072a>

### RustFS face aux autres stockages objet

| Critère                | RustFS                                                                                                                                                   | Autres stockages objet                                                                   |
| :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------- |
| **Expérience console** | **Console puissante**<br>Interface d'administration complète.                                                                                            | **Console basique / limitée**<br>Souvent trop sommaire ou dépourvue de fonctions clés.   |
| **Langage et sûreté**  | **Basé sur Rust**<br>Sûreté mémoire par conception.                                                                                                      | **Basé sur Go ou C**<br>Risque de pauses du ramasse-miettes ou de fuites mémoire.        |
| **Souveraineté des données** | **Aucune télémétrie / conformité totale**<br>Protège contre les transferts transfrontaliers non autorisés. Conforme au RGPD (UE/UK), CCPA (US) et APPI (Japon). | **Risque potentiel**<br>Exposition juridique possible et télémétrie non désirée.         |
| **Licence**            | **Apache 2.0 permissive**<br>Adaptée aux entreprises, sans clauses piégées.                                                                              | **AGPL v3 restrictive**<br>Risque de pièges de licence et de contamination de PI.        |
| **Compatibilité**      | **Noyau compatible S3**<br>Fonctionne avec les clients S3 courants ; couverture suivie dans la matrice de compatibilité.                                 | **Compatibilité variable**<br>Peut manquer de support pour certains clouds ou APIs.      |
| **Edge et IoT**        | **Fort support Edge**<br>Idéal pour les appareils Edge sécurisés et innovants.                                                                           | **Faible support Edge**<br>Souvent trop lourd pour les passerelles Edge.                 |
| **Profil de risque**   | **Réduction des risques entreprise**<br>Droits de PI clairs et utilisation commerciale sûre.                                                             | **Risques juridiques**<br>Ambiguïté de propriété intellectuelle et restrictions d'usage. |

## Garder une longueur d'avance

Ajoutez une étoile à RustFS sur GitHub pour être averti immédiatement des nouvelles versions.

<img src="https://github.com/user-attachments/assets/7ee40bb4-3e46-4eac-b0d0-5fbeb85ff8f3" />

## Démarrage rapide

> [!IMPORTANT]
> **Avis sur l'extension de pool :**
>
> - Un déploiement mono-nœud mono-disque (SNSD) est uniquement pris en charge comme chemin local autonome. Il ne peut ni être étendu sur place ni ajouté comme Pool. Pour passer à une topologie multi-disques, créez un nouveau déploiement et migrez les données via S3.
> - Conservez inchangés les points de terminaison et la largeur d'Erasure Set d'un Pool multi-disques existant ; étendez en ajoutant un nouveau Pool. Avec l'extension par points de suspension (`...`), chaque argument de Pool doit contenir une expression à points de suspension et se développer en au moins deux points de terminaison de disque.
> - Les Pools multi-disques sur un seul nœud et les Pools multi-nœuds avec un disque par nœud sont autorisés, sous réserve d'une géométrie Erasure Set et de paramètres EC valides ; l'acceptation ne garantit pas la tolérance aux pannes d'hôte.
>
> Ces règles de topologie suivent MinIO, mais la sélection automatique de parité diffère entre les deux projets. Consultez [la compatibilité des topologies de pools et les tests de régression](docs/testing/pool-layout-compatibility.md) avant d'étendre un déploiement.

Pour démarrer avec RustFS, suivez ces étapes :

### 1. Installation en un clic (Option 1)

```bash
curl -O https://rustfs.com/install_rustfs.sh && bash install_rustfs.sh
```

### 2. Démarrage rapide avec Docker (Option 2)

Le conteneur RustFS s'exécute en tant qu'utilisateur non-root `rustfs` (UID/GID `10001:10001`). Si vous montez des répertoires de l'hôte en bind-mount avec Docker ou Compose, chaque chemin monté doit être accessible en écriture par cet utilisateur, faute de quoi le démarrage peut échouer avec des erreurs de permission refusée. Cela s'applique aux répertoires de données, de journaux et de certificats TLS lorsque `RUSTFS_TLS_PATH` est activé.

**Mise à niveau d'un volume de données existant :** certaines anciennes images s'exécutaient en root. Le remplacement de l'image ne modifie pas le propriétaire des fichiers montés. Avant de passer à une image non-root, arrêtez les instances utilisant le volume, vérifiez les chemins de montage réels sur l'hôte ainsi que l'UID/GID d'exécution, puis donnez à cette identité l'accès à tous les répertoires de données et de journaux existants. Pour des bind-mounts Docker classiques utilisant l'identité par défaut, exécutez `sudo chown -R 10001:10001 /actual/data /actual/logs` sur l'hôte. Répétez l'opération pour chaque montage de données ; ne l'appliquez pas récursivement à des répertoires partagés sans rapport. Kubernetes, NFS, les ACL et les mappages UID rootless peuvent nécessiter un ajustement différent des droits ou propriétaires.

À l'ouverture d'un disque local, RustFS vérifie la création, l'écriture et la suppression d'un petit fichier temporaire dans chaque racine de données et dans les répertoires internes fixes de métadonnées. En cas d'échec, le disque est rejeté selon les règles de démarrage et de quorum existantes et l'erreur système est journalisée ; les diagnostics de permissions sous Unix incluent l'UID/GID d'exécution et le propriétaire du chemin. Il ne s'agit pas d'une analyse récursive des buckets ou objets existants : les permissions doivent aussi autoriser l'accès à leur contenu. RustFS ne modifie pas automatiquement les propriétaires. Après migration, vérifiez l'envoi, le téléchargement et la suppression plutôt que de vous fier uniquement à un point de terminaison de santé vert.

```bash
# Create data and logs directories
mkdir -p data logs

# Change the owner of these directories
chown -R 10001:10001 data logs

# Using latest version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data" -v "$(pwd)/logs:/logs" rustfs/rustfs:latest

# Using specific version
docker run -d -p 9000:9000 -p 127.0.0.1:9001:9001 -v $(pwd)/data:/data -v $(pwd)/logs:/logs rustfs/rustfs:1.0.5
```

Les images de release officielles publiées avec le pipeline de release actuel sont signées par digest avec la signature sans clé de Cosign et incluent des attestations de provenance SLSA et de SBOM CycloneDX. Vérifiez le digest exact de l'image dans les notes de version avant le déploiement :

```bash
IMAGE="docker.io/rustfs/rustfs@sha256:<index-digest>"
IMAGE_IDENTITY="https://github.com/rustfs/rustfs/.github/workflows/release-publish.yml@refs/heads/main"
cosign verify --certificate-identity "$IMAGE_IDENTITY" --certificate-oidc-issuer https://token.actions.githubusercontent.com "$IMAGE"
gh attestation verify "oci://$IMAGE" --repo rustfs/rustfs --cert-identity "$IMAGE_IDENTITY"
```

Consultez la [vérification des releases](docs/operations/release-pipeline.md#verify-a-published-release) pour obtenir les commandes de vérification de la provenance, du SBOM et des artefacts de release.

Si vous utilisez [podman](https://github.com/containers/podman) au lieu de Docker, vous pouvez installer RustFS avec la commande suivante :

```bash
# Create data and logs directories
mkdir -p data logs

# Run the container (podman will automatically set the folders ownership)
podman run -d -p 9000:9000 -p 127.0.0.1:9001:9001 \
  -e RUSTFS_CONSOLE_S3_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CONSOLE_STS_ENDPOINT=http://127.0.0.1:9000 \
  -e RUSTFS_CORS_ALLOWED_ORIGINS=http://127.0.0.1:9001 \
  -v "$(pwd)/data:/data:Z,U" -v "$(pwd)/logs:/logs:Z,U" rustfs/rustfs:latest
```

Si vous activez TLS avec un répertoire de certificats monté en bind-mount, préparez-le de la même façon :

```bash
mkdir -p certs
chown -R 10001:10001 certs
```

Vous pouvez également utiliser Docker Compose avec le fichier `docker-compose-simple.yml` situé à la racine :

```bash
docker compose -f docker-compose-simple.yml up -d
```

Ouvrez la Console locale à l'adresse `http://127.0.0.1:9001/rustfs/console/`. Le navigateur utilise `http://127.0.0.1:9000` pour S3 et STS. Utilisez `127.0.0.1` de manière cohérente, car `localhost` constitue une origine différente pour le navigateur. Le profil `dev` dans `docker-compose.yml` utilise les ports 9011 et 9010 pour son instance supplémentaire. Le profil optionnel `proxy` sert S3, STS et les ressources de la Console. Utilisez le port de gestion restreint pour accéder à la Console complète et à Admin V5.

Les exemples Compose publient S3 sur l'hôte et lient la gestion à la boucle locale de l'hôte. Avec `docker-compose-simple.yml`, `RUSTFS_CONSOLE_PORT` définit le port de gestion de l'hôte tandis que le conteneur écoute toujours sur 9001. Définissez `RUSTFS_MANAGEMENT_HOST_IP` sur une adresse hôte privée explicite lorsqu'un client de gestion distant a besoin d'un accès. Un proxy sur un réseau de conteneurs restreint peut joindre `rustfs:9001` sans mappage de port de gestion sur l'hôte.

Pour TLS ou des navigateurs distants, remplacez `RUSTFS_CONSOLE_S3_ENDPOINT` et `RUSTFS_CONSOLE_STS_ENDPOINT` par des [URL accessibles depuis le navigateur](crates/config/README.md#browser-endpoints-for-the-embedded-console) et définissez `RUSTFS_CORS_ALLOWED_ORIGINS` sur l'origine exacte de la Console, y compris tout port non standard. Si un proxy de confiance de même origine achemine déjà S3 et STS, définissez ces trois variables Compose sur des chaînes vides afin de désactiver les valeurs locales par défaut.

L'exemple de décommissionnement publie l'API S3 de RustFS sur `http://127.0.0.1:9100` et la gestion sur `http://127.0.0.1:9101`. L'exemple d'observabilité les publie sur `http://127.0.0.1:9000` et `http://127.0.0.1:9001`. Tous deux utilisent les ports de conteneur 9000 et 9001. L'[exemple de réplication inter-sites](.docker/test/site-replication/README.md#ports) mappe ces ports de conteneur séparément pour chaque site.

Les images de release et de développement depuis les sources n'annoncent que le port S3 pour la publication automatique (`-P`). Publiez la gestion explicitement avec `-p 127.0.0.1:9001:9001` lorsque l'hôte a besoin d'un accès. `RUSTFS_CONSOLE_ENABLE=false` désactive l'interface web tout en conservant l'écouteur de gestion. Avec le réseau de l'hôte, définissez `RUSTFS_CONSOLE_ADDRESS` sur une adresse de boucle locale ou privée de l'hôte, car le conteneur se lie directement au réseau de l'hôte. Limitez l'accès au port 9001 sur les réseaux de conteneurs ou Pod partagés.

Recréez les conteneurs avec `compose up -d` après avoir modifié une adresse ou un port publié. Pour revenir en arrière, restaurez le digest d'image et la configuration Compose précédents, puis recréez les conteneurs avec les montages de données existants.

Avant d'exécuter Compose avec des bind-mounts hôte :

- Assurez-vous que chaque chemin hôte monté est accessible en écriture par `10001:10001`.
- Si vous activez TLS, vérifiez que le montage de certificats pour `/opt/tls` est aussi lisible par `10001:10001`.
- Si l'alignement des propriétaires sur l'hôte n'est pas pratique, exécutez le service `rustfs` avec `user: "<host-uid>:<host-gid>"`.
- `docker-compose-simple.yml` inclut un service `volume-permission-helper` pour les volumes nommés. Pour les bind-mounts hôte, `docker-compose-simple.yml` suppose que vous prépariez les chemins à l'avance.

De même, vous pouvez exécuter la commande avec podman :

```bash
podman compose -f docker-compose-simple.yml up -d
```

Démarrage rapide des notifications webhook (Docker) :

```bash
docker run -d --name rustfs -p 9000:9000 \
  -e RUSTFS_NOTIFY_ENABLE=true \
  -e RUSTFS_NOTIFY_WEBHOOK_ENABLE_PRIMARY=on \
  -e RUSTFS_NOTIFY_WEBHOOK_ENDPOINT_PRIMARY=http://<host-ip>:3020/webhook \
  -e RUSTFS_NOTIFY_WEBHOOK_QUEUE_DIR_PRIMARY=/tmp/rustfs-events \
  -e RUSTFS_OUTBOUND_ALLOW_ORIGINS=http://<host-ip>:3020 \
  rustfs/rustfs:latest
```

Notes :
- `RUSTFS_NOTIFY_ENABLE=true` active l'interrupteur global du module de notification.
- Pour l'ARN `arn:rustfs:sqs::primary:webhook`, utilisez les variables d'environnement d'instance avec `_PRIMARY`.
- Si le répertoire de file d'attente est omis, l'image officielle mappe `/opt/rustfs/events` dans le volume persistant `/data` afin que l'utilisateur d'exécution puisse y écrire et que les événements en attente survivent à la recréation du conteneur. Remplacez `queue_dir` pour une autre architecture de déploiement, ou définissez `RUSTFS_TARGET_STORE_DIR` pour déplacer toutes les files par défaut ; sous Windows natif, le chemin par défaut est `%ProgramData%\RustFS`. Voir [Target queue storage](docs/operations/target-queue-storage.md).
- `RUSTFS_NOTIFY_WEBHOOK_SKIP_TLS_VERIFY_PRIMARY` vaut `false` par défaut ; l'activer désactive la vérification du certificat TLS du webhook, expose aux attaques MITM et émet un avertissement au démarrage. Préférez `RUSTFS_NOTIFY_WEBHOOK_CLIENT_CA_PRIMARY` pour les autorités de certification privées.
- Depuis `1.0.0-beta.11`, les points de terminaison webhook sur réseaux privés ou de conteneurs (`Docker Compose service names`, `host.docker.internal`, adresses RFC 1918) sont bloqués sauf si leur origine exacte `scheme://host:port` figure dans `RUSTFS_OUTBOUND_ALLOW_ORIGINS` (uniquement l'origine, sans le chemin). Voir [Politique de connexion sortante](docs/operations/outbound-connection-policy.md).

**REMARQUE** : Nous recommandons de vérifier le fichier `docker-compose.yml` avant exécution. Il définit plusieurs services dont Grafana, Prometheus et Jaeger, utiles pour l'observabilité de RustFS. Si vous souhaitez démarrer des conteneurs Redis ou Nginx, spécifiez les profils correspondants.

### 3\. Compiler depuis les sources (Option 3) – Utilisateurs avancés

Pour les développeurs souhaitant construire des images Docker RustFS depuis les sources avec prise en charge multi-architecture :

```bash
# Build multi-architecture images locally
./docker-buildx.sh

# Build a single-platform image locally
./docker-buildx.sh -p linux/amd64

# Build and push to registry
./docker-buildx.sh --push

# Build specific version
./docker-buildx.sh --release 1.0.5 --push

# Build for custom registry
./docker-buildx.sh --registry your-registry.com --namespace yourname --push
```

Le script `docker-buildx.sh` prend en charge :

- **Builds multi-architecture** : `linux/amd64`, `linux/arm64`
- **Détection automatique de version** : Utilise les tags Git ou les hashes de commit
- **Flexibilité des registres** : Compatible avec Docker Hub, GitHub Container Registry, etc.
- **Optimisation du build** : Inclut la mise en cache et les compilations parallèles

Vous pouvez aussi utiliser des cibles Make pour plus de commodité :

```bash
make docker-buildx                    # Build locally
make docker-buildx-push               # Build and push
make docker-buildx-version VERSION=1.0.5  # Build specific version
make help-docker                      # Show all Docker-related commands
```

> **Attention (compilation croisée sous macOS)** : macOS maintient la valeur par défaut de `ulimit -n` à 256, ce qui peut faire échouer `cargo zigbuild` ou `./build-rustfs.sh --platform ...` avec `ProcessFdQuotaExceeded` lors du ciblage Linux. Le script tente d'augmenter la limite automatiquement, mais si l'avertissement persiste, exécutez `ulimit -n 4096` (ou plus) dans votre shell avant de compiler.

### 4\. Déployer avec Helm Chart (Option 4) – Cloud Native

Suivez les instructions du [Helm Chart README](https://charts.rustfs.com/) pour installer RustFS sur un cluster Kubernetes.

Pour la cadence du scanner, les budgets de cycle, la fréquence bitrot, l'état des transitions de cycle de vie et le réglage CPU en veille en mono-nœud mono-disque, consultez [Scanner Runtime Controls](docs/operations/scanner-runtime-controls.md). Pour une validation reproductible de charge scanner, consultez [Scanner Benchmark Runbook](docs/operations/scanner-benchmark-runbook.md). Pour les paramètres de timeout disque sur stockage lent — y compris le budget de blocage de parcours régissant `ListObjects` sur de grands préfixes — consultez [Drive Timeout Tuning](docs/operations/drive-timeout-tuning.md).

### 5\. Nix Flake (Option 5)

Si vous utilisez [Nix avec les flakes activés](https://nixos.wiki/wiki/Flakes#Enable_flakes) :

```bash
# Run directly without installing
nix run github:rustfs/rustfs

# Build the binary
nix build github:rustfs/rustfs
./result/bin/rustfs --help

# Or from a local checkout
nix build
nix run
```

Le flake exporte également un module NixOS et le client RustFS `rc`. Le module du flake remplace le module RustFS intégré à NixOS lorsque les deux sont disponibles.

Fournissez les identifiants via des fichiers d'exécution, par exemple avec `sops-nix` ou `agenix`, afin de garder les secrets hors du Nix store.

```nix
imports = [ inputs.rustfs.nixosModules.rustfs ];

services.rustfs = {
  enable = true;
  accessKeyFile = "/run/secrets/rustfs-access-key";
  secretKeyFile = "/run/secrets/rustfs-secret-key";
  volumes = [ "/var/lib/rustfs" ];
};
```

Installez le client compatible S3 avec `nix profile install github:rustfs/rustfs#rustfs-client` (l'exécutable s'appelle `rc`), ou utilisez `inputs.rustfs.packages.${pkgs.system}.rustfs-client` dans une configuration système.

### 6\. X-CMD (Option 6)

Si vous utilisez [x-cmd](https://www.x-cmd.com/install/rustfs) :

```bash
# Run directly without installing
x rustfs

# Download the binary and install it to the global environment
x env use rustfs
rustfs --help
```

### 7\. Docker Swarm avec le chart SwarmCLI (Option 7)

Suivez le [guide du chart SwarmCLI](https://docs.rustfs.com/en/installation/cloud-native/swarmcli-chart) pour exécuter RustFS sur Docker Swarm, en service mono-nœud ou en cluster distribué avec erasure coding et un pair par nœud, grâce au [chart open source `rustfs` de SwarmCLI](https://github.com/Eldara-Tech/swarmcli-charts/tree/main/charts/rustfs). Le chart conserve les identifiants root dans Docker secrets et refuse les clés par défaut `rustfsadmin`, gère mises à niveau et retours arrière sous forme de versions, et peut exposer l'API S3 en HTTPS via Traefik. Sa console reste désactivée jusqu'à ce que vous l'activiez. Le chart et [SwarmCLI](https://github.com/Eldara-Tech/swarmcli) sont maintenus par Eldara Tech et non par le projet RustFS.

---

### Accéder à RustFS

1. **Ouvrez la Console** à l'adresse `http://127.0.0.1:9001/rustfs/console/` pour les exemples de conteneurs locaux ci-dessus. Pour les autres déploiements, utilisez l'URL de gestion configurée.
    - Identifiants par défaut : `rustfsadmin` / `rustfsadmin`
2. **Créer un bucket** : Utilisez la console pour créer un nouveau bucket pour vos objets.
3. **Envoyer des objets** : Vous pouvez téléverser des fichiers directement depuis la console ou utiliser des API/clients compatibles S3 pour interagir avec votre instance RustFS.

**REMARQUE** : Pour accéder à l'instance RustFS en `https`, consultez la [documentation de configuration TLS](https://docs.rustfs.com/integration/tls-configured).

### OIDC Roles Claim (Microsoft Entra ID)

RustFS prend en charge le mappage d'un claim OIDC contenant des valeurs de rôles dans le pipeline d'autorisation existant. Le paramètre `roles_claim` est **facultatif** : lorsqu'il n'est pas défini ou est vide, seul le claim `groups` participe à l'autorisation (comme dans les anciennes versions de RustFS). Pour les rôles d'application Microsoft Entra ID, définissez `roles_claim=roles` afin que les contrôles d'administrateur de console et les politiques IAM de bucket puissent évaluer ces rôles.

Exemple de configuration d'environnement (claim de rôles activable) :

```bash
RUSTFS_IDENTITY_OPENID_ENABLE=on
RUSTFS_IDENTITY_OPENID_CONFIG_URL="https://login.microsoftonline.com/<tenant-id>/v2.0/.well-known/openid-configuration"
RUSTFS_IDENTITY_OPENID_CLIENT_ID="<client-id>"
RUSTFS_IDENTITY_OPENID_CLIENT_SECRET="<client-secret>"
RUSTFS_IDENTITY_OPENID_SCOPES="openid,profile,email"
RUSTFS_IDENTITY_OPENID_GROUPS_CLAIM="groups"
RUSTFS_IDENTITY_OPENID_ROLES_CLAIM="roles"
```

Exemple de condition de politique (évalue directement les rôles d'application avec `jwt:roles` ; lorsque `roles_claim` est configuré, RustFS fusionne également ces valeurs dans `jwt:groups` pour assurer la rétrocompatibilité avec les politiques existantes) :

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["admin:*"],
      "Resource": ["arn:aws:s3:::*"],
      "Condition": {
        "ForAnyValue:StringEquals": {
          "jwt:roles": ["RustFS.ConsoleAdmin"]
        }
      }
    }
  ]
}
```

## Documentation

Pour une documentation détaillée — options de configuration, références API et usages avancés — consultez notre [Documentation](https://docs.rustfs.com).

## Obtenir de l'aide

Si vous avez des questions ou besoin d'assistance :

- Consultez la [FAQ](https://github.com/rustfs/rustfs/discussions/categories/q-a) pour les questions et solutions courantes.
- Rejoignez nos [GitHub Discussions](https://github.com/rustfs/rustfs/discussions) pour poser vos questions et partager votre expérience.
- Ouvrez un ticket sur [GitHub Issues](https://github.com/rustfs/rustfs/issues) pour signaler un bug ou proposer une fonctionnalité.

## Liens

- [Documentation](https://docs.rustfs.com) - Le manuel à lire
- [Changelog](https://github.com/rustfs/rustfs/releases) - Ce que nous avons modifié et corrigé
- [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA) - Discutez avec la communauté RustFS

## Contact

- **Bugs** : [GitHub Issues](https://github.com/rustfs/rustfs/issues)
- **Entreprises** : [hello@rustfs.com](mailto:hello@rustfs.com)
- **Recrutement** : [jobs@rustfs.com](mailto:jobs@rustfs.com)
- **Canal Slack** : [Slack](https://join.slack.com/t/rustfs-community/shared_invite/zt-4m8x639ra-Kwby7yhTHnKI9XDqVkokdA)
- **Contribuer** : [CONTRIBUTING.md](CONTRIBUTING.md)

## Contributeurs

RustFS est un projet porté par la communauté et nous apprécions toutes les contributions. Consultez la page des [Contributeurs](https://github.com/rustfs/rustfs/graphs/contributors) pour découvrir toutes les personnes qui ont contribué à améliorer RustFS.

<a href="https://github.com/rustfs/rustfs/graphs/contributors">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/contributors-light.svg" alt="Contributeurs RustFS">
</picture>
</a>

## Historique des étoiles

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-dark.svg">
  <img src="https://raw.githubusercontent.com/rustfs/rustfs/star-history/star-history-light.svg" alt="Graphique d'historique des étoiles RustFS">
</picture>

## Licence

[Apache 2.0](https://opensource.org/licenses/Apache-2.0)

**RustFS** est une marque de RustFS, Inc. Toutes les autres marques appartiennent à leurs propriétaires respectifs.
