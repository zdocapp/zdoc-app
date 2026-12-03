<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=de) | 
[English](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=en) | 
[Español](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=es) | 
[français](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=fr) | 
[日本語](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ja) | 
[한국어](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ko) | 
[Português](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=pt) | 
[Русский](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=ru) | 
[中文](https://www.readme-i18n.com/dingyufei615/ai-code-review-helper?lang=zh)

# AI Code Review Helper

Un assistant automatisé de revue de code basé sur un LLM. Il écoute les modifications de PR/MR via des webhooks GitHub/GitLab, appelle l'IA pour analyser le code, publie automatiquement les commentaires de revue sur le PR/MR et prend en charge plusieurs canaux de notification.

[Cliquez pour regarder la vidéo de démonstration sur Bilibili](https://www.bilibili.com/video/BV1TF7ozaEPv)
> En raison des limitations de GitHub, il n'est pas possible d'intégrer directement un lecteur vidéo.

## Fonctionnalités principales

- **Support multiplateforme** : Intègre les webhooks GitHub et GitLab pour écouter les événements Pull Request / Merge Request.
- **Modes de revue intelligents** :
    - **Revue détaillée (`/github_webhook`, `/gitlab_webhook`)** : L'IA analyse chaque fichier modifié afin d'identifier des problèmes précis. Les commentaires de revue sont publiés un par un sur le PR/MR dans un format structuré (par exemple, ciblant des lignes de code précises, la catégorie du problème, la gravité, l'analyse et les suggestions). Le modèle d'IA génère les résultats d'analyse au format JSON, que le système convertit ensuite en plusieurs commentaires distincts.
    - **Revue générale (`/github_webhook_general`, `/gitlab_webhook_general`)** : L'IA effectue une analyse globale de chaque fichier modifié et génère un commentaire récapitulatif au format Markdown pour chaque fichier.
- **Flux automatisé** :
    - Publie automatiquement les commentaires de revue de l'IA (plusieurs en mode détaillé, un par fichier en mode général) sur le PR/MR.
    - Publie automatiquement un commentaire récapitulatif dans le PR/MR une fois tous les fichiers examinés.
    - Même si l'IA ne détecte aucun problème digne d'être signalé, des indications bienveillantes et un commentaire récapitulatif sont publiés.
    - Traite les tâches de revue de manière asynchrone pour répondre rapidement au webhook.
    - Évite les revues en double d'un même commit grâce à Redis.
- **Configuration flexible** :
    - Définit la configuration de base via des variables d'environnement.
    - Fournit un panneau d'administration web (`/admin`) et une API (`/config/*`) pour gérer :
        - Le Webhook Secret et l'Access Token des dépôts/projets GitHub/GitLab.
        - Les paramètres du LLM (API Key, Base URL, Model).
        - Les URL de Webhook de notification (WeCom, Webhook personnalisé).
        - La consultation de l'historique des revues IA.
    - Utilise Redis pour stocker de façon persistante les configurations et les résultats de revue.
- **Notifications et journalisation** :
    - Envoie des résumés de revue (incluant le lien PR/MR, les informations de branche et le résumé des résultats) vers WeCom et des webhooks personnalisés.
    - Stocke les résultats de revue dans Redis (expiration par défaut après 7 jours), permet leur consultation via le panneau d'administration et nettoie automatiquement les enregistrements des PR/MR fermés ou fusionnés.
- **Déploiement** : Prend en charge le déploiement Docker ou l'exécution directe de l'application Python.

## 🚀 Démarrage rapide

### 🐳 Déploiement rapide
```bash
# 使用官方镜像
docker run -d -p 8088:8088 \
  -e ADMIN_API_KEY="your-key" \
  -e OPENAI_API_BASE_URL="https://api.openai.com/v1" \
  -e OPENAI_API_KEY="your-key" \
  -e OPENAI_MODEL="gpt-4o" \
  -e REDIS_HOST="your-redis-host" \
  -e REDIS_PASSWORD="your-redis-pwd"
  --name ai-code-review-helper \
  dingyufei/ai-code-review-helper:latest
```

> 📌 Variables d'environnement requises :
> - `ADMIN_API_KEY` - Mot de passe de l'interface d'administration. Valeur par défaut : `change_this_unified_secret_key`
> - `OPENAI_API_KEY` - Clé du service d'IA  
> - `REDIS_HOST` - Adresse Redis

## Configuration

### 1. Variables d'environnement (principales)
-   `ADMIN_API_KEY` : **Obligatoire**. Clé secrète protégeant l'interface d'administration ; la valeur par défaut est `change_this_unified_secret_key`, veillez impérativement à la modifier.
-   `OPENAI_API_KEY` : **Obligatoire**. Clé API OpenAI.
-   `OPENAI_MODEL` : (Par défaut : `gpt-4o`) Modèle OpenAI utilisé.
-   `OPENAI_API_BASE_URL` : (Optionnel) URL de base de l'API OpenAI au format `http(s)://xxxx/v1`. Valeur par défaut : https://api.openai.com/v1
-   `WECOM_BOT_WEBHOOK_URL` : (Optionnel) URL de webhook du bot WeCom.
-   `REDIS_HOST` : **Obligatoire**. Adresse du serveur Redis. Si non configurée ou inaccessible, le service ne pourra pas démarrer.
-   `REDIS_PORT` : (Par défaut : `6379`) Port du serveur Redis.
-   `REDIS_PASSWORD` : (Optionnel) Mot de passe Redis.
-   `REDIS_DB` : (Par défaut : `0`) Numéro de base de données Redis.
-   `REDIS_SSL_ENABLED` : (Par défaut : `true`) Active ou non SSL pour la connexion Redis. Définir à `false` pour désactiver SSL.
-   (Pour d'autres variables telles que `SERVER_HOST`, `SERVER_PORT`, `GITHUB_API_URL`, `GITLAB_INSTANCE_URL`, etc., veuillez consulter les journaux de démarrage ou le code source.)

### 2. Panneau d'administration et API
- **Panneau d'administration (`/admin`)** : Fournit une interface web pour :
    - Configurer le Webhook Secret et l'Access Token des dépôts GitHub et projets GitLab.
    - Gérer les paramètres globaux du LLM (OpenAI API Key, Base URL, Model).
    - Définir les URL globales de Webhook de notification (bot WeCom, Webhook personnalisé).
    - Consulter et gérer l'historique des enregistrements de revue IA.
    - Toutes les opérations d'administration doivent être authentifiées à l'aide de la clé définie par la variable d'environnement `ADMIN_API_KEY`.
- **API de configuration** : Fournit une API RESTful (`/config/*`) pour gérer par programme les configurations ci-dessus, nécessitant également l'en-tête `X-Admin-API-Key` pour l'authentification.

**Persistance de la configuration** :
- **Redis (Obligatoire)** : Stocke la configuration des dépôts/projets, les Commit SHA traités et les résultats de revue IA (expiration par défaut après 7 jours ; après la fermeture ou la fusion d'un PR/MR, les enregistrements associés sont également supprimés). Le service dépend fortement de Redis pour fonctionner.
- **Variables d'environnement** : Principalement utilisées pour charger la configuration globale (comme LLM Key/URL, informations de connexion Redis, Admin API Key). Les modifications apportées à ces configurations globales via le panneau d'administration prennent effet immédiatement à l'exécution, mais en cas de redémarrage du service, elles seront rechargées depuis les variables d'environnement. Il est donc recommandé de gérer les configurations globales persistantes via des variables d'environnement.

## Utilisation

1.  **Démarrer le service** : Utilisez Docker ou lancez directement l'application Python, en veillant à configurer les variables d'environnement nécessaires (`ADMIN_API_KEY`, `OPENAI_API_KEY`, `REDIS_HOST`, etc.).
2.  **Configurer le dépôt/projet** : Ajoutez la configuration du dépôt GitHub ou du projet GitLab cible via le panneau d'administration (`/admin`) ou l'API, y compris le Webhook Secret et un Access Token disposant des droits de lecture et d'écriture des commentaires sur les PR/MR.
3.  **Configurer le Webhook** : Ajoutez un webhook dans les paramètres du dépôt/projet sur GitHub/GitLab :
    - **Payload URL** : Pointe vers l'adresse de votre service et le point de terminaison webhook correspondant (voir ci-dessous).
    - **Content type** : `application/json`.
    - **Secret** : Saisissez le Webhook Secret configuré à l'étape précédente dans le panneau d'administration.
    - **Events** : Pour GitHub, sélectionnez « Pull requests » ; pour GitLab, cochez « Merge request events ».
4.  **Déclencher la revue** : Créez ou mettez à jour un PR/MR, le service effectuera automatiquement la revue de code.

### Choix du mode de revue
- **Revue détaillée** (Points de terminaison : `/github_webhook`, `/gitlab_webhook`) :
    - L'IA tente d'analyser en détail les modifications de chaque fichier, dans le but de générer des commentaires de revue structurés ciblant des lignes de code spécifiques (si l'IA parvient à les localiser).
    - Chaque problème est publié en tant que commentaire distinct sur la ligne correspondante du PR/MR (si possible) ou intégré dans un commentaire global.
    - Dans ce mode, le modèle d'IA reçoit pour instruction de produire des résultats d'analyse au format JSON, que le système analyse puis convertit en commentaires dans le PR/MR.
    - Convient aux modèles dotés d'une forte capacité à suivre les instructions et capables de produire un JSON stable (tels que la série GPT-4). Si les commentaires ne sont pas satisfaisants ou sont manquants, vérifiez dans les journaux de l'application si la sortie brute du LLM respecte le format JSON attendu.
- **Revue générale** (Points de terminaison : `/github_webhook_general`, `/gitlab_webhook_general`) :
    - L'IA analyse le contenu global de chaque fichier modifié et génère un unique commentaire de revue au format Markdown pour ce fichier.
    - Ce mode convient pour une évaluation macroscopique des modifications de fichiers, ou lorsque la sortie du modèle en mode de revue détaillée est instable.

### Mode développement
```bash
# 1. 克隆仓库
git clone https://github.com/dingyufei615/ai-code-review-helper.git
cd ai-code-review-helper

# 2. 创建并激活虚拟环境
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 3. 安装依赖
pip install -r requirements.txt

# 4. 配置环境变量 (参考 .env.example 或 配置 部分)

# 5. 启动服务
python -m api.ai_code_review_helper

# 6. 运行测试 (可选)
python -m unittest discover tests
```

## Précautions
- **Sécurité** : Veillez à utiliser un `ADMIN_API_KEY` robuste et à conserver précieusement tous les Tokens et Secrets.
- **Coût** : Faites attention aux coûts d'appel API du service LLM utilisé.
- **Journaux** : Le service affiche des journaux d'exécution détaillés dans la console pour faciliter le diagnostic.
- **Dépendance à Redis** : Le service dépend fortement de Redis pour le stockage de la configuration et des résultats.

## Contribution
90 % de ce code a été réalisé en collaboration avec [Aider](https://github.com/Aider-AI/aider) + Gemini.
Les Pull Requests ou Issues sont les bienvenues.
