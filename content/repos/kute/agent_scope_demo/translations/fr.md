<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/agent_scope_demo) | 
[English](https://zdoc.app/en/kute/agent_scope_demo) | 
[Español](https://zdoc.app/es/kute/agent_scope_demo) | 
[Français](https://zdoc.app/fr/kute/agent_scope_demo) | 
[日本語](https://zdoc.app/ja/kute/agent_scope_demo) | 
[한국어](https://zdoc.app/ko/kute/agent_scope_demo) | 
[Português](https://zdoc.app/pt/kute/agent_scope_demo) | 
[Русский](https://zdoc.app/ru/kute/agent_scope_demo)

# agent_scope_demo

Squelette de base d'agent fondé sur **AgentScope Java 2.0.5** et **Spring Boot 3.1.12**, couvrant les composants cœur et les capacités Harness.
L'assemblage de l'agent s'appuie principalement sur la Builder API de la documentation officielle d'AgentScope 2.0.5, tandis que Spring assure le binding de configuration et la gestion du cycle de vie des Beans.
Il embarque une page de chat et une console d'administration sans étape de build (suivant automatiquement le thème clair / sombre du système), prenant en charge le dialogue en streaming, le processus de raisonnement, les appels d'outils, la confirmation HITL, l'envoi de pièces jointes et 6 niveaux de permissions ; le backend fournit une Run API asynchrone + SSE, une file Kafka, le basculement à chaud de la configuration de modèle et la montée en charge multi-nœuds.

Le projet est structuré en deux couches selon les responsabilités, **sans mélanger les capacités du squelette et l'initialisation de démonstration** :

- `org.example.scaffold.*` : Couche squelette. Elle regroupe l'assemblage de l'agent (binding de configuration, modèles, outils, middleware, permissions, stockage d'état, `HarnessAgent`), la persistance en base de données, l'élagage d'AgentState et les hooks de préparation d'espace de travail ; les outils et middlewares fournis sont des implémentations d'exemple du squelette à remplacer selon vos besoins métier et ne relèvent pas de l'initialisation de démonstration.
- `org.example.demo.*` : Initialisation et exécution de démonstration. Ne contient que les données/flux d'initialisation nécessaires pour faire tourner l'exemple et les pilotes de démo : copie du modèle d'espace de travail d'exemple (`DemoWorkspaceInitializer`), modèle de permissions par défaut (`DemoPermissionConfiguration` / `DemoPermissionPolicy`), lanceur de démo (`AgentDemoRunner`) et démo de canal (`ChannelDemo`). En production, ces espaces de travail et politiques de permissions doivent être préconfigurés (ou poussés via le déploiement / centre de configuration), et ce package peut être supprimé directement.

## Sommaire

- [Aperçu de l'interface](#界面预览)
- [Documentation](#文档)
- [Exécution](#运行)
  - [0. Dépendances externes et initialisation de la base de données (obligatoire avant le premier démarrage)](#0-外部依赖与数据库初始化首次启动前必须执行)
  - [1. Configuration du modèle](#1-配置模型)
  - [2. Démarrage](#2-启动)
  - [3. Run API asynchrone et SSE](#3-异步-run-api-与-sse)
  - [4. Page de chat](#4-聊天页面)
  - [5. Console d'administration](#5-管理后台)
  - [6. Capacités d'extension et configuration de production](#6-扩展能力与生产化配置)
- [Structure des répertoires](#目录结构)
- [Correspondance composants et code](#组件与代码映射)
- [Gestion par Spring](#spring-管理方式)
- [Persistance en base de données (SQLite par défaut, multi-SGBD)](#数据库持久化默认-sqlite支持多数据库)
- [Notes](#说明)

## Aperçu de l'interface

La page de chat et la console d'administration partagent le même langage de design, suivent automatiquement le thème clair / sombre du système et sont empaquetées directement avec l'application sans build frontend.

| Page de chat (bureau clair) | Page de chat (bureau sombre) |
| - | - |
| ![Page de chat (bureau clair)](docs/images/chat-light-desktop.jpg) | ![Page de chat (bureau sombre)](docs/images/chat-dark-desktop.jpg) |

| Connexion console d'administration (clair) | Configuration de modèle admin (sombre) |
| - | - |
| ![Connexion console d'administration (clair)](docs/images/admin-login-light.jpg) | ![Configuration de modèle admin (sombre)](docs/images/admin-model-dark.jpg) |

Page de chat mobile :

<img src="docs/images/chat-light-mobile.jpg" alt="Page de chat (mobile)" width="320" />

## Documentation

| Document | Contenu |
| - | - |
| [docs/脚手架说明文档.md](docs/脚手架说明文档.md) | Documentation complète d'architecture par couches et modules : rôle de chaque composant, chaîne d'appels et problèmes résolus, avec analyse du code source et diagrammes d'architecture/séquence/machine à états, modèles de données, checklist de stabilité et sécurité, points d'extension et recommandations de production |
| [docs/本地测试与二次开发指南.md](docs/本地测试与二次开发指南.md) | Préparation de l'environnement local, initialisation de la base de données, quatre modes de démarrage, vérification des API et pages, tests automatisés et guide de dépannage ; étapes de développement secondaire (ajout d'outils/middleware/sous-agents/fournisseurs de modèles/endpoints/tables, authentification personnalisée, remplacement de la file et du journal d'événements, personnalisation des permissions et de l'espace de travail) et checklist avant commit |

## Exécution

Prérequis : **JDK 17+** (version minimale requise par AgentScope Java 2.0.5).

> Attention : **Maven lui-même doit s'exécuter sous JDK 17+** (pas uniquement la cible de compilation). Si `JAVA_HOME` pointe vers JDK 8 dans le terminal,
> le chargement de `spring-boot-maven-plugin:3.1.12` (class file version 61) échouera immédiatement :
> `UnsupportedClassVersionError: ... this version of the Java Runtime only recognizes class file versions up to 52.0`.
> En environnement multi-JDK, utilisez `scripts/dev-up.sh` (qui bascule explicitement sur JDK 17),
> ou précisez-le manuellement : `JAVA_HOME=$(/usr/libexec/java_home -v 17) mvn -q -pl starter spring-boot:run`.

### 0. Dépendances externes et initialisation de la base de données (obligatoire avant le premier démarrage)

L'ordre de démarrage local est fixe : **initialiser / vérifier la base SQLite → démarrer Kafka et attendre la réussite du healthcheck → démarrer l'application**.
Au démarrage, l'application **ne crée pas les tables automatiquement**, elle vérifie uniquement leur présence ; en cas de table manquante, elle échoue rapidement en invitant à exécuter le script d'initialisation.
Kafka est l'implémentation par défaut de la file de commandes et du journal d'événements (`demo.run.queue=kafka`, `demo.run.event-log=kafka`) ; si Kafka n'est pas lancé, l'application peut démarrer, mais la création d'un run renverra `503 RUNTIME_UNAVAILABLE`.

#### 0.1 Initialisation et sauvegarde de la base de données

Les instructions de création de tables sont maintenues séparément dans `starter/src/main/resources/db/` ; choisissez le fichier adapté à votre SGBD (scripts réexécutables) :

```bash
# 默认 SQLite（目录不存在时先创建）
mkdir -p .agentscope
sqlite3 .agentscope/agentscope.db < starter/src/main/resources/db/schema-sqlite.sql

# 其他数据库示例（当前仓库提供 MySQL / MariaDB 脚本）：
# mysql -h 127.0.0.1 -u root -p agent_demo < starter/src/main/resources/db/schema-mysql.sql
```

| Script | Base de données cible |
| - | - |
| `db/schema-sqlite.sql` | SQLite (par défaut) |
| `db/schema-mysql.sql` | MySQL / MariaDB |

Le script d'initialisation crée 9 tables : état de session `agentscope_sessions`, permissions `agentscope_permission_state`, configuration de modèle `agentscope_model_config`, exécutions `agent_run`, messages `conversation_message`, les tables d'administration `agentscope_admin_config` (surcharges à l'exécution), `agentscope_custom_tool` (outils HTTP personnalisés) et `agentscope_custom_skill` (compétences personnalisées), ainsi que les métadonnées des pièces jointes `agentscope_attachment` (les octets ne sont pas stockés en base).

> Mise à niveau d'une ancienne base : réexécutez le script une fois pour ajouter les 3 tables d'administration (toutes utilisent `CREATE TABLE IF NOT EXISTS` et sont idempotentes).
> La colonne de niveau de permission `agentscope_permission_state.chat_level` est une **nouvelle colonne** que le script n'ajoute pas aux tables existantes ; sur une ancienne base, exécutez manuellement une fois :
> `ALTER TABLE agentscope_permission_state ADD COLUMN chat_level VARCHAR(16);` (sans cette colonne, l'application démarre et les règles restent actives, mais le niveau choisi n'est pas mémorisé).

Le fichier SQLite par défaut est `.agentscope/agentscope.db` (ignoré par Git, non commité). Pour la sauvegarde, privilégiez la commande de sauvegarde en ligne SQLite plutôt qu'une copie directe d'un fichier en cours d'écriture :

```bash
mkdir -p .agentscope/backups
sqlite3 .agentscope/agentscope.db ".backup '.agentscope/backups/agentscope-$(date +%Y%m%d-%H%M%S).db'"

# 恢复：停止应用与 Kafka 消费后，用备份文件替换数据库并重启
# cp .agentscope/backups/agentscope-YYYYMMDD-HHMMSS.db .agentscope/agentscope.db
```

> En multi-instances sur base partagée, un fichier SQLite local ne convient qu'à la validation sur une seule machine ; pour du multi-hôtes, basculez vers MySQL / PostgreSQL selon « Persistance en base de données → Basculer vers une autre base de données ».

#### 0.2 Démarrer Kafka avec Docker Compose (développement local uniquement)

La racine du dépôt fournit `docker-compose.yml` qui démarre uniquement un nœud Kafka unique via Docker Compose (mode KRaft, sans ZooKeeper), avec healthcheck et persistance sur volume nommé ; la base reste SQLite local et n'est pas lancée par Compose.

```bash
# 首次准备本地环境文件（.env 已忽略，不提交）
cp .env.example .env

# 方式一：脚本按顺序执行 docker compose up -d --wait 等待 Kafka 健康，再以 docker profile 启动应用
./scripts/dev-up.sh

# 方式二：手动分步执行
docker compose up -d --wait
mvn -q -pl starter spring-boot:run -Dspring-boot.run.profiles=docker

# 停止 Kafka（保留数据卷）；需要清理本地 Kafka 数据时追加 -v
docker compose down
```

- `.env` ne contient que des valeurs locales non sensibles par défaut (ports, nom du conteneur, configuration des Topics, etc.) ; les identifiants Kafka SASL/SSL doivent être injectés uniquement via variables d'environnement, un `.env` non commité ou un gestionnaire de secrets, et jamais enregistrés dans le dépôt.
- `application-docker.yml` ne surcharge que `spring.kafka.bootstrap-servers` (`localhost:9092` par défaut) et `demo.run.role=all`, sans modifier la source de données SQLite.
- Compose est réservé au développement et à la validation locale ; un broker unique avec facteur de réplication 1 ne convient pas à la production. Voir « Précautions de déploiement Kafka en production » ci-dessous.

### 1. Configuration du modèle

La configuration de modèle adopte une approche en couches **base de données en priorité + repli sur la configuration Spring** :

- Si la table `agentscope_model_config` contient une configuration par défaut activée (`id=1, enabled=1`), elle est prioritaire ;
  les champs vides parmi `provider` / `model_name` / `base_url` / `api_key_encrypted` / `stream` héritent champ par champ de `demo.model.*`.
- En l'absence d'enregistrement ou si celui-ci est désactivé, la configuration retombe intégralement sur `demo.model.*`.
- Au démarrage, `ModelConfigService` charge la configuration et initialise le modèle ; en cas de table manquante, de configuration invalide ou d'échec de déchiffrement, l'application échoue rapidement.
- Si aucune source ne fournit de clé API utilisable, l'application démarre tout de même et le Runner affiche une cartographie des composants en mode hors ligne.

#### 1.1 Repli de configuration Spring (`demo.model.*`)

Propriétés Spring avec le préfixe `demo.model` ; l'application peut démarrer sans clé API et afficher la description des composants hors ligne :

```bash
# 本地敏感配置（api-key / base-url / 模型名等）放在 starter/src/main/resources/application-local.yml，
# 该文件已加入 .gitignore，不会提交到 Git；可参考同目录 application.yml 中的 demo.model 结构。
export DASHSCOPE_API_KEY=sk-xxxx
# 也可使用 Spring 宽松绑定的环境变量（优先级高于 application.yml）：
# export DEMO_MODEL_API_KEY=sk-xxxx
# 或在 application-local.yml 中配置（默认激活 local profile）：
#   demo:
#     model:
#       provider: dashscope            # 可选：dashscope（阿里云百炼）/ openai（OpenAI 及兼容网关）
#       api-key: sk-xxxx
#       model-name: qwen-plus
#       base-url: https://dashscope.aliyuncs.com/compatible-mode/v1
#       stream: true
# 也可用命令行参数覆盖：--demo.model.api-key=sk-xxxx

# 使用 OpenAI 或 OpenAI 兼容网关（DeepSeek / 企业内网网关 / vLLM 等）：
#   demo:
#     model:
#       provider: openai
#       api-key: sk-xxxx
#       base-url: https://api.openai.com/v1   # 兼容网关地址，provider=openai 时必填
#       model-name: gpt-4.1-mini
#       stream: true
```

#### 1.2 Configuration en base et chiffrement de la clé API

La table `agentscope_model_config` ne conserve qu'une seule configuration par défaut. La clé API est chiffrée en AES-256-GCM avec le préfixe `ENC1:` dans `api_key_encrypted`, jamais en clair. La phrase secrète maître et le sel sont injectés par variables d'environnement (ne les commitez pas) :

```bash
# password 至少 16 个字符；salt 为至少 16 位的偶数长度十六进制字符串
export AGENTSCOPE_MODEL_CRYPTO_PASSWORD='your-master-password-16+'
export AGENTSCOPE_MODEL_CRYPTO_SALT='0123456789abcdef0123456789abcdef'
```

- Écriture / mise à jour : injectez `ModelConfigService` et appelez `saveConfig(ModelConfigInput)` ; la clé API est chiffrée avant insertion.
  Si aucune nouvelle clé n'est fournie, le texte chiffré existant est conservé ; `clearApiKey=true` efface le texte chiffré pour hériter de `demo.model.api-key`.
- Rafraîchissement à chaud : après modification directe en base, appelez `ModelConfigService#refresh()` ; le modèle actif n'est remplacé atomiquement qu'après validation de la nouvelle configuration et construction réussie du modèle ; en cas d'échec, l'ancien modèle est conservé et une erreur est journalisée.
- Repli : `ModelConfigService#clearConfig()` supprime la configuration en base et revient à `demo.model.*`.
- Aucun test de connectivité distante au modèle n'est imposé au démarrage afin d'éviter qu'une latence ou panne du fournisseur ne bloque le lancement de l'application.

#### 1.3 API HTTP d'administration

Au démarrage, le service écoute par défaut sur le port `8081` (surchargeable via `SERVER_PORT` ou `server.port`) et expose les endpoints de gestion du modèle :

| Méthode | Chemin | Description |
| - | - | - |
| `GET` | `/api/model/config` | Consulte la configuration active (la clé API n'est renvoyée que sous forme de résumé masqué) |
| `PUT` | `/api/model/config` | Enregistre / met à jour la configuration par défaut en base et bascule immédiatement à chaud |
| `DELETE` | `/api/model/config` | Supprime la configuration en base et revient à `demo.model.*` |
| `POST` | `/api/model/config/refresh` | Relit la base de données et rafraîchit atomiquement le modèle |

```bash
# 查询当前配置
curl http://localhost:8081/api/model/config

# 更新配置：apiKey 明文仅出现在请求中，服务端加密为 ENC1: 密文后入库
curl -X PUT http://localhost:8081/api/model/config \
  -H 'Content-Type: application/json' \
  -d '{"provider":"openai","modelName":"gpt-4.1-mini","baseUrl":"https://api.openai.com/v1",
       "apiKey":"sk-xxxxxx","stream":true,"enabled":true,"updatedBy":"admin"}'

# 外部直接改库后刷新
curl -X POST http://localhost:8081/api/model/config/refresh

# 清除数据库配置并回退 demo.model.*
curl -X DELETE http://localhost:8081/api/model/config
```

- Laisser la clé API vide sans passer `clearApiKey` conserve le texte chiffré existant ; passer `"clearApiKey": true` efface le texte chiffré et revient à hériter de `demo.model.api-key`.
- Un paramètre invalide renvoie `400`, une erreur d'état serveur (clé de chiffrement absente, échec de persistance) renvoie `500`, avec un format d'erreur uniforme :
  `{"code":"...","message":"...","traceId":"..."}`.
- Par défaut (authentification désactivée), cette interface n'est pas protégée et ne sert qu'à l'administration interne ou aux tests locaux ; en production, activez l'authentification et ajoutez une protection au niveau passerelle ou couche sécurité.

```java
// 示例：管理端 / CLI 注入 ModelConfigService 后保存配置并热刷新
modelConfigService.saveConfig(new ModelConfigInput(
        "openai", "gpt-4.1-mini", "https://api.openai.com/v1",
        "sk-xxxxxx", false, true, true, "admin"));

// 外部直接改库后手动刷新
modelConfigService.refresh();
```

#### 1.4 `/refresh` multi-nœuds et adaptation MQ

L'implémentation actuelle ne rafraîchit que le nœud qui reçoit la requête HTTP. La base partagée détient la source de vérité mais ne notifie pas activement les autres nœuds ;
`Model` réside uniquement dans le cache local de chaque nœud et ne doit pas être sérialisé via Redis ou un MQ.

En production, le schéma recommandé est **« écriture en base + message de changement de configuration + rafraîchissement local sur chaque nœud »** :

1. Une fois l'écriture en base terminée, le nœud émetteur publie un événement léger tel que `agentscope-model-config-changed` ;
   cet événement ne doit contenir que `eventId`, `configId` et `occurredAt`, jamais la clé API, le texte chiffré ni l'objet `Model`.
2. Chaque nœud applicatif consomme l'événement et appelle son propre `ModelConfigService#refresh()`, relit la dernière configuration en base,
   puis laisse `ModelProvider` réutiliser ou créer son `Model` local.
3. Les messages dupliqués sont idempotents : le consommateur relit toujours la dernière valeur en base plutôt que d'appliquer le contenu du message ; en cas d'échec, l'ancien modèle est préservé
   et la couche adaptateur MQ gère les nouvelles tentatives, les alertes et la file de lettres mortes.
4. Le nœud émetteur peut effectuer son basculement à chaud localement avant de diffuser l'événement ; les échecs d'émission doivent être journalisés et compensés,
   avec un rafraîchissement périodique basse fréquence en filet de sécurité pour éviter qu'un nœud ne reste bloqué sur une ancienne configuration.

Lors de l'intégration, faites dépendre la couche applicative uniquement d'un « éditeur de changement de configuration » et d'un « gestionnaire d'événement de changement », en isolant le MQ concret dans un adaptateur ;
ainsi l'implémentation locale et les MQ de production (RocketMQ / Kafka / RabbitMQ, etc.) restent interchangeables sans toucher à la logique de création ni de cache de modèle.

Pour les tests locaux, choisissez selon votre objectif :

- **Valider uniquement le flux publication / consommation (JVM unique)** : utilisez directement `ApplicationEventPublisher` + `@EventListener` de Spring,
  sans middleware supplémentaire ; ce n'est pas un MQ inter-processus et cela ne valide pas la notification multi-nœuds.
- **Valider deux nœuds applicatifs (inter-processus)** : une solution simple consiste à lancer un Redis Pub/Sub local, par exemple
  `docker run --rm --name agentscope-redis -p 6379:6379 redis:7-alpine`, puis démarrer deux instances sur des
  `SERVER_PORT` différents. Redis Pub/Sub ne persiste pas les messages mais convient pour tester les notifications de rafraîchissement de cache ; au démarrage, chaque nœud lit déjà
  la dernière configuration en base. Si la non-perte de messages est requise, utilisez un MQ persistant avec reprise sur erreur et conservez le rafraîchissement périodique de secours.

### 2. Démarrage

```bash
# 服务模式（默认）：只提供 HTTP API、聊天页面与 Worker 执行链路，启动后不执行任何演示
mvn -q -pl starter spring-boot:run

# 引导式自动演示（需显式开启 demo.runner.enabled）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments=--demo.runner.enabled=true

# 交互对话模式（支持 /state /plan /perm /clear /exit）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --chat"

# Docker 沙箱模式（需要本机 Docker 可用）
mvn -q -pl starter spring-boot:run -Dspring-boot.run.arguments="--demo.runner.enabled=true --demo.agent.sandbox-enabled=true"
```

En environnement multi-JDK, utilisez `scripts/dev-up.sh` : le script bascule automatiquement sur JDK 17 (`/usr/libexec/java_home -v 17`),
lance `docker compose up -d --wait` pour démarrer Kafka et vérifier son état de santé, puis démarre l'application avec le profil `local`.

```bash
scripts/dev-up.sh
```

Le lanceur de démonstration en ligne de commande `AgentDemoRunner` (ainsi que le `HarnessAgent` persistant de démonstration) est contrôlé par `demo.runner.enabled` et **désactivé par défaut** (`DEMO_RUNNER_ENABLED=false`) : lorsqu'il est désactivé, ces deux Beans ne sont pas enregistrés et aucun modèle n'est appelé automatiquement au démarrage ;
activez-le avec `--demo.runner.enabled=true` ou la variable d'environnement `DEMO_RUNNER_ENABLED=true`.

Toute propriété sous `demo.agent.*` peut être surchargée par variable d'environnement ou argument en ligne de commande ; voir les définitions dans
`starter/src/main/resources/application.yml` et `AgentProperties`. Le profil `local` est actif par défaut et modifiable via
`--spring.profiles.active=xxx` ou `SPRING_PROFILES_ACTIVE` ; les paramètres locaux sensibles se placent dans
`starter/src/main/resources/application-local.yml` (ignoré par Git, non commité).

Une fois le service démarré, ouvrez <http://localhost:8081/chat> (la racine `/` redirige automatiquement) pour accéder à la page de chat intégrée ;
voir « 4. Page de chat » ci-dessous pour les détails.

### 3. Run API asynchrone et SSE

WebFlux fournit une Run API pour les tâches longues : `POST` crée un run et renvoie immédiatement `runId + streamUrl` ; le Worker consomme la file de commandes Kafka et
pilote `AgentRuntime` via bail (lease)/CAS en base ; SSE rejoue et suit en direct (`tail`) le journal d'événements Kafka par `{partition}:{offset}`,
puis les messages finaux et l'état du run sont persistés dans SQLite. Par défaut `demo.run.role=all` (API + Worker), séparable en `api` et `worker` en déploiement multi-instances.

#### 3.1 Endpoints REST

| Méthode | Chemin | Description | Statut de succès |
| - | - | - | - |
| `POST` | `/api/chat/runs` | Crée un run (rejeu de clé d'idempotence renvoie le run existant) | Création `202` ; hit idempotent `200` |
| `GET` | `/api/chat/runs/{runId}` | Consulte l'état du run, le code/message d'erreur sûr, la consommation et la référence au message de sortie | `200` |
| `GET` | `/api/chat/runs/{runId}/stream` | Abonnement SSE / reprise après déconnexion | `200 text/event-stream` |
| `POST` | `/api/chat/runs/{runId}/cancel` | Annulation explicite du run (idempotente) | En file annulé directement / déjà terminal `200` ; en cours accepté `202` |
| `GET` | `/api/chat/sessions/{sessionId}/messages` | Pagination par curseur de l'historique (`before={createdAt}:{messageId}`, `limit=1..100`, 20 par défaut) | `200` |
| `GET` | `/api/chat/sessions` | Liste paginée des sessions (`limit=1..100` par défaut 50, `offset` non négatif par défaut 0), triée par activité récente décroissante | `200` |
| `POST` | `/api/chat/sessions` | Alloue un nouvel identifiant de session (persisté en base lors de la création du premier run) | `201` |
| `DELETE` | `/api/chat/sessions/{sessionId}` | Supprime la session et ses messages ; `404` si inexistante ou d'un autre utilisateur, `409` si un run actif subsiste | `204` |
| `POST` | `/api/chat/attachments` | Téléverse une pièce jointe (multipart, champ `file` ; `?sessionId=` optionnel) et renvoie sa référence | `201` |
| `GET` | `/api/chat/attachments/{attachmentId}` | Lit les octets de la pièce jointe (images inline pour vignettes et historique) | `200` |
| `DELETE` | `/api/chat/attachments/{attachmentId}` | Supprime une pièce jointe pas encore envoyée | `204` |
| `GET` | `/api/chat/sessions/{sessionId}/pending-confirmations` | Liste les appels d'outils en attente de confirmation humaine (permission ASK) dans la session | `200` |
| `GET` | `/api/chat/sessions/{sessionId}/permission-level` | Consulte le niveau de permission courant de la session et tous les niveaux disponibles | `200` |
| `PUT` | `/api/chat/sessions/{sessionId}/permission-level` | Change le niveau de permission de la session (`ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full`, persisté par session, effectif au prochain run) | `200` |
| `GET` | `/api/me` | Identifiant de l'utilisateur courant, rôle et état d'authentification | `200` |
| `GET` | `/chat` | Entrée de la page de chat (`/` redirige vers `/chat`) | `200 text/html` |

Exemples de requête et de réponse pour la création d'un run :

```bash
curl -X POST http://localhost:8081/api/chat/runs \
  -H 'Content-Type: application/json' \
  -H 'X-API-Key: <api-key>' \
  -d '{"sessionId":"s-1","input":"请帮我总结这份文档","idempotencyKey":"idem-001"}'
```

```json
{
  "runId": "9ecce715-2415-48dc-aab3-daad5fab22a6",
  "sessionId": "s-1",
  "status": "QUEUED",
  "streamUrl": "/api/chat/runs/9ecce715-2415-48dc-aab3-daad5fab22a6/stream",
  "createdAt": 1700000000000
}
```

Conventions et codes d'erreur :

- La clé d'idempotence est unique par `(userId, idempotencyKey)` ; la même clé avec les mêmes `sessionId/input` renvoie le run initial (`200`), tandis qu'une requête différente renvoie `409 IDEMPOTENCY_CONFLICT`.
- Un seul run actif (`QUEUED/RUNNING`) est autorisé par session ; un conflit renvoie `409 RUN_ALREADY_ACTIVE` avec le run actif dans `details.activeRunId` ;
  le dépassement du quota de runs actifs par utilisateur renvoie `429 ACTIVE_RUN_LIMIT_EXCEEDED`, et le dépassement de débit de création renvoie `429 RATE_LIMITED`.
- Une entrée vide, trop longue (`demo.run.max-input-chars`) ou mal formatée renvoie `400 INVALID_ARGUMENT` ; une ressource inexistante ou appartenant à un tiers renvoie uniformément `404 RUN_NOT_FOUND` afin de ne pas divulguer son existence.
- Sémantique d'annulation : `QUEUED` passe directement par CAS à `CANCELLED` avec émission de l'événement terminal ; `RUNNING` positionne `cancel_requested=1`, le Worker le détecte en ≤1s, annule l'exécution, enregistre la sortie partielle non vide produite et passe à `CANCELLED` ; les annulations répétées en état terminal sont idempotentes.
- La commande Kafka est envoyée de manière synchrone après le commit de la transaction DB ; en cas d'échec d'envoi, le run converge vers `FAILED / ENQUEUE_FAILED` et renvoie `503 RUNTIME_UNAVAILABLE`, sans laisser de run bloqué en `QUEUED`.
- Format d'erreur JSON uniforme : `{"code":"...","message":"...","traceId":"...","details":{...}}` (`details` optionnel) ; les endpoints de consultation ne renvoient ni l'entrée utilisateur, ni le corps de sortie du modèle, ni le texte chiffré.

Réponse paginée de l'historique des messages : `{"items":[{"messageId":"...","runId":"...","role":"USER|ASSISTANT","content":"contenu déchiffré","contentType":"text","metadataJson":null,"createdAt":1700000000000}],"nextBefore":"1700000000000:msg-id"}`, triée par date de création décroissante ; `nextBefore=null` indique qu'il n'y a pas de messages plus anciens.

#### 3.2 Contrat d'événements SSE

```text
id:0:1
event:content
data:{"type":"CONTENT","runId":"...","delta":"模型输出增量"}

id:0:2
event:run_completed
data:{"type":"RUN_COMPLETED","runId":"...","status":"COMPLETED","outputMessageId":"..."}

: heartbeat
```

- `id` utilise directement `{partition}:{offset}` de l'enregistrement d'événement (partition déterminée par hachage de `runId`, sans `seq` supplémentaire) ; `event` prend le nom de type sur le fil : `run_started`, `thinking`, `content`, `tool_start`, `tool_end`, `run_completed`, `run_failed`, `run_cancelled` ; `data` contient le JSON `RunEvent`.
- Les deltas consécutifs `content`/`thinking` sont agrégés par le publisher selon `demo.run.event-coalesce-window` et `demo.run.event-coalesce-max-chars` avant écriture dans le journal d'événements ; les autres types sont écrits immédiatement.
- La reprise lit en priorité l'en-tête `Last-Event-ID` avec repli sur le paramètre `?lastEventId=` (`EventSource` natif ne supporte pas les en-têtes personnalisés) ; un curseur mal formé, sur une mauvaise partition ou au-delà du niveau courant renvoie `400 INVALID_EVENT_CURSOR` ; un curseur antérieur au plus ancien offset disponible sur la partition (fenêtre de rétention dépassée) renvoie `410 EVENT_CURSOR_EXPIRED`, même si le run est déjà terminal, et le client doit alors interroger `GET /api/chat/runs/{runId}` ou l'historique plutôt que de manquer silencieusement des événements.
- Sans curseur et run actif : lecture et suivi (`tail`) filtrés par `runId` depuis le plus ancien offset disponible de la partition ; sans curseur et run déjà terminal : émission immédiate d'un événement terminal synthétique au niveau courant sans rejouer les deltas passés.
- Le battement de cœur est une ligne de commentaire SSE `: heartbeat` (sans `id`, non écrite dans le journal et ne mettant pas à jour `Last-Event-ID`), à l'intervalle `demo.run.sse-heartbeat` (15s par défaut, `0` pour désactiver).
- À l'inactivité, le statut en base est vérifié toutes les `demo.run.sse-idle-db-check` (5s par défaut) ; si la base est déjà terminale sans que le flux ait reçu d'événement terminal (couvrant un crash entre le commit DB et l'écriture de l'événement), un événement terminal synthétique est émis puis le flux se ferme.
- Les erreurs avant le début du flux (`400/401/404/410/503`) renvoient du JSON HTTP classique ; une erreur de lecture en cours de flux se traduit par un événement `run_failed` suivi de la fermeture du flux, sans exposer de pile interne. La déconnexion du client annule uniquement l'abonnement et **ne modifie pas l'état du run** ; pour arrêter la génération, il faut appeler l'endpoint d'annulation dédié.

```bash
# 断线续流示例：请求头 Last-Event-ID 优先于 lastEventId 查询参数
curl -N http://localhost:8081/api/chat/runs/<runId>/stream \
  -H 'Accept: text/event-stream' \
  -H 'Last-Event-ID: 0:12' \
  -H 'X-API-Key: <api-key>'
```

#### 3.3 Différences d'authentification entre EventSource et fetch streaming

Lorsque l'authentification est activée (`demo.auth.enabled=true`), `/api/chat/**` est protégé et accepte `Authorization: Bearer <key>` ou `X-API-Key: <key>`. Comme `EventSource` natif **ne permet pas d'en-têtes personnalisés**, deux approches existent :

1. **Recommandé : `fetch` + `ReadableStream` (ou `@microsoft/fetch-event-source`)**, qui transmet à la fois les en-têtes d'authentification et `Last-Event-ID` sans exposer la clé dans l'URL :

```javascript
let lastEventId = null;
async function openStream(runId) {
  const headers = { Accept: 'text/event-stream', 'X-API-Key': '<api-key>' };
  if (lastEventId) headers['Last-Event-ID'] = lastEventId;
  const resp = await fetch(`/api/chat/runs/${runId}/stream`, { headers });
  if (!resp.ok) {
    // 流开始前错误为普通 HTTP JSON（401/404/410 等），按 resp.json() 处理
    throw new Error(`HTTP ${resp.status}`);
  }
  const reader = resp.body.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = '';
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += value;
    let index;
    while ((index = buffer.indexOf('\n\n')) >= 0) {
      const frame = buffer.slice(0, index);
      buffer = buffer.slice(index + 2);
      let event = 'message';
      let data = [];
      for (const line of frame.split('\n')) {
        if (line.startsWith('id:')) lastEventId = line.slice(3).trim();
        else if (line.startsWith('event:')) event = line.slice(6).trim();
        else if (line.startsWith('data:')) data.push(line.slice(5).trim());
        // 以 ':' 开头的心跳注释行直接忽略
      }
      if (data.length) handleEvent(event, JSON.parse(data.join('\n')));
    }
  }
}
openStream(runId).catch(() => setTimeout(() => openStream(runId), 1000));
```

2. **`EventSource` natif** convient uniquement lorsque l'authentification repose sur une passerelle ou un cookie de session ; la reprise se fait via `?lastEventId=0:12` dans l'URL.
   **Ne mettez jamais** de clé API longue durée en paramètre de requête (elle finirait dans les logs proxy/accès et l'historique du navigateur) et ne comptez pas sur des en-têtes `Authorization` personnalisés avec `EventSource`.

#### 3.4 Précautions relatives aux proxys inverses et passerelles

SSE nécessite des connexions longues et une livraison trame par trame ; lors du déploiement, désactivez la mise en tampon et la compression des réponses, et veillez à ce que le timeout de lecture dépasse l'intervalle de heartbeat :

- Les réponses incluent déjà `Cache-Control: no-cache` et `X-Accel-Buffering: no` ; sous Nginx, il reste recommandé de configurer explicitement : `proxy_http_version 1.1; proxy_buffering off; proxy_cache off; gzip off; proxy_read_timeout 3600s;` (`proxy_read_timeout` doit dépasser `demo.run.sse-heartbeat` ainsi que l'intervalle du contrôle DB inactif s'il est activé).
- Sur les passerelles cloud / CDN / répartiteurs de charge, désactivez le buffering, la compression et le cache pour `text/event-stream` ; n'appliquez pas `Content-Encoding: gzip` à SSE.
- Avant qu'un proxy ou une passerelle ne coupe la connexion sur timeout, le client peut reprendre automatiquement avec `Last-Event-ID` ; une fois le flux terminé, le client peut conserver `lastEventId`, mais les événements d'un run terminal peuvent expirer (`410`), auquel cas il faut consulter l'état ou l'historique.
- Si le proxy impose une durée maximale par connexion, assurez-vous qu'elle dépasse `demo.run.run-timeout` ou combinez-la avec le heartbeat et la reprise sur déconnexion.

#### 3.5 Tableau récapitulatif des configurations

Outre `spring.kafka.*`, toutes les propriétés des runs asynchrones sont déclarées dans `RunProperties` (préfixe `demo.run`) et `RetentionProperties` (préfixe `demo.retention`), avec leurs valeurs par défaut dans `application.yml` :

| Propriété | Valeur par défaut | Description |
| - | - | - |
| `demo.run.role` | `all` | Rôle d'exécution : `all` / `api` / `worker` |
| `demo.run.queue` | `kafka` | Implémentation de la file de commandes : `kafka` / `memory` (`memory` pour local/tests uniquement) |
| `demo.run.event-log` | `kafka` | Implémentation du journal d'événements : `kafka` / `memory` (`memory` pour local/tests uniquement) |
| `demo.run.default-user-id` | `local-user` | Utilisateur par défaut lorsque l'authentification est désactivée |
| `demo.run.max-active-per-user` | `2` | Nombre maximal de runs actifs par utilisateur |
| `demo.run.create-rate-limit-per-minute` | `30` | Limite de création de runs par minute et par utilisateur |
| `demo.run.max-input-chars` | `8000` | Longueur maximale d'entrée en caractères |
| `demo.run.max-attempts` | `3` | Nombre maximal de tentatives par run (première incluse) |
| `demo.run.run-timeout` | `30m` | Durée maximale d'exécution d'un run ; bascule en `FAILED / RUN_TIMEOUT` au dépassement |
| `demo.run.lease-duration` | `60s` | Durée du bail (lease) du Worker |
| `demo.run.lease-renew-interval` | `15s` | Intervalle de renouvellement du bail |
| `demo.run.reaper-interval` | `15s` | Période de balayage de réconciliation du Reaper |
| `demo.run.queued-stale-threshold` | `30s` | Seuil de réémission des commandes bloquées en `QUEUED` |
| `demo.run.shutdown-grace` | `20s` | Fenêtre d'arrêt gracieux du Worker ; au dépassement, libère le bail vers `QUEUED` sans état terminal |
| `demo.run.sse-heartbeat` | `15s` | Intervalle du heartbeat SSE ; `0` désactive |
| `demo.run.sse-idle-db-check` | `5s` | Intervalle de vérification de secours en base pendant l'inactivité SSE ; `0` désactive |
| `demo.run.event-coalesce-window` | `80ms` | Fenêtre temporelle d'agrégation pour `content`/`thinking` |
| `demo.run.event-coalesce-max-chars` | `512` | Seuil de caractères d'agrégation des deltas ; écriture immédiate dès qu'il est atteint |
| `demo.run.memory-queue-capacity` | `1000` | Capacité de la file en mémoire (`queue=memory`) |
| `demo.run.memory-event-max-events` | `10000` | Nombre maximal d'événements du journal en mémoire (`event-log=memory`) |
| `demo.run.memory-event-retention` | `2h` | Fenêtre de rétention du journal d'événements en mémoire (`event-log=memory`) |
| `demo.run.kafka.commands-topic` | `agent.runs.commands` | Topic des commandes de tâches |
| `demo.run.kafka.events-topic` | `agent.runs.events` | Topic du journal d'événements |
| `demo.run.kafka.dlt-topic` | `agent.runs.commands.dlt` | Topic de lettres mortes (DLT) pour les commandes invalides |
| `demo.run.kafka.consumer-group-id` | `agent-run-worker` | Groupe de consommateurs de commandes |
| `demo.run.kafka.topic-partitions` | `6` | Nombre de partitions pour les nouveaux Topics |
| `demo.run.kafka.topic-replicas` | `1` | Facteur de réplication des nouveaux Topics (1 en local ; ≥3 obligatoire en production) |
| `demo.run.kafka.commands-retention` | `7d` | Durée de rétention du Topic de commandes |
| `demo.run.kafka.events-retention` | `2h` | Durée de rétention du Topic d'événements ; doit couvrir la fenêtre de reprise |
| `demo.run.kafka.dlt-retention` | `14d` | Durée de rétention du Topic DLT |
| `demo.run.kafka.produce-timeout` | `10s` | Timeout d'attente métadonnées / acquittement à la production |
| `demo.run.kafka.consumer-concurrency` | `2` | Concurrence de consommation par Worker |
| `demo.run.kafka.max-poll-records` | `1` | Nombre de commandes récupérées par `poll` |
| `demo.run.kafka.auto-create-topics` | `true` | Création automatique des Topics par l'application (recommandé `false` en production, précréation par l'exploitation) |
| `demo.run.kafka.topic-cleanup-policy-compact-delete` | `false` | Utiliser la politique de nettoyage `compact,delete` |
| `demo.retention.enabled` | `false` | Activation du nettoyage de rétention des données de session |
| `demo.retention.cron` | `0 30 3 * * *` | Expression cron de planification du nettoyage |
| `demo.retention.message-days` | `90` | Nombre de jours de rétention des messages |
| `demo.retention.run-days` | `30` | Nombre de jours de rétention des runs terminaux |
| `demo.retention.batch-size` | `500` | Nombre d'enregistrements supprimés par lot |

`spring.kafka.producer.*` utilise par défaut `acks=all`, `retries=5`, `enable.idempotence=true` et `compression.type=lz4` ;
`spring.kafka.consumer.enable-auto-commit=false` et `auto-offset-reset=earliest`, avec un consommateur dédié validant manuellement les offsets pour la file Kafka.
Lorsque `demo.retention.enabled=true`, la tâche de nettoyage supprime uniquement les messages et runs terminaux antérieurs à la période de rétention et ne supprime jamais `QUEUED` ni `RUNNING` ; `db/schema-mysql.sql` est maintenu en synchronisation.

#### 3.6 Précautions de déploiement Kafka en production

- Le Docker Compose local ne lance qu'un nœud KRaft unique (réplication 1) pour le développement et les tests ; en production, prévoyez un cluster Kafka ≥ 3 brokers, facteur de réplication ≥ 3, `min.insync.replicas=2`, `unclean.leader.election.enable=false`, tout en gardant `acks=all` et le producteur idempotent activé.
- En production, désactivez la création automatique de Topics sur le broker (`auto.create.topics.enable=false`) et réglez `demo.run.kafka.auto-create-topics=false`, afin que l'équipe d'exploitation précrée les Topics commandes / événements / DLT avec les partitions, réplicas, rétentions et politiques de nettoyage adaptés.
- Sémantique des Topics : Topic commandes avec key=`sessionId` (livraison persistante des tâches ; déduplication idempotente par CAS en base pour les doublons et routage vers DLT des commandes invalides ou non désérialisables) ; Topic événements avec key=`runId` (rejeu et reprise par `{partition}:{offset}`) ; la rétention des événements doit couvrir la durée habituelle d'un run et la fenêtre de reconnexion client ; après expiration, SSE renvoie `410` et le résultat se consulte en base.
- Supervisez le lag consommateur, les échecs de production, les reprises, le volume DLT et les connexions SSE actives ; l'authentification Kafka SASL/SSL, les ACL et les secrets doivent être injectés uniquement par variables d'environnement ou gestionnaire de secrets, sans jamais être committés ni inscrits dans `.env.example`.
- Multi-instances : le rôle `api` gère HTTP/SSE et la mise en file, tandis que `worker` consomme les commandes, exécute sous bail et lance le Reaper ; tous partagent Kafka et la base de données (basculez vers MySQL/PostgreSQL en multi-hôtes, SQLite local ne convenant qu'à une seule machine). Le bail est garanti par CAS en base + fencing `attempt`, et le Reaper récupère les baux expirés d'après la base et réémet les commandes bloquées en `QUEUED`.

### 4. Page de chat

Embarque une page de chat sans étape de build dont le code source se trouve dans `starter/src/main/resources/static/` (`chat.html` / `chat.css` / `chat.js`),
empaquetée directement avec l'application, **sans Node ni déploiement frontend séparé**. `ChatPageController` associe `/chat` à `static/chat.html`
et la racine `/` redirige vers `/chat`.

| Page de chat (bureau clair) | Page de chat (bureau sombre) |
| - | - |
| ![Page de chat (bureau clair)](docs/images/chat-light-desktop.jpg) | ![Page de chat (bureau sombre)](docs/images/chat-dark-desktop.jpg) |

Voir la capture mobile dans « Aperçu de l'interface » en haut de page.

Fonctionnalités de la page :

- **Esthétique et animations** : halo aurore + grille fine + fond texturé, barre latérale et zone de saisie en glassmorphisme, icônes linéaires uniformes et symbole de marque ; conforme aux Chrome Modern Web Guidance (contraste, `prefers-reduced-motion`, `:has()`, imbrication CSS, `@starting-style`, `<dialog>` natif, visibilité du focus et lien d'évitement de navigation), sans dépendance externe et utilisable hors ligne.
- Liste des sessions à gauche : chargement paginé des sessions (titre issu du premier message utilisateur), recherche et filtrage, nouvelle conversation et suppression de session (invite à annuler d'abord si un run est actif).
- Flux de messages à droite : bulles utilisateur, réponses de l'assistant (rendu Markdown), panneau repliable du processus de raisonnement, liste des étapes d'appel d'outils (état en cours/réussi/échoué et durée) et copie de la réponse (affiche brièvement « Copié »).
- **Zone d'accueil** : une session vide affiche le symbole de marque, un texte d'accompagnement et des prompts rapides (un clic les insère dans la zone de saisie).
- **Processus de raisonnement (replié par défaut)** : une fois déplié, affiche l'ensemble des injections d'une boucle ReAct — injection de prompt (prompt système / hints d'exécution),
  messages d'historique et liste des outils disponibles injectés à chaque appel au modèle, ainsi que les paramètres et deltas de résultat des appels d'outils.
- **Interruption et reprise** : vous pouvez continuer à envoyer des messages pendant le streaming ; un envoi normal les place en file pour partir automatiquement à la fin du run en cours,
  tandis que « Interrompre et envoyer » annule d'abord le run actuel puis envoie immédiatement le nouveau message dès l'état terminal atteint.
- **Barre inférieure de tokens** : affiche en temps réel la consommation détaillée de tokens (entrée / sortie / hit cache / écriture cache / raisonnement / prompt outils / total) et le nombre d'appels au modèle,
  pendant que le backend journalise `[token] 模型调用用量` et `[token] run 汇总`.
- **Pièces jointes** : prend en charge le **collage d'images/fichiers**, le **glisser-déposer dans la zone de chat** et le bouton « Pièce jointe » ; après téléversement, elles apparaissent au-dessus de la zone de saisie en vignettes (images) ou cartes de fichier retirables une à une ; une fois envoyées, les images s'affichent directement dans la bulle utilisateur et dans l'historique. Les images entrent dans le modèle via `ImageBlock` multimodal, les fichiers texte sont tronqués et intégrés en ligne, et les autres types ne fournissent que nom, type et taille.
- **Confirmation d'outils (HITL)** : les outils soumis à une décision de permission ASK (dans le modèle de démo, le shell `execute` et `delete_note`) ne s'exécutent pas directement ;
  l'agent se met en pause et émet un événement `confirm_required`, affichant une carte de confirmation (nom d'outil + paramètres + Autoriser / Refuser).
  La décision est soumise via `confirmations` dans `POST /api/chat/runs` pour reprendre l'exécution. Un rafraîchissement ou changement de session restaure la carte via
  `GET /api/chat/sessions/{sessionId}/pending-confirmations` ; envoyer un message normal pendant une confirmation en attente renvoie un avertissement explicite
  `CONFIRMATION_REQUIRED` sans plantage. L'état en pause est persisté dans `agentscope_sessions` et survit aux redémarrages.
- **Niveaux de permissions** : le menu « Permissions » dans la barre de saisie propose 6 niveaux (**Demander par défaut / Édition auto / Sans demander / Exploration lecture seule / Sans surveillance / Accès complet**), persistés par session et effectifs au run suivant.
  « Édition auto » autorise les modifications de fichiers dans le répertoire de travail ; « Exploration lecture seule » autorise la lecture et refuse écritures/commandes ; « Sans surveillance » refuse d'office toute opération nécessitant confirmation ;
  « Sans demander » conserve les règles d'interdiction et les contrôles de sécurité intégrés aux outils ; « Accès complet » laisse passer même les règles d'interdiction (les contrôles de sécurité internes des outils restent incontournables). Changer de niveau ne tranche pas implicitement les appels déjà en attente de confirmation.
- Flux streaming : après création d'un run via `POST /api/chat/runs`, la page s'abonne à `GET /api/chat/runs/{runId}/stream` via `fetch` + `ReadableStream`
  et consomme `run_started` / `thinking` / `content` / `prompt` / `context` / `tool_start` / `tool_args` / `tool_result` /
  `tool_end` / `usage` / `confirm_required` / `external_execution_required` / `run_completed` / `run_failed` / `run_cancelled`,
  avec prise en charge de « Arrêter la génération » (`POST /api/chat/runs/{runId}/cancel`) et de la reprise sur coupure (`Last-Event-ID` + repli `?lastEventId=`).
- Relecture de l'historique : le changement de session charge les messages précédents par pagination curseur via `GET /api/chat/sessions/{sessionId}/messages`.
- **Thème et responsive** : repose sur `color-scheme: light dark` et CSS `light-dark()` pour suivre automatiquement le thème clair / sombre du système, sans bouton manuel ; sur écran étroit, la barre latérale se replie automatiquement avec fermeture par clic sur le voile, touche `Esc` et gestion du focus.
- **Versionnage et cache des ressources statiques** : la page charge `chat.css` et `chat.js` avec le paramètre de version `?v=` ; le serveur renvoie `Cache-Control: no-cache` pour toutes les ressources statiques (`spring.web.resources.cache.cachecontrol.no-cache=true`), forçant la revalidation navigateur afin d'éviter un HTML mis à jour servi avec d'anciens CSS/JS.

Authentification : la page et ses ressources statiques sont incluses dans `demo.auth.public-paths` (le navigateur ne peut pas envoyer de clé API lors du chargement de la page),
tandis que les appels `/api/**` de la page ajoutent `X-API-Key` si nécessaire ; lorsque l'authentification est désactivée, `demo.run.default-user-id` sert d'utilisateur local par défaut.
Si l'authentification est activée (`demo.auth.enabled=true`), une réponse `401` ouvre la boîte de dialogue « Identifiants requis » ;
la clé API saisie (correspondant à `demo.auth.api-key`) est conservée uniquement dans le `localStorage` local du navigateur, puis la requête est rejouée automatiquement.

#### Stratégie de téléversement et de stockage des pièces jointes

Les pièces jointes sont d'abord téléversées puis référencées par le run ; leurs octets **ne sont pas stockés en base** :

```bash
# 上传（multipart，字段名 file）
curl -X POST http://localhost:8081/api/chat/attachments -F "file=@./screenshot.png;type=image/png"
# → 201 {"id":"...","name":"screenshot.png","mediaType":"image/png","size":12345,"url":"/api/chat/attachments/..."}

# 创建 run 时携带（可只发附件，input 留空）
curl -X POST http://localhost:8081/api/chat/runs -H 'Content-Type: application/json' \
  -d '{"sessionId":"<sid>","input":"请描述这张图片","attachmentIds":["<id>"]}'
```

Configuration (`demo.attachment.*`) :

| Propriété | Valeur par défaut | Description |
| - | - | - |
| `enabled` | `true` | Active ou désactive le téléversement de pièces jointes |
| `storage` | `local` | Nom de la stratégie de stockage ; échec au démarrage si aucune stratégie ne correspond |
| `local-dir` | `.agentscope/uploads` | Répertoire racine de la stratégie locale, stocké sous `{yyyy-MM-dd}/{attachmentId}{ext}` |
| `max-file-size` | `10MB` | Taille maximale par fichier ; renvoie 400 en cas de dépassement |
| `max-files-per-message` | `6` | Nombre maximal de pièces jointes par message ; renvoie 400 en cas de dépassement |
| `inline-text-max-chars` | `20000` | Longueur de troncature pour l'inclusion en ligne des pièces jointes texte |
| `oss.endpoint` / `oss.bucket` / `oss.prefix` | vide / vide / `attachments` | Endpoint OSS, bucket et préfixe d'objet lorsque `storage=oss` |
| `oss.access-key-id` / `oss.access-key-secret` / `oss.security-token` | vide | Identifiants OSS, injectés uniquement par variables d'environnement ou `application-local.yml` |

Correspondance vers l'entrée du modèle : images → `ImageBlock(Base64)` ; fichiers texte (`text/*`, JSON/XML/YAML/CSV…) → tronqués en ligne ;
autres types (PDF, Office, archives…) → description limitée au nom, type et taille.

**Étendre la stratégie de stockage** : implémentez `org.example.scaffold.attachment.AttachmentStorage`, enregistrez-la comme Bean Spring,
puis faites pointer `demo.attachment.storage` sur ce nom de stratégie (stockage objet, NAS, disque chiffré, etc.)
sans modifier les appels de téléversement, prévisualisation, résolution de run ou suppression.

> Lorsque l'authentification est activée (`demo.auth.enabled=true`), le frontend récupère les images de l'historique via `fetch` avec `X-API-Key` puis génère
> une URL `blob:` pour l'affichage (`<img src>` ne pouvant pas envoyer d'en-têtes personnalisés) ; les vignettes de la zone de saisie utilisent un `objectURL` local et ne sont pas impactées.
> Le stockage des pièces jointes peut basculer vers Alibaba Cloud OSS (`demo.attachment.storage=oss`), les métadonnées restant dans la table de la base locale.

### 5. Console d'administration

Accessible sur <http://localhost:8081/admin> (lien également disponible en haut à droite de la page de chat), code source dans `starter/src/main/resources/static/admin.*`,
également sans build et empaquetée avec l'application. **Un mot de passe doit impérativement être configuré**, faute de quoi tous les `/api/admin/**` renvoient `403` :

```bash
export DEMO_ADMIN_PASSWORD='your-password'      # 或在 application-local.yml 配置 demo.admin.password
```

La connexion délivre un jeton en mémoire (valide 8 heures ; reconnexion requise après redémarrage), transmis dans les requêtes suivantes via l'en-tête `X-Admin-Token`.

| Connexion console d'administration (clair) | Configuration de modèle admin (sombre) |
| - | - |
| ![Connexion console d'administration (clair)](docs/images/admin-login-light.jpg) | ![Configuration de modèle admin (sombre)](docs/images/admin-model-dark.jpg) |

L'interface partage le même langage visuel et les mêmes tokens de design que la page de chat (fond aurore + grille fine + grain, glassmorphisme, icônes linéaires, symbole de marque unifié) et suit également le thème clair / sombre du système via `color-scheme: light dark` et `light-dark()`, sans commutateur manuel ; sur écran étroit, la navigation défile horizontalement en centrant automatiquement le module actif. La page charge `admin.css` et `admin.js` avec `?v=` et bénéficie du même `Cache-Control: no-cache`.

| Module | Capacités |
| - | - |
| Configuration de modèle | Consulter / changer provider, modèle, base-url et clé API (affichée uniquement masquée), basculement à chaud immédiat |
| Prompt système | Surcharger le prompt système en base ; « Restaurer par défaut » supprime la surcharge et revient à `demo.agent.system-prompt` |
| Gestion des sessions | Liste des sessions multi-utilisateurs et suppression (nettoie aussi messages et runs) |
| Historique des conversations | Consulter les messages de n'importe quelle session (texte de repli si le déchiffrement échoue) |
| Permissions utilisateur | Consulter et mettre à jour les modes et règles de permissions |
| Stratégie de compaction | Activer/désactiver la compaction de contexte et régler les seuils de déclenchement et de rétention |
| Montage de compétences | Activer/désactiver les compétences intégrées par nom ; CRUD sur les **compétences personnalisées** (nom + description + corps Markdown) |
| Paramètres d'outils | Activer/désactiver les outils intégrés par nom ; CRUD sur les **outils HTTP personnalisés** (méthode / modèle d'URL / en-têtes / schéma d'entrée / timeout) |
| Journaux d'audit | Lecture seule des N dernières lignes de `logs/agent.log` avec filtrage par mot-clé |
| Supervision des métriques | Métriques JVM + statistiques des runs + compteurs Micrometer |

**Prise d'effet** : toutes les surcharges ainsi que les outils et compétences personnalisés sont relus en base à chaque création d'Agent ;
ils **prennent donc effet dès le run suivant après sauvegarde**, sans redémarrage et sans affecter les runs en cours.

**Périmètre de sécurité des outils personnalisés** : strictement limité à « rendu de modèle d'URL + un appel HTTP », sans aucune exécution de code dynamique ;
seuls http/https sont autorisés, le nom ne doit pas entrer en collision avec un outil intégré, le schéma d'entrée doit déclarer `type=object`,
les réponses dépassant 10000 caractères sont tronquées et les statuts hors 2xx / timeouts / erreurs réseau sont renvoyés au modèle comme résultat d'erreur sans interrompre le run.

Principaux endpoints :

| Méthode | Chemin | Description |
| - | - | - |
| `POST` | `/api/admin/login` | Échange mot de passe contre jeton (public) |
| `GET` | `/api/admin/session` | Indique si un mot de passe est configuré / si connecté (public) |
| `POST` | `/api/admin/logout` | Révoque le jeton |
| `GET/PUT/DELETE` | `/api/admin/model/config` | Lecture / mise à jour / suppression de la configuration de modèle |
| `POST` | `/api/admin/model/config/refresh` | Rafraîchit ce nœud après modification externe en base |
| `GET/PUT` | `/api/admin/agent/config` | Prompt système, stratégie de compaction et activation des outils/compétences intégrés |
| `GET/POST` | `/api/admin/custom-tools`, `/api/admin/custom-skills` | Liste et ajout d'outils / compétences personnalisés |
| `PUT/DELETE` | `/api/admin/custom-tools/{name}`, `/api/admin/custom-skills/{name}` | Mise à jour et suppression |
| `GET/DELETE` | `/api/admin/sessions`, `/api/admin/sessions/{id}`, `/api/admin/sessions/{id}/messages` | Sessions et historique |
| `GET/PUT` | `/api/admin/permissions` | Permissions |
| `GET` | `/api/admin/audit/logs?lines=&keyword=` | Journaux d'audit |
| `GET` | `/api/admin/metrics` | Métriques |

### 6. Capacités d'extension et configuration de production

Tout en préservant le comportement par défaut, le squelette intègre les extensions officielles d'AgentScope Java 2.0.5 et les fonctionnalités de mise en production ; toutes sont désactivées par défaut ou conservent des valeurs compatibles et s'activent à la demande via `application.yml` ou variables d'environnement.

#### 6.1 Extensions officielles

| Capacité | Préfixe de configuration | Description |
| - | - | - |
| Outils MCP | `demo.agent.mcp.*` | Supporte `stdio` / `sse` / `streamable-http` avec cycle de vie géré par Harness ; inclut allow/deny/strict-allow, filtrage d'outils et listeners d'enregistrement |
| Base de connaissances RAG | `demo.agent.rag.*` | `provider=simple` (base vectorielle en mémoire + embeddings DashScope/OpenAI) ou `bailian` ; `mode=tool` expose un outil de recherche et `mode=auto` récupère et injecte automatiquement le contexte avant chaque appel ; import optionnel d'un répertoire au démarrage |
| Mémoire long terme Mem0 | `demo.agent.long-term-memory.*` | Intégration applicative basée sur `Mem0Client` avec cache borné par userId ; `mode=record/retrieve/both`, récupère avant l'appel et enregistre la conversation en fin d'échange |
| Sandbox et système de fichiers | `demo.agent.filesystem.*` | Supporte `local` / `docker` / `kubernetes` / `e2b` / `daytona` / `agentrun` / `remote` ; `isolation-scope` unifié (`USER` par défaut pour cloisonnement multi-locataires) ; compatible avec l'ancien `demo.agent.sandbox-enabled` |
| Place de marché de compétences | `demo.agent.skills.market.*` | Supporte les dépôts officiels Git / MySQL / PostgreSQL ; les dépôts base de données ne créent pas les tables automatiquement et nécessitent d'exécuter `db/schema-skill-mysql.sql` ou `db/schema-skill-postgresql.sql` |
| Auto-apprentissage et organisation de compétences | `demo.agent.skills.learning.*` | Outils de gestion de compétences, portes de promotion (`reject-all` / `local`), filtrage environnement/déploiement progressif/liste blanche ; organisation en arrière-plan portée par un agent de maintenance à longue durée de vie |
| Canaux externes | `demo.channel.*` | Supporte Feishu / DingTalk / GitHub / GitLab / WeCom ; le chemin de callback `/api/channels/**` est ouvert par défaut (vérification de signature par chaque canal) et `GatewayBootstrap` démarre la passerelle à l'activation |

#### 6.2 Capacités cœur du SDK

| Capacité | Point d'entrée / Configuration | Description |
| - | - | - |
| Sortie structurée | `POST /api/chat/structured` | Corps `{sessionId, input, schema}`, renvoie synchronement `{runId, replyId, data}` conforme au JSON Schema ; ne passe ni par la file asynchrone ni par la table d'historique |
| Repli de modèle (fallback) | `demo.model.fallback.*` | Après échec des tentatives du modèle principal, bascule automatiquement via le `fallbackModel` officiel ; le modèle de secours est vérifié au démarrage avec échec rapide |
| Messages multimodaux | Téléversement de pièces jointes + `attachmentIds` | Images → `ImageBlock(Base64)`, audio/vidéo → `DataBlock(Base64)`, texte tronqué en ligne |
| Groupes d'outils | `demo.agent.tool-groups.*` | Active les outils par groupe, supporte `META` / `SKILL` ; enregistre automatiquement le méta-outil `reset_equipped_tools` une fois activé |
| Outils par requête | `requestTools` de `POST /api/chat/runs` | Transmet des schémas d'outils sur une requête donnée, injectés via `RequestToolProvider` et `RuntimeContext` pour ce seul run |
| Outils à exécution externe | `demo.agent.external-tools.enabled=true` | L'outil d'exemple `external_sync` suspend le run et émet `external_execution_required` ; la requête suivante reprend en fournissant le résultat via `externalExecutions` |
| Middleware intégré | `demo.agent.middleware.final-answer-filter-enabled` | Active par configuration le middleware officiel de filtrage de réponse finale |
| 6 niveaux de permissions | `GET/PUT /api/chat/sessions/{sessionId}/permission-level` | `ask` / `accept_edits` / `auto` / `explore` / `dont_ask` / `full` |
| Sessions et stockage distribué Redis | `agentscope.redis.*` / `agentscope.distributed.*` / `agentscope.state.store=redis` | Partage `JedisPooled` ; supporte le stockage d'état de session Redis et `RedisDistributedStore` ; `demo.run.rate-limit-backend=redis` active la limitation de débit par fenêtre glissante multi-nœuds |
| Isolation multi-locataires | `demo.agent.filesystem.isolation-scope=USER` | Cloisonne les espaces de travail par utilisateur ; le mode `remote` dépend du stockage distribué et `kubernetes` requiert `warm-pool-name` |

#### 6.3 Capacités d'ingénierie

- **Limitation de débit Redis** : `docker-compose.yml` intègre un service Redis avec healthcheck ; `scripts/dev-up.sh` attend la disponibilité de Kafka et Redis ; `demo.run.rate-limit-backend=redis` repose sur une fenêtre glissante Lua ZSET partageant les quotas entre nœuds (nécessite la synchronisation des horloges).
- **Diffusion multi-nœuds de la configuration de modèle** : avec `demo.model.broadcast.enabled=true`, diffuse des événements légers `SAVE/CLEAR/REFRESH` (sans secret) sur un Topic Kafka dédié ; chaque nœud consomme avec un consumer group unique, relit la base et rafraîchit son modèle local.
- **Observabilité** : `demo.observability.otel.enabled=true` active l'export OTLP HTTP (`service-name` / `timeout` configurables) ; `demo.observability.metrics.prometheus-enabled=true` enregistre `PrometheusMeterRegistry` et expose `/actuator/prometheus` avec Actuator.
- **Stockage de pièces jointes OSS** : `demo.attachment.storage=oss` utilise le SDK Alibaba Cloud OSS pour écrire, lire et supprimer avec la clé d'objet `{prefix}/{yyyy-MM-dd}/{attachmentId}{ext}` ; les identifiants sont injectés uniquement via variables d'environnement ou fichier local ignoré.
- **Nouveaux endpoints** : `POST /api/chat/structured`, `GET /api/chat/sessions/{sessionId}/pending-external-executions` ; `POST /api/chat/runs` ajoute les champs optionnels `requestTools` et `externalExecutions`.

## Structure des répertoires

```text
starter/src/main/java/org/example
├── App.java                                      # @SpringBootApplication 启动类
├── scaffold/                                     # 脚手架层：Agent 装配 + 通用能力（工具等为示例实现）
│   ├── common/crypto/
│   │   └── SensitiveTextCipher.java              # 通用敏感文本 AES-256-GCM 加解密（ENC1: 密文，不依赖业务模型）
│   ├── config/
│   │   └── AgentConfiguration.java               # Tool / Middleware / HarnessAgent 装配
│   ├── controller/
│   │   └── model/
│   │       ├── dto/ModelConfigResponse.java      # HTTP 响应 DTO（脱敏 API Key）
│   │       └── ModelConfigController.java        # 模型配置管理 HTTP 接口（查询 / 更新 / 删除 / 刷新）
│   ├── model/
│   │   ├── config/
│   │   │   ├── ModelConfiguration.java           # 模型存储 / 加密 / Provider / ReloadableModel / 配置服务装配
│   │   │   └── ModelConfig.java                  # 已解析生效的模型配置（来源 DATABASE / PROPERTIES）
│   │   ├── service/
│   │   │   ├── ModelConfigInput.java             # 配置服务入参（管理端 / CLI 共用）
│   │   │   └── ModelConfigService.java           # 启动加载 / 字段继承 / 校验 / 保存 / 热刷新
│   │   ├── persistence/
│   │   │   ├── StoredModelConfig.java            # 模型配置表行对象
│   │   │   ├── ModelConfigSql.java               # 模型配置表 SQL 集中定义（? 占位符）
│   │   │   ├── ModelConfigStore.java             # 模型配置持久化接口（单条默认配置）
│   │   │   └── JdbcModelConfigStore.java         # 模型配置表 JDBC 实现（JdbcTemplate + 事务，启动校验表存在）
│   │   ├── provider/
│   │   │   ├── ModelStrategy.java                # 厂商标识、特有校验与客户端构建策略
│   │   │   ├── DashScopeModelStrategy.java       # 百炼客户端构建策略
│   │   │   ├── OpenAiModelStrategy.java          # OpenAI 兼容客户端构建策略与 base-url 校验
│   │   │   └── ModelProvider.java                # 策略注册表 + 节点内 Model 缓存（不序列化到分布式缓存）
│   │   └── runtime/ReloadableModel.java          # 可原子替换底层 Model 的委托，供 HarnessAgent 长期持有
│   ├── properties/
│   │   ├── AgentProperties.java                  # @ConfigurationProperties("demo.agent")
│   │   ├── AgentStateProperties.java             # @ConfigurationProperties("agentscope.state")
│   │   ├── ModelProperties.java                  # @ConfigurationProperties("demo.model") 兜底模型配置
│   │   └── ModelCryptoProperties.java            # @ConfigurationProperties("agentscope.model.crypto")
│   ├── component/
│   │   ├── tools/WorkspaceTools.java             # 示例工具（注解式）：时间 / 计算器 / 保存笔记
│   │   ├── tools/DeleteNoteTool.java             # 示例工具（ToolBase）：删除笔记 + 内置权限检查
│   │   ├── AuditLogMiddleware.java               # 审计日志中间件（5 个钩子）
│   │   ├── StopOnAllDeniedMiddleware.java        # 全部工具被拒绝时停止循环
│   │   └── EventPrinter.java                     # AgentEvent 流式事件渲染 + HITL 事件收集
│   ├── persistence/
│   │   ├── config/PersistenceConfiguration.java  # DataSource / AgentStateStore / PermissionStateStore 装配
│   │   ├── PermissionSql.java                    # 权限表 SQL 集中定义（全部使用 ? 占位符）
│   │   ├── PermissionStateStore.java             # 权限状态持久化接口（按 userId + sessionId）
│   │   ├── JdbcPermissionStateStore.java         # 权限表 JDBC 实现（启动校验表存在，不建表）
│   │   └── PermissionAwareAgentStateStore.java   # AgentStateStore 装饰器：新会话注入默认权限、权限变更落库
│   ├── state/
│   │   └── TrimmingAgentStateStore.java          # AgentStateStore 装饰器：落库前裁剪上下文
│   └── workspace/WorkspaceInitializer.java       # 工作区准备钩子（Agent 构建前调用，生产可提前准备）
└── demo/                                         # 演示初始化与演示运行内容（生产环境可删除）
    ├── init/
    │   ├── DemoPermissionPolicy.java             # 示例默认权限规则模板
    │   ├── DemoPermissionConfiguration.java      # 注册默认 PermissionContextState Bean
    │   └── DemoWorkspaceInitializer.java         # 启动时从 workspace-template 复制示例工作区文件（幂等）
    ├── channel/ChannelDemo.java                  # ChatUiChannel / SendOptions 演示
    └── runner/AgentDemoRunner.java               # ApplicationRunner：概览 / 引导演示 / 交互对话 / HITL 确认
```

Structure supplémentaire liée au Run asynchrone / SSE / Kafka / observabilité (dans la couche `scaffold`) :

```text
scaffold/
├── admin/                        # AdminTokenService、AdminConfigService、AdminQueryService、AdminRegistryService、AdminAuthWebFilter
├── attachment/                   # AttachmentStorage、本地 / OSS 存储策略与附件服务
├── auth/                         # AuthConfiguration、AuthWebFilter、ApiKeyIdentityProvider、RequestIdentity
├── chat/
│   ├── config/RunConfiguration.java          # Run 业务服务、Worker、Reaper、发布器、SSE 服务装配（按 role 条件）
│   ├── event/                                # RunEvent/RunEventType/EventCoordinate、事件日志接口、聚合发布器
│   ├── memory/                               # InMemoryRunQueue、InMemoryRunEventLog（仅本地/测试）
│   ├── queue/                                # RunQueue、RunCommand、处理器与不可用异常
│   ├── run/                                  # ChatRunService、RunStatus、RunStateMachine
│   ├── session/                              # ChatSessionService、SessionConfiguration、SessionRetentionService、RetentionConfiguration
│   ├── sse/RunSseService.java                # SSE 游标校验、重放 + tail、心跳、终态兜底
│   └── worker/                               # RunWorker、RunLeaseManager、RunReaper、WorkerLifecycle
├── kafka/                        # KafkaConfiguration、KafkaRunQueue、KafkaRunEventLog、Topic/分区/初始化
├── controller/
│   ├── admin/                                # 管理后台接口（登录 / 模型 / 系统提示词 / 会话 / 权限 / 自定义工具与技能 / 审计 / 指标）
│   ├── advice/GlobalExceptionHandler.java    # 统一错误体 {code, message, traceId}
│   ├── chat/ChatRunController.java           # Run API / SSE / 取消 / 历史消息
│   ├── chat/ChatSessionController.java       # 会话列表 / 新建 / 删除
│   ├── chat/ChatPageController.java          # 聊天页面入口（/chat → static/chat.html，/ 重定向）
│   ├── chat/dto/                             # HTTP 请求/响应 DTO
│   └── identity/IdentityController.java      # 当前用户信息（/api/me）
├── observability/                # TraceFilter、RunMetrics、Micrometer/OTel 装配
├── persistence/
│   ├── config/                   # 数据源与启动校验（缺表快速失败）
│   ├── message/                  # ConversationMessage、JdbcConversationMessageStore、MessageSql
│   ├── run/                      # AgentRunRecord、JdbcAgentRunStore、AgentRunSql
│   └── session/                  # ChatSessionRecord、JdbcChatSessionStore、ChatSessionSql
├── runtime/                      # 契约 AgentRuntime/AgentRuntimeEvent、AgentEventMapper、DefaultAgentRuntime、AgentFactory
└── properties/                   # Agent/Run/Retention/Auth/Observability/Resilience/Compaction 等配置绑定
```

Répertoire des ressources :

- `starter/src/main/resources/application.yml` : toute la configuration externalisée (dont les valeurs par défaut `demo.run.*` / `demo.retention.*`)
- `starter/src/main/resources/application-docker.yml` : exemple de profil docker (surcharge uniquement l'adresse Kafka et le rôle d'exécution)
- `starter/src/main/resources/db/` : scripts d'initialisation de base de données (`schema-*.sql`)
- `starter/src/main/resources/workspace-template/` : modèle d'espace de travail (AGENTS.md, MEMORY.md, knowledge/, skills/, subagents/, tools.json)
- `starter/src/main/resources/skills/` : exemple de dépôt de compétences classpath
- `starter/src/main/resources/static/` : page de chat intégrée (`chat.html` / `chat.css` / `chat.js`) et console d'administration (`admin.html` / `admin.css` / `admin.js`), empaquetées sans build dans le jar
- `docs/images/` : captures d'écran d'interface du README (page de chat et console d'administration)
- Racine du dépôt `docker-compose.yml` (Kafka KRaft uniquement), `.env.example`, `scripts/dev-up.sh` : orchestration des dépendances locales et script de démarrage

## Correspondance composants et code

| Capacité | Emplacement du code | Description |
| - | - | - |
| Agent | `AgentConfiguration#harnessAgent` | Assemblé avec `HarnessAgent.builder()`, `destroyMethod = "close"` |
| Messages et événements | `EventPrinter`, `AgentDemoRunner#printMessageDemo`, `streamWithHitl` | `Msg` / `ContentBlock` et événements streaming `AgentEvent` |
| Middleware | `AuditLogMiddleware`, `StopOnAllDeniedMiddleware` | 5 hooks : onAgent / onReasoning / onActing / onModelCall / onSystemPrompt |
| Model | `ModelConfiguration` (`ModelConfigService` + `ModelProvider` + `ReloadableModel`) | Priorité base `agentscope_model_config`, repli `demo.model.*` ; chiffrement AES-GCM de la clé ; chargement au démarrage + rafraîchissement à chaud ; mode descriptif hors ligne si aucune clé |
| Permission System | `DemoPermissionPolicy` (init démo), `DeleteNoteTool#checkPermissions`, `JdbcPermissionStateStore` | Règles (ALLOW/ASK/DENY) + mode + contrôle intégré à l'outil + confirmation HITL ; le modèle par défaut relève de la démo et le contexte de permissions est persisté par session |
| Tool | `WorkspaceTools` (annotations), `DeleteNoteTool` (ToolBase) | Enregistrés dans `Toolkit`, l'approche annotée injecte automatiquement `RuntimeContext` |
| Contexte et AgentState | `RuntimeContext`, `JdbcAgentStateStore` + `TrimmingAgentStateStore` + `PermissionAwareAgentStateStore` | Isolé par `(userId, sessionId)`, AgentState élagué puis persisté dans `agentscope_sessions` |
| Architecture Harness | `AgentConfiguration#harnessAgent` | Harness ajoute espace de travail, mémoire, compaction et système de fichiers au-dessus de la boucle ReAct |
| Compaction de contexte | `CompactionConfig` + `ToolResultEvictionConfig` | Résumé au-delà du seuil de messages ; déchargement sur disque avec aperçu pour les résultats d'outils volumineux |
| Espace de travail Workspace | Hook `WorkspaceInitializer` + `DemoWorkspaceInitializer` + `workspace-template/` | Le squelette ne définit que le moment « préparer avant de construire l'Agent » ; les fichiers d'exemple sont copiés par l'initialisation démo |
| Mémoire Memory | `MemoryConfig` | Journal quotidien `memory/YYYY-MM-DD.md` + mémoire long terme `MEMORY.md` |
| Système de fichiers Filesystem | `LocalFilesystemSpec` (par défaut) | Sémantique Overlay + restriction de chemin `ROOTED` + timeout shell et limite de sortie configurables |
| Sandbox | `DockerFilesystemSpec` (`sandbox-enabled=true`) | Exécution isolée des opérations fichiers et shell en conteneur, `IsolationScope.USER` |
| Sous-agent Subagent | `workspace-template/subagents/researcher.md`, `SubagentDeclaration` | Déclaré dans l'espace de travail + `reviewer` déclaré en code + `general-purpose` intégré |
| Compétence Skill | `workspace-template/skills/weekly-report`, `resources/skills/code-explainer` | Découverte automatique dans l'espace de travail + `ClasspathSkillRepository` |
| Mode planification Plan Mode | `enablePlanMode()` / `enterPlanMode()` / `exitPlanMode()` | `plan_enter` / `plan_write` / `plan_exit` et `todo_write` |
| Channel | `ChannelDemo` | `agent.channel(ChatUiChannel.create())`, `SendOptions` |

## Gestion par Spring

Tous les composants sont gérés sous forme de Beans afin de faciliter leur remplacement ou l'ajout de modules d'extension :

- Modèle : assemblé de manière centralisée par `ModelConfiguration` :
  - `ModelConfigService` lit au démarrage la table `agentscope_model_config` (prioritaire si un enregistrement actif existe, les champs vides héritant de `demo.model.*`), ou retombe intégralement sur `demo.model.*` sinon, puis assure la validation, le déchiffrement de la clé API et l'initialisation du modèle ;
  - `ModelProvider` sélectionne l'implémentation fournisseur via le registre `ModelStrategy` et met en cache le client modèle : `provider=dashscope` utilise `DashScopeChatModel`, `provider=openai` utilise `OpenAIChatModel` (`base-url` obligatoire) ; les stratégies concrètes s'enregistrent automatiquement via `@Component` et `ModelConfiguration` n'injecte que la liste des stratégies, permettant d'ajouter un fournisseur sans modifier `ModelConfiguration` ni `ModelProvider` ;
  - `ReloadableModel` implémente `Model` et est injecté comme unique Bean `Model` dans `HarnessAgent` ; `ModelConfigService#refresh()` remplace atomiquement le modèle sous-jacent et conserve l'ancien en cas d'échec ;
  - `SensitiveTextCipher` (utilitaire partagé dans `scaffold.common.crypto`) chiffre la clé API en base via AES-256-GCM (préfixe `ENC1:`), les logs et `toString` n'exposant qu'un résumé masqué ;
  - `ModelConfigController` (`scaffold.controller.model`) expose `/api/model/config` (lecture / mise à jour / suppression / rafraîchissement), avec retour de clé masquée uniquement.
- Déploiement multi-nœuds : `Model` n'est mis en cache que dans le processus de chaque nœud, la base de données étant la source de vérité partagée ; la sauvegarde et `/refresh` ne rafraîchissent actuellement que le nœud sollicité ; voir « 1.4 `/refresh` multi-nœuds et adaptation MQ » pour la notification inter-nœuds et les tests locaux.
- Outils : `WorkspaceTools` et `DeleteNoteTool` sont des Beans injectés dans `harnessAgent` et enregistrés dans le même `Toolkit`.
- Middleware : `AuditLogMiddleware` et `StopOnAllDeniedMiddleware` sont des Beans à ajouter ou retirer selon le besoin.
- Permissions : le modèle par défaut `PermissionContextState` est fourni par un Bean optionnel ; la couche démo le construit via `DemoPermissionConfiguration` + `DemoPermissionPolicy` selon `demo.agent.permission-mode` ; la couche squelette n'embarque aucune règle de démonstration et utilise, sans ce Bean, un modèle neutre « règles vides + mode DEFAULT ».
- État et permissions : la chaîne de Beans `AgentStateStore` est `PermissionAwareAgentStateStore -> TrimmingAgentStateStore -> JdbcAgentStateStore`, partageant le même `DataSource` que `JdbcPermissionStateStore`, sur SQLite par défaut.
- Espace de travail : `AgentConfiguration` prépare l'espace de travail avant de construire `HarnessAgent` via le hook optionnel `WorkspaceInitializer` ; la couche démo `DemoWorkspaceInitializer` copie le modèle d'exemple dès le démarrage du conteneur (sans écraser les fichiers existants) afin qu'un espace complet soit visible même hors ligne ; sans hook, le squelette crée seulement le répertoire (en production l'espace est généralement préparé en amont).
- Interrupteurs de capacités Harness : `compaction-enabled`, `memory-enabled`, `plan-mode-enabled`, `skills-enabled`, `subagents-enabled`, `sandbox-enabled`.

## Persistance en base de données (SQLite par défaut, multi-SGBD)

### Initialisation et schéma des tables

**Les requêtes DDL ne sont jamais assemblées dans le code Java** ; elles sont centralisées dans `starter/src/main/resources/db/schema-*.sql` et exécutées par l'équipe de déploiement avant le premier démarrage (voir « 0.1 Initialisation et sauvegarde de la base de données »). L'application se contente de vérifier l'existence des tables et échoue rapidement si l'une d'elles manque.

| Table | Responsable | Contenu |
| - | - | - |
| `agentscope_sessions` | Officiel `JdbcAgentStateStore` (`agentscope-extensions-jdbc`) | JSON d'état tel qu'AgentState, stocké par `(session_id, state_key, item_index)`, avec colonne `version` pour concurrence optimiste CAS |
| `agentscope_permission_state` | `JdbcPermissionStateStore` | Enregistre par clé primaire `(user_id, session_id)` le mode `mode` et le JSON complet `PermissionContextState` (règles + répertoire de travail), `updated_at` en timestamp epoch millisecondes |
| `agentscope_model_config` | `JdbcModelConfigStore` | Unique configuration de modèle par défaut (`id=1` fixe) ; champs vides héritant de `demo.model.*`, `api_key_encrypted` stocke uniquement du texte chiffré AES-256-GCM préfixé `ENC1:`, `updated_at` en epoch millisecondes |
| `agent_run` | `JdbcAgentRunStore` | État des runs longs (`QUEUED/RUNNING/COMPLETED/FAILED/CANCELLED`), bail `lease_owner/lease_until`, fencing `attempt`, `cancel_requested`, clé d'idempotence et résumé d'usage ; contraintes uniques `(user_id, idempotency_key)` et `(session_id, active_key)` garantissant idempotence et unicité du run actif par session |
| `conversation_message` | `JdbcConversationMessageStore` | Messages utilisateur et assistant ; `content_encrypted` ne stocke que du texte chiffré `ENC1:` ; index `(session_id, created_at)` pour pagination curseur, nettoyage de rétention et API d'historique |
| `agentscope_admin_config` | `JdbcAdminConfigStore` | Surcharges d'exécution issues de la console d'administration (prompt système, activation/seuils de compaction, outils/compétences désactivés), paires clé-valeur texte lues à chaque création d'Agent |
| `agentscope_custom_tool` | `JdbcCustomRegistryStore` | Outils HTTP personnalisés ajoutés depuis l'administration : description, JSON Schema d'entrée, méthode HTTP, modèle d'URL, en-têtes statiques, timeout, drapeau d'activation |
| `agentscope_custom_skill` | `JdbcCustomRegistryStore` | Compétences personnalisées ajoutées depuis l'administration : description + corps Markdown + drapeau d'activation ; surcharge la compétence intégrée en cas d'homonymie |
| `agentscope_attachment` | `JdbcAttachmentStore` | Métadonnées des pièces jointes du chat : nom d'origine, MIME, taille, stratégie de stockage et clé de localisation ; octets gérés par `AttachmentStorage` (actuellement répertoire local fixe) |

Le schéma d'`agentscope_sessions` doit correspondre au dialecte de la version utilisée d'`agentscope-extensions-jdbc` (indiqué en en-tête du fichier SQL) et être vérifié à chaque montée de version. Le fichier SQLite par défaut est `.agentscope/agentscope.db` ; voir « 0.1 Initialisation et sauvegarde de la base de données » pour la sauvegarde et la restauration.

### Configuration

La source de données est configurée dans `application.yml` :

```yaml
spring:
  datasource:
    url: jdbc:sqlite:.agentscope/agentscope.db
    driver-class-name: org.sqlite.JDBC
```

- Crée automatiquement au démarrage le répertoire du fichier SQLite (le répertoire uniquement, sans créer les tables).
- Le pool de connexions SQLite est fixé à une connexion unique (`maximumPoolSize=1`) afin d'éviter `SQLITE_BUSY` lors d'écritures concurrentes.

### Conventions de gestion SQL

- **DDL** : présent uniquement dans `resources/db/schema-*.sql` ; aucune instruction `CREATE / ALTER / DROP` dans le code Java.
- **DML** : centralisé dans les constantes `PermissionSql` / `ModelConfigSql` / `AgentRunSql` / `MessageSql` (SQL complet, sans concaténation dans les méthodes), utilisant uniformément des paramètres `?` liés via `PreparedStatement`.
- **Stockage officiel** : le DML d'`agentscope_sessions` est géré par l'implémentation de dialecte d'`agentscope-extensions-jdbc` (également avec paramètres préparés) sans duplication dans ce projet.
- **Écritures multi-SGBD** : les tables de permissions et de configuration de modèle emploient le schéma portable en transaction (« `UPDATE` d'abord, puis `INSERT` si aucune ligne n'est touchée »), sans dépendre de syntaxes upsert propriétaires.

### Persistance et élagage d'AgentState

Harness effectue déjà une compaction de contexte à l'exécution (`triggerMessages=30`, `keepMessages=10`) ; la couche de persistance ajoute un garde-fou supplémentaire
pour éviter une croissance illimitée du JSON d'état si la compaction est désactivée, échoue ou si le contexte enfle anormalement :

```yaml
agentscope:
  state:
    context-keep-messages: 40   # 落库保留的上下文消息条数（含 compaction 摘要）；0 表示关闭裁剪
```

- **Quand élaguer** : uniquement lorsque `context` dépasse `context-keep-messages` ; appliqué sur `save` et `saveIfVersion`, jamais en lecture ; sous le seuil, l'état est persisté tel quel ; `0` désactive l'élagage.
- **Règles d'élagage** (`TrimmingAgentStateStore`) : sélectionne les messages sans modifier leur contenu — conserve le dernier message de résumé de compaction + les N derniers messages ; tente de préserver le dernier message user dans le budget ; le suffixe conservé ne commence jamais par un message TOOL afin d'éviter des résultats d'outils orphelins. Les blocs thinking et le corps des résumés restent intacts.
- **Champs préservés** : permissionContext, toolContext, tasksContext, planModeContext, summary, replyId, curIter, shutdownInterrupted, etc. sont conservés tels quels. Ce projet active le mode planification, la liste de tâches et les sous-agents ; l'élagage ne remplace que `context` et ne doit jamais vider ces champs sous peine de casser la reprise d'exécution.
- **Gestion de version** : `TrimmingAgentStateStore` délègue intégralement `supportsVersioning` / `getVersioned` / `saveIfVersion`, préservant la concurrence optimiste CAS malgré l'enveloppement.

### Flux de lecture et d'écriture

1. **Nouvelle session** : si `getVersioned` ne trouve pas `agent_state`, il interroge d'abord la table des permissions ; en l'absence d'entrée, il utilise le Bean `PermissionContextState` de la couche démo (construit par `DemoPermissionConfiguration` / `DemoPermissionPolicy` selon `demo.agent.permission-mode`) comme permissions par défaut et renvoie un AgentState initial à version=0.
2. **Persistance des changements de permissions** : après changement de mode via `/perm` ou ajout d'une règle ALLOW par confirmation HITL, le framework sauvegarde `agent_state` et `PermissionAwareAgentStateStore` synchronise `permissionContext` dans la table des permissions après succès de la sauvegarde (CAS inclus) ; en cas de conflit `saveIfVersion`, aucune synchronisation n'est effectuée.
3. **Session existante** : après chargement d'`agent_state`, le contexte de permissions est rempli depuis la table des permissions qui fait foi, évitant qu'un redémarrage n'écrase les permissions avec le modèle statique ; les données historiques disposant uniquement d'`agent_state` alimentent la table des permissions, et celles dont le contexte de permissions est vide reçoivent le modèle par défaut.
4. **Suppression de session** : `delete(userId, sessionId)` supprime simultanément `agent_state` et l'entrée de la table des permissions.
5. **Ne pas définir `builder.permissionContext`** : dans AgentScope 2.0.5, si le builder de `ReActAgent` fournit des permissions initiales, elles écrasent celles de la base au premier chargement ; les permissions initiales sont donc injectées uniquement par le décorateur pour les nouvelles sessions, garantissant la persistance des changements à chaud comme `BYPASS` entre redémarrages.

### Basculer vers une autre base de données

1. Remplacez `spring.datasource.*` par l'URL, le pilote, l'utilisateur et le mot de passe de la base cible, et ajoutez la dépendance du pilote JDBC correspondant dans `starter/pom.xml` ;
2. Exécutez le script d'initialisation adapté pour créer les tables : le dépôt fournit `db/schema-mysql.sql` ; pour PostgreSQL, H2 ou d'autres SGBD, adaptez les types de colonnes de ce script au dialecte cible (le schéma d'`agentscope_sessions` doit correspondre au dialecte de l'extension officielle).

- AgentState : `AbstractJdbcDialect` officiel détecte automatiquement SQLite / MySQL / PostgreSQL / H2 via SPI et utilise le dialecte approprié pour lire et écrire `agentscope_sessions`.
- Table des permissions : le SQL de `JdbcPermissionStateStore` est portable ; les types de colonnes sont choisis dans chaque `schema-*.sql` selon le SGBD (`LONGTEXT` sous MySQL, `CLOB` sous H2, `TEXT` sous SQLite/PostgreSQL).
- Table de configuration de modèle : `JdbcModelConfigStore` utilise également du SQL portable ; `stream` / `enabled` emploient la sémantique booléenne `INTEGER` / `TINYINT` sous SQLite/MySQL et peuvent être adaptés en `BOOLEAN` ailleurs.

### Tests

```bash
mvn -pl starter test
```

Les bases de test exécutent d'abord `db/schema-sqlite.sql` afin de simuler l'étape de création de tables du déploiement (l'application ne crée pas les tables automatiquement) :

- `SqlitePersistenceTest` : autodétection du dialecte officiel, CRUD AgentState + versionnage CAS, CRUD table des permissions, reprise après redémarrage et isolation des permissions par défaut.
- `TrimmingAgentStateStoreTest` : élagage au dépassement, persistance intacte sous le seuil, conservation du résumé et du dernier message user, nettoyage de suffixe TOOL, désactivation de l'élagage, délégation des versions et transmission CAS.
- `HarnessAgentPersistenceIntegrationTest` : véritable `HarnessAgent` changeant de mode de permission, modifiant AgentState puis reconstruit depuis SQLite.
- `PersistenceConfigurationTest` : assemblage Spring (source SQLite, création de tables par script, lecture/écriture et CAS du Store Bean, élagage piloté par `agentscope.state.*`, échec rapide en cas de table manquante).
- `SensitiveTextCipherTest` : aller-retour chiffrement/déchiffrement AES-GCM, IV aléatoire, mauvaise clé / altération du texte chiffré, clé non configurée, rejet du texte en clair et paramètres invalides.
- `JdbcModelConfigStoreTest` : CRUD de la table de configuration de modèle, champs nullables et échec rapide sur table manquante.
- `ModelConfigServiceTest` : priorité base et héritage par champ, repli sur `demo.model.*` si désactivé ou absent, mode hors ligne, rafraîchissement à chaud réussi et conservation de l'ancien modèle en cas d'échec, chiffrement / conservation / effacement de clé, rejet des configurations invalides.
- `ModelConfigurationTest` : chargement de la configuration en base au démarrage Spring, démarrage hors ligne, échec rapide sur table manquante.
- `ModelProviderTest` : sélection de stratégie, enregistrement de stratégie personnalisée, validations spécifiques au fournisseur, réutilisation du cache local pour une configuration identique et isolation entre fournisseurs.
- `ModelConfigControllerTest` : endpoints HTTP de consultation / mise à jour / rafraîchissement / suppression, réponses masquées, `400` sur paramètres invalides et réponse en mode hors ligne.
- Tests des capacités d'extension : `McpToolsConfigFactoryTest`, `RagComponentsTest`, `LongTermMemoryTest`, `SkillComponentsTest`, `ChannelGatewayLifecycleTest`, `ToolAdvancedTest`, `AgentFactoryToolGroupTest`, `StructuredOutputServiceTest`, `ChatStructuredControllerTest`, `RunInputMetadataCodecExtendedTest`, `ChatRunServiceExtendedTest`, `PermissionLevelSixModesTest`, `RateLimiterTest`, `SandboxFilesystemSpecFactoryTest`, `ModelFallbackAndBroadcastTest`, `OssAttachmentStorageTest`.
- Tests de run asynchrone / SSE (utilisent tous par défaut la file et le journal d'événements en mémoire, sans dépendance Kafka externe ni réseau) :
  - `RunStateMachineTest`, `JdbcAgentRunStoreTest`, `JdbcConversationMessageStoreTest` : machine à états du run, CAS/bail/contraintes uniques d'idempotence, chiffrement/déchiffrement des messages et pagination curseur ;
  - `ChatRunServiceTest` : création / rejeu idempotent / conflit idempotent / 409 run actif en session / 429 quota actif et rate-limit, convergence sur échec de mise en file, annulation idempotente, pagination d'historique et contrôle d'appartenance ;
  - `RunWorkerTest`, `RunWorkerCancelTest`, `RunLeaseManagerTest`, `RunReaperTest` : correspondance d'événements, ordre terminal, timeout, annulation, sauvegarde de sortie partielle, renouvellement/fencing de bail, récupération des baux expirés et réémission des commandes bloquées par le Reaper ;
  - `RunEventPublisherTest` : fenêtre et seuil de caractères d'agrégation des deltas, ordre des événements, clôture terminale, reprises et sauts sur échec d'écriture ;
  - `RunSseServiceTest` : rejeu par offset + tail, priorité `Last-Event-ID`, curseur 400/410, heartbeat sans id, déconnexion sans annuler le run, synthèse d'événement terminal et filet de sécurité DB, conversion d'erreur en flux vers `run_failed` ;
  - `ChatRunControllerTest` : couverture WebTestClient pour création 202/200, consultation, annulation 202/200, pagination d'historique, auth 401/appartenance 404, en-têtes SSE et erreurs JSON avant flux ;
  - `WorkerLifecycleTest` : démarrage/arrêt idempotents, attente de grâce, libération de bail vers `QUEUED` sans état terminal après expiration du délai de grâce, cycle Reaper/file ;
  - `SessionRetentionServiceTest`, `RunPropertiesTest` : suppression par lots de rétention en préservant les runs actifs, valeurs par défaut, binding kebab-case et validation des valeurs invalides.

Le test d'intégration sur cluster Kafka réel (`RunSseKafkaIT`) est ignoré par défaut ; il peut être activé explicitement après démarrage du Kafka local via Compose :

```bash
docker compose up -d --wait
KAFKA_IT_ENABLED=true KAFKA_BOOTSTRAP_SERVERS=localhost:9092 \
  mvn -pl starter test -Dtest=RunSseKafkaIT
```

## Notes

- Lorsque `agentscope_model_config` ne possède aucune configuration active et que la propriété Spring `demo.model.api-key` est vide (lit `DASHSCOPE_API_KEY` par défaut),
  `ModelConfigService` marque le modèle comme inactif tandis que `ReloadableModel` reste injecté comme Bean `Model` dans `HarnessAgent` ; l'application démarre malgré tout, initialise l'espace de travail et affiche la cartographie hors ligne des composants pour faciliter la lecture du code.
  Dans cet état, un appel effectif au modèle lève une exception assortie d'instructions de configuration ; dès que celle-ci est complétée et `ModelConfigService#refresh()` appelé, le basculement atomique vers un modèle opérationnel s'effectue.
- L'espace de travail, l'état et la mémoire sont générés par défaut dans `.agentscope/` sous le répertoire de lancement (déjà ajouté à `.gitignore`).
- Le modèle d'espace de travail de démonstration (`resources/workspace-template/`) et son initialiseur (`DemoWorkspaceInitializer`) relèvent de la démonstration ; en production, préparez les fichiers d'espace de travail en amont ou supprimez le package `org.example.demo`.
- L'utilisation de l'API est strictement alignée sur AgentScope Java 2.0.5 (documentation officielle : <https://java.agentscope.io/v2.0.5/zh/docs/quickstart>).
