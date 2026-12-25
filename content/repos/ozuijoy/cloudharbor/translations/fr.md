# CloudHarbor 📋
> **CloudHarbor** est un dérivé de CloudPaste (le projet amont n'est plus maintenu). Voir [`ATTRIBUTION.md`](ATTRIBUTION.md).


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Outil serverless de gestion de fichiers et de partage Markdown, prenant en charge l'agrégation multi-stockage, l'aperçu en ligne de plus de 30 formats de fichiers et le montage WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Aperçu</a> •
  <a href="#-features">✨ Fonctionnalités</a> •
  <a href="#-deployment-guide">🚀 Guide de déploiement</a> •
  <a href="#-tech-stack">🔧 Stack technique</a> •
  <a href="#-development">💻 Développement</a> •
  <a href="#-license">📄 Licence</a>
</p>

## 📸 Aperçu

<table align="center">
  <tr>
    <td><img src="./images/image-1.png" width="400"/></td>
    <td><img src="./images/image-2.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-3.png" width="400"/></td>
    <td><img src="./images/image-4.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-5.png" width="400"/></td>
    <td><img src="./images/image-en1.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-mount1.png" width="400"/></td>
    <td><img src="./images/image-mount2.png" width="400"/></td>
  </tr>
</table>

## ✨ Fonctionnalités principales

### Architecture native Cloudflare

- **Edge Computing** : Basée sur Cloudflare Workers, WorkFlow et la base de données D1, avec plus de 300 nœuds mondiaux pour des réponses au plus près des utilisateurs
- **Zéro maintenance** : Aucune gestion de serveur requise, mise à l'échelle automatique et facturation à la requête
- **Déploiement intégré** : Frontend et backend regroupés dans le même Worker, pour gagner du temps et simplifier l'exploitation
- **Déploiement séparé** : Séparation optionnelle du frontend et du backend, adaptable avec souplesse à vos besoins

### Prise en charge multi-stockage

- **Compatible S3** : Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO, etc.
- **Intégration de stockages cloud** : WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (lecture seule), etc.
- **Stockage local** : Le déploiement Docker prend en charge le système de fichiers local
- **Téléversement intelligent** : Téléversement direct présigné côté frontend + téléversement en streaming + téléversement fragmenté avec reprise, affichage de progression en temps réel, limitant les contraintes de CF
- **Aperçu de fichiers** : Aperçu direct pour plus de 30 formats (images, vidéos, audio, PDF, Office, code, e-books, etc.) ; les autres formats peuvent être prévisualisés via intégration IFrame externe avec [KKFileview](https://github.com/kekingcn/kkFileView)
- **Tâches planifiées** : Prise en charge de tâches automatisées telles que le nettoyage des sessions de téléversement, la synchronisation du stockage, la reconstruction des index de recherche, etc.
- **Gestion unifiée** : Configuration visuelle de plusieurs stockages et bascule flexible de la source par défaut

### Éditeur Markdown puissant

- **Intégration Vditor** : Prise en charge du Markdown style GitHub, des formules mathématiques, des organigrammes et des cartes mentales
- **Aperçu en temps réel** : Expérience d'édition WYSIWYG
- **Export multi-format** : Export en un clic vers PDF, HTML, PNG et Word
- **Partage sécurisé** : Protection par mot de passe, date d'expiration et limite du nombre d'accès
- **Liens directs Raw** : Similaires à GitHub Raw, adaptés à l'hébergement de fichiers de configuration

### Prise en charge du protocole WebDAV

- **Protocole standard** : Permet le montage en tant que lecteur réseau avec n'importe quel client WebDAV
- **Opérations complètes** : Création de répertoires, téléversement, suppression, renommage et déplacement de fichiers
- **Contrôle des permissions** : Autorisation par clé API et contrôle d'accès granulaire
- **Optimisation du cache** : TTL configurable pour réduire les requêtes vers l'origine

### Gestion flexible des permissions

- **Clés API** : Créez des clés lecture/écriture à permissions multiples liées à des chemins de stockage spécifiques
- **Contrôle temporel** : Durée de validité personnalisée, expiration automatique et révocation manuelle
- **Authentification JWT** : Système sécurisé d'authentification administrateur
- **Prise en charge PWA** : Installable en tant qu'application de bureau et utilisable hors ligne

### Multiples méthodes de déploiement

- **Déploiement automatique** : Déploiement en un clic via GitHub Actions avec déclenchement automatique
- **Déploiement manuel** : Déploiement via Wrangler CLI, flexible et maîtrisé
- **Déploiement Docker** : Images frontend et backend + démarrage en un clic avec Docker Compose
- **Multi-plateforme** : Prend en charge Cloudflare, Vercel, ClawCloud, HuggingFace, etc.

## 🚀 Guide de déploiement

### Prérequis

Avant de commencer le déploiement, assurez-vous d'avoir préparé les éléments suivants :

- [ ] Compte [Cloudflare](https://dash.cloudflare.com) (requis)
- [ ] Si vous utilisez R2 : activer le service **Cloudflare R2** et créer un bucket (moyen de paiement requis)
- [ ] Si vous utilisez Vercel : créer un compte [Vercel](https://vercel.com)
- [ ] Informations de configuration pour d'autres services de stockage S3 :
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Le tutoriel ci-dessous peut être obsolète. Pour plus de détails, consultez : [Documentation de déploiement en ligne de cloudharbor](https://your-docs.example.com)**

<details>
<summary><b>👉 Afficher le guide de déploiement complet</b></summary>

### 📑 Table des matières

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudHarbor Deployment Tutorial](#ClawCloud-CloudHarbor-Deployment-Tutorial)

---

## Déploiement automatisé avec GitHub Actions

GitHub Actions permet de déployer automatiquement votre application après chaque push de code. CloudHarbor propose deux architectures de déploiement au choix.

### Choix de l'architecture de déploiement

#### 🔄 Déploiement unifié (Recommandé)

**Frontend et backend déployés sur le même Cloudflare Worker**

✨ **Avantages :**
- **Même origine** - Aucun problème CORS, configuration plus simple
- **Coût réduit** - Les requêtes de navigation sont gratuites, permettant d'économiser plus de 60 % par rapport au déploiement séparé
- **Déploiement plus simple** - Déployez frontend et backend en une seule fois, sans gérer plusieurs services
- **Meilleures performances** - Frontend et backend sur le même Worker, temps de réponse plus rapides

#### 🔀 Déploiement séparé

**Backend déployé sur Cloudflare Workers, frontend déployé sur Cloudflare Pages**

✨ **Avantages :**
- **Gestion flexible** - Déploiement indépendant sans interférence mutuelle
- **Collaboration d'équipe** - Frontend et backend peuvent être maintenus par des équipes différentes
- **Évolutivité** - Le frontend peut facilement basculer vers d'autres plateformes (ex. Vercel)

---

### Configurer le dépôt GitHub

#### 1️⃣ Forker ou cloner le dépôt

Visitez et forkez le dépôt : [https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ Configurer les GitHub Secrets

Accédez aux paramètres de votre dépôt GitHub : **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Ajoutez les Secrets suivants :

| Nom du Secret           | Requis | Rôle                                                                                                      |
| ----------------------- | ------ | --------------------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅     | Jeton API Cloudflare (nécessite les permissions Workers, D1 et Pages)                                     |
| `CLOUDFLARE_ACCOUNT_ID` | ✅     | Identifiant de compte Cloudflare                                                                          |
| `ENCRYPTION_SECRET`     | ❌     | Clé de chiffrement des données sensibles (générée automatiquement si omise)                               |
| `ACTIONS_VAR_TOKEN`     | ✅     | Jeton GitHub pour le panneau de contrôle de déploiement (requis uniquement si vous utilisez ce panneau)   |

#### 3️⃣ Obtenir le Cloudflare API Token

**Obtenir le jeton API :**

1. Visitez [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Cliquez sur **Create Token**
3. Sélectionnez le modèle **Edit Cloudflare Workers**
4. **Ajoutez des permissions supplémentaires** :
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (en cas de déploiement séparé)
5. Cliquez sur **Continue to summary** → **Create Token**
6. **Copiez le jeton** et enregistrez-le dans les GitHub Secrets

![D1 Permission](./images/D1.png)

**Obtenir l'Account ID :**

1. Visitez le [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Trouvez **Account ID** dans la barre latérale droite
3. Cliquez pour copier et enregistrez-le dans les GitHub Secrets

#### 4️⃣ (Optionnel) Configurer le panneau de contrôle de déploiement

Si vous souhaitez utiliser le panneau visuel pour gérer les interrupteurs d'auto-déploiement, une configuration supplémentaire est nécessaire :

**Créer un GitHub Personal Access Token :**

1. Visitez [GitHub Token Settings](https://github.com/settings/tokens)
2. Cliquez sur **Generate new token** → **Generate new token (classic)**
3. Définissez un nom de jeton (ex. `CloudHarbor Deployment Control`)
4. Sélectionnez les permissions :
    - ✅ **repo** (accès complet au dépôt)
    - ✅ **workflow** (permissions de workflow)
5. Cliquez sur **Generate token**
6. Copiez le jeton et enregistrez-le sous le Secret `ACTIONS_VAR_TOKEN`

**Utiliser le panneau de contrôle :**

1. Ouvrez l'onglet **Actions** du dépôt
2. Dans la liste des workflows à gauche, cliquez sur **🎛️ Deployment Control Panel**
3. Cliquez sur **Run workflow** → **Run workflow** à droite
4. Dans la fenêtre contextuelle, choisissez la méthode de déploiement à activer/désactiver
5. Cliquez sur **Run workflow** pour appliquer la configuration
6. Après mise à jour de l'interrupteur, le panneau déclenche automatiquement une fois le workflow de déploiement correspondant (le déploiement effectif dépend de l'état actuel de l'interrupteur)

---

### 🔄 Tutoriel de déploiement unifié (Recommandé)

#### Étapes de déploiement

1️⃣ **Configurer les GitHub Secrets** (reportez-vous à la section de configuration ci-dessus)

2️⃣ **Déclencher le workflow de déploiement**

Méthode 1 : Déclenchement manuel (recommandé pour le premier déploiement)

- Ouvrez l'onglet **Actions** du dépôt
- Cliquez sur **Deploy SPA CF Workers[一體化部署]** à gauche
- Cliquez sur **Run workflow** à droite → sélectionnez la branche `main` → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **SPA Unified Auto Deploy**
- Le déploiement sera ensuite déclenché automatiquement lors des pushs dans `frontend/` ou `backend/` sur la branche `main`

> Remarque : Lorsque vous exécutez manuellement **Deploy SPA CF Workers[一體化部署]** depuis la page Actions, le workflow **déploie toujours une fois quel que soit l'interrupteur d'auto-déploiement**. Le comportement automatique (push ou panneau de contrôle) reste piloté par l'interrupteur `SPA_DEPLOY`.

3️⃣ **Attendre la fin du déploiement**

Le déploiement prend environ 3 à 5 minutes. Le workflow exécute automatiquement les étapes suivantes :

- ✅ Compilation des ressources statiques du frontend
- ✅ Installation des dépendances du backend
- ✅ Création/vérification de la base de données D1
- ✅ Initialisation du schéma de base de données
- ✅ Définition du secret de chiffrement
- ✅ Déploiement sur Cloudflare Workers

4️⃣ **Récupérer l'URL de déploiement**

Une fois le déploiement réussi, vous verrez une sortie similaire dans les logs Actions :

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

Votre instance CloudHarbor est déployée ! Rendez-vous sur l'URL ci-dessus pour l'utiliser.

#### Déploiement terminé

**Accéder à votre application :** `https://cloudharbor-spa.your-account.workers.dev`

**Configuration post-déploiement :**

1. La base de données est initialisée automatiquement lors de la première visite
2. Connectez-vous avec le compte administrateur par défaut :
    - Nom d'utilisateur : `admin`
    - Mot de passe : `admin123`
3. **⚠️ Important : Modifiez immédiatement le mot de passe administrateur par défaut !**
4. Configurez votre service de stockage compatible S3 dans le panneau d'administration
5. (Optionnel) Associez un domaine personnalisé dans le Cloudflare Dashboard

**Rappel des avantages :**
- ✅ Même origine pour le frontend et le backend, aucun problème CORS
- ✅ Requêtes de navigation gratuites, réduction des coûts de plus de 60 %
- ✅ Déploiement en une étape, gestion simplifiée

---

### 🔀 Tutoriel de déploiement séparé

Si vous choisissez le déploiement séparé, suivez ces étapes :

#### Déploiement du backend

1️⃣ **Configurer les GitHub Secrets** (reportez-vous à la section ci-dessus)

2️⃣ **Déclencher le déploiement du backend**

Méthode 1 : Déclenchement manuel

- Ouvrez l'onglet **Actions** du dépôt
- Cliquez sur **Deploy Backend CF Workers[Worker後端分離部署]** à gauche
- Cliquez sur **Run workflow** → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **Backend Separated Auto Deploy**
- Le déploiement est déclenché automatiquement lors des pushs dans le répertoire `backend/`

3️⃣ **Attendre la fin du déploiement**

Le workflow effectue automatiquement :

- ✅ Création/vérification de la base de données D1
- ✅ Initialisation du schéma de base de données
- ✅ Définition du secret de chiffrement
- ✅ Déploiement du Worker sur Cloudflare

4️⃣ **Noter l'URL du backend**

Après le déploiement réussi, notez l'URL de votre Worker backend :
`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Important : Conservez bien votre domaine backend, vous en aurez besoin pour le déploiement du frontend !</span>**

#### Déploiement du frontend

##### Cloudflare Pages

1️⃣ **Déclencher le déploiement du frontend**

Méthode 1 : Déclenchement manuel

- Ouvrez l'onglet **Actions** du dépôt
- Cliquez sur **Deploy Frontend CF Pages[Pages前端分離部署]** à gauche
- Cliquez sur **Run workflow** → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **Frontend Separated Auto Deploy**
- Le déploiement est déclenché automatiquement lors des pushs dans le répertoire `frontend/`

> Remarque : Lorsque vous exécutez manuellement les workflows **Backend** ou **Frontend** depuis la page Actions, ils **déploient toujours une fois quel que soit l'interrupteur d'auto-déploiement**. Le comportement automatique est contrôlé par les interrupteurs `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Configurer les variables d'environnement**

**Étape obligatoire : Après le déploiement du frontend, vous devez configurer manuellement l'adresse du backend !**

1. Connectez-vous au [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Allez dans **Pages** → **cloudharbor-frontend**
3. Cliquez sur **Settings** → **Environment variables**
4. Ajoutez la variable d'environnement :
    - **Name** : `VITE_BACKEND_URL`
    - **Value** : L'URL de votre Worker backend (ex. `https://cloudharbor-backend.your-account.workers.dev`)
    - **Remarque** : Sans `/` final, domaine personnalisé recommandé

**<span style="color:red">⚠️ Vous devez renseigner le domaine backend complet, au format : https://xxxx.com</span>**

3️⃣ **Redéployer le frontend**

**Important : Après avoir configuré les variables d'environnement, vous devez relancer le workflow frontend !**

- Retournez dans GitHub Actions
- Relancez manuellement le workflow **Deploy Frontend CF Pages**
- Cette étape est indispensable pour charger la configuration du domaine backend

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Accéder à l'application**

URL de déploiement du frontend : `https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ Veuillez suivre strictement ces étapes, sinon le chargement du domaine backend échouera !</span>**

##### Vercel (Alternative)

Étapes de déploiement sur Vercel :

1. Importez le projet GitHub dans Vercel après l'avoir forké
2. Configurez les paramètres de déploiement :

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Configurez les variables d'environnement :
    - Name : `VITE_BACKEND_URL`
    - Value : L'URL de votre Worker backend
4. Cliquez sur le bouton **Deploy** pour lancer le déploiement

**☝️ Choisissez Cloudflare Pages ou Vercel**

**<span style="color:red">⚠️ Avis de sécurité : Veuillez modifier immédiatement le mot de passe administrateur par défaut après l'initialisation du système (nom d'utilisateur : admin, mot de passe : admin123).</span>**

---

## Déploiement manuel

CloudHarbor prend en charge deux méthodes de déploiement manuel : le déploiement unifié (recommandé) et le déploiement séparé.

### 🔄 Déploiement manuel unifié (Recommandé)

Le déploiement unifié déploie le frontend et le backend sur le même Cloudflare Worker, offrant une configuration plus simple et des coûts réduits.

#### Étape 1 : Cloner le dépôt

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### Étape 2 : Compiler le frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

**Vérifier le résultat de la compilation :** Assurez-vous que le répertoire `frontend/dist` existe et contient `index.html`

#### Étape 3 : Configurer le backend

```bash
cd backend
npm install
npx wrangler login
```

#### Étape 4 : Créer la base de données D1

```bash
npx wrangler d1 create cloudharbor-db
```

Notez le `database_id` affiché dans la sortie (ex. `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Étape 5 : Initialiser la base de données

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### Étape 6 : Configurer wrangler.spa.toml

Modifiez le fichier `backend/wrangler.spa.toml` et renseignez l'identifiant de la base de données :

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Étape 7 : Déployer sur Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Une fois le déploiement réussi, l'URL de votre application s'affiche :

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### Déploiement terminé !

**Accéder à votre application :** Ouvrez l'URL ci-dessus pour utiliser CloudHarbor

**Configuration post-déploiement :**
1. La base de données s'initialise automatiquement lors de la première visite
2. Connectez-vous avec le compte administrateur par défaut (nom d'utilisateur : `admin`, mot de passe : `admin123`)
3. **⚠️ Modifiez immédiatement le mot de passe administrateur par défaut !**
4. Configurez un service de stockage compatible S3 dans le panneau d'administration
5. (Optionnel) Associez un domaine personnalisé dans le Cloudflare Dashboard

**<span style="color:red">⚠️ Avis de sécurité : Veuillez modifier immédiatement le mot de passe administrateur par défaut après l'initialisation du système.</span>**

---

### 🔀 Déploiement manuel séparé

Si vous souhaitez déployer et gérer le frontend et le backend indépendamment, choisissez la méthode séparée.

#### Déploiement manuel du backend

1. Cloner le dépôt

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
```

2. Installer les dépendances

   ```bash
   npm install
   ```

3. Se connecter à Cloudflare

   ```bash
   npx wrangler login
   ```

4. Créer la base de données D1

   ```bash
   npx wrangler d1 create cloudharbor-db
   ```

   Notez l'identifiant de la base de données dans la sortie.

5. Modifier la configuration de `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Déployer le Worker

   ```bash
   npx wrangler deploy
   ```

   Notez l'URL affichée en sortie ; c'est l'adresse de votre API backend.

7. Initialiser la base de données (automatique)
   Visitez l'URL de votre Worker pour déclencher l'initialisation :

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Important : Conservez bien votre domaine backend, vous en aurez besoin pour le déploiement du frontend !</span>**

#### Déploiement manuel du frontend

#### Cloudflare Pages

1. Préparer le code frontend

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Configurer les variables d'environnement
   Créez ou modifiez le fichier `.env.production` :

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Compiler le projet frontend

   ```bash
   npm run build
   ```

   [Faites attention lors de la compilation ! !](https://github.com/ozuijoy/cloudharbor/issues)

4. Déployer sur Cloudflare Pages

   **Méthode 1** : Via Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **Méthode 2** : Via Cloudflare Dashboard

    1. Connectez-vous au [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Sélectionnez « Pages »
    3. Cliquez sur « Create a project » → « Direct Upload »
    4. Téléversez les fichiers du répertoire `dist`
    5. Définissez le nom du projet (ex. « cloudharbor-frontend »)
    6. Cliquez sur « Save and Deploy »

#### Vercel

1. Préparer le code frontend

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Installer et se connecter à Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Configurez les variables d'environnement de la même manière que pour Cloudflare Pages
4. Compiler et déployer

   ```bash
   vercel --prod
   ```

   Suivez les instructions à l'écran pour configurer le projet.

---

## Tutoriel de déploiement de CloudHarbor sur ClawCloud

#### 10 Go de trafic gratuit par mois, adapté uniquement à un usage léger

###### Étape 1 :

Lien d'inscription : [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (sans #AFF)
Aucune carte bancaire requise : tant que votre compte GitHub a plus de 180 jours, vous recevez 5 $ de crédit chaque mois.

###### Étape 2 :

Après l'inscription, cliquez sur APP Launchpad sur la page d'accueil, puis cliquez sur `create app` en haut à droite

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Étape 3 :

Déployez d'abord le backend, comme illustré (à titre de référence uniquement) :
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Le stockage de données du backend se situe ici :
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Étape 4 :

Puis le frontend, comme illustré (à titre de référence uniquement) :
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Le déploiement est terminé et prêt à l'emploi ; des noms de domaine personnalisés peuvent être configurés au besoin

</details>

<details>
<summary><b>👉 Guide de déploiement Docker</b></summary>

### 📑 Table des matières

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Déploiement en ligne de commande Docker

### Déploiement Docker du backend

Le backend CloudHarbor peut être déployé rapidement à l'aide de l'image Docker officielle.

1. Créer le répertoire de stockage des données

   ```bash
   mkdir -p sql_data
   ```

2. Lancer le conteneur backend

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   Notez l'URL de déploiement (ex. `http://your-server-ip:8787`), qui sera nécessaire pour le déploiement du frontend.

**<span style="color:red">⚠️ Conseil de sécurité : Veillez à personnaliser ENCRYPTION_SECRET et à la conserver en lieu sûr, car cette clé sert à chiffrer les données sensibles.</span>**

### Déploiement Docker du frontend

Le frontend est servi par Nginx et configure l'adresse de l'API backend au démarrage.

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ Remarque : BACKEND_URL doit inclure l'URL complète (avec le protocole http:// ou https://)</span>**
**<span style="color:red">⚠️ Rappel de sécurité : Veuillez modifier immédiatement le mot de passe administrateur par défaut après l'initialisation du système (Nom d'utilisateur : admin, Mot de passe : admin123).</span>**

### Mise à jour des images Docker

Lorsqu'une nouvelle version du projet est publiée, mettez à jour votre déploiement Docker comme suit :

1. Télécharger les dernières images

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. Arrêter et supprimer les anciens conteneurs

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. Démarrer les nouveaux conteneurs avec les mêmes commandes qu'auparavant (en conservant le répertoire de données et la configuration)

## Déploiement en un clic avec Docker Compose

Docker Compose permet de déployer le frontend et le backend en un clic ; c'est la méthode recommandée la plus simple.

1. Créer un fichier `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: ozuijoy/cloudharbor-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudharbor-network
    restart: unless-stopped

  backend:
    image: ozuijoy/cloudharbor-backend:latest
    environment:
      - NODE_ENV=production
      - PORT=8787
      - ENCRYPTION_SECRET=custom-key # Please modify this to your own security key
      - TASK_WORKER_POOL_SIZE=2
    volumes:
      - ./sql_data:/data # Data persistence
    ports:
      - "8787:8787" #"127.0.0.1:8787:8787"
    networks:
      - cloudharbor-network
    restart: unless-stopped

networks:
  cloudharbor-network:
    driver: bridge
```

2. Démarrer les services

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Rappel de sécurité : Veuillez modifier immédiatement le mot de passe administrateur par défaut après l'initialisation du système (Nom d'utilisateur : admin, Mot de passe : admin123).</span>**

3. Accéder aux services

Frontend : `http://your-server-ip:80`
Backend : `http://your-server-ip:8787`

### Mise à jour via Docker Compose

Lorsque vous souhaitez passer à une nouvelle version :

1. Télécharger les dernières images

   ```bash
   docker-compose pull
   ```

2. Recréer les conteneurs avec les nouvelles images (en conservant les volumes de données)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Astuce : En cas de changement de configuration, vous devrez peut-être sauvegarder vos données et modifier le fichier docker-compose.yml</span>**

### Exemple de proxy inverse Nginx

```nginx
server {
    listen 443 ssl;
    server_name paste.yourdomain.com;  # Replace with your domain name

    # SSL certificate configuration
    ssl_certificate     /path/to/cert.pem;  # Replace with certificate path
    ssl_certificate_key /path/to/key.pem;   # Replace with key path

    # Frontend proxy configuration
    location / {
        proxy_pass http://localhost:80;  # Docker frontend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Backend API proxy configuration
    location /api {
        proxy_pass http://localhost:8787;  # Docker backend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;

        # Upload settings (important for large files)
        # - client_max_body_size 0    : no request body size limit
        # - proxy_request_buffering off: stream the request body to the backend instead of
        #                               buffering the whole file on disk first
        # - long timeouts             : a slow link needs far more than nginx's 60s default
        client_max_body_size 0;
        proxy_request_buffering off;
        proxy_buffering off;
        client_body_timeout 3600s;
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;

        # WebSocket support (if needed)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # WebDAV Configuration
    location /dav {
        proxy_pass http://localhost:8787/dav;  # Points to your backend service

        # WebDAV necessary headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebDAV method support
        proxy_pass_request_headers on;

        # Support all WebDAV methods
        proxy_method $request_method;

        # Necessary header processing
        proxy_set_header Destination $http_destination;
        proxy_set_header Overwrite $http_overwrite;

        # Handle large files
        client_max_body_size 0;

        # Timeout settings
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;
    }
}
```

**<span style="color:red">⚠️ Conseil de sécurité : Il est recommandé de configurer HTTPS et un proxy inverse (tel que Nginx) pour renforcer la sécurité.</span>**

</details>

<details>
<summary><b>👉 Guide de configuration CORS S3</b></summary>

## Récupération de l'API R2 et configuration Cross-Origin

1. Connectez-vous au Cloudflare Dashboard
2. Cliquez sur R2 Storage et créez un bucket.
3. Créez un API token
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Enregistrez toutes les informations après création ; vous en aurez besoin par la suite
5. Configurez les règles Cross-Origin : cliquez sur le bucket concerné, ouvrez Settings et modifiez la politique CORS comme ci-dessous :

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://replace-with-your-frontend-domain"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## Récupération de l'API B2 et configuration Cross-Origin

1. Si vous n'avez pas de compte B2, [inscrivez-vous](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) d'abord, puis créez un bucket.
   ![B2賬號註冊](./images/B2/B2-1.png)
2. Cliquez sur Application Key dans la barre latérale, puis sur Create Key et suivez l'illustration.
   ![B2key](./images/B2/B2-2.png)
3. Configurez le Cross-Origin B2 ; la configuration CORS de B2 est plus complexe, soyez attentif
   ![B2cors](./images/B2/B2-3.png)
4. Vous pouvez d'abord essayer les options 1 ou 2 et vérifier sur la page de téléversement si l'envoi fonctionne. Si la console F12 affiche des erreurs Cross-Origin, utilisez l'option 3. Pour une solution définitive, utilisez directement l'option 3.

   ![B21](./images/B2/B2-4.png)

Concernant l'option 3, comme le panneau ne permet pas de la configurer, vous devez la paramétrer manuellement en [téléchargeant l'outil B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Pour plus de détails, consultez : "https://docs.cloudreve.org/zh/usage/storage/b2".

Après le téléchargement, dans le répertoire correspondant sous CMD, saisissez les commandes suivantes :

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Sous Windows, utilisez `.\b2-windows.exe xxx` ;
la CLI Python s'utilise de manière similaire :

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Remplacez `<bucketName>` par le nom de votre bucket. Pour `allowedOrigins`, vous pouvez restreindre les origines selon vos besoins ; ici, toutes sont autorisées.

5. Configuration Cross-Origin terminée

## Accès à l'API MinIO et configuration Cross-Origin

1. **Déployer le serveur MinIO**

   Utilisez la configuration Docker Compose suivante (référence) pour déployer rapidement MinIO :

   ```yaml
   version: "3"

   services:
     minio:
       image: minio/minio:RELEASE.2025-02-18T16-25-55Z
       container_name: minio-server
       command: server /data --console-address :9001 --address :9000
       environment:
         - MINIO_ROOT_USER=minioadmin # Admin username
         - MINIO_ROOT_PASSWORD=minioadmin # Admin password
         - MINIO_BROWSER=on
         - MINIO_SERVER_URL=https://minio.example.com # S3 API access URL
         - MINIO_BROWSER_REDIRECT_URL=https://console.example.com # Console access URL
       ports:
         - "9000:9000" # S3 API port
         - "9001:9001" # Console port
       volumes:
         - ./data:/data
         - ./certs:/root/.minio/certs # SSL certificates (if needed)
       restart: always
   ```

   Exécutez `docker-compose up -d` pour démarrer le service.

2. **Configurer le proxy inverse (Référence)**

   Pour assurer le bon fonctionnement de MinIO, en particulier l'aperçu des fichiers, configurez correctement le proxy inverse. Paramètres OpenResty/Nginx recommandés :

   **Proxy inverse de l'API S3 MinIO (minio.example.com)** :

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # HTTP optimization
       proxy_http_version 1.1;
       proxy_set_header Connection "";  # Enable HTTP/1.1 keepalive

       # Critical: Resolve 403 errors & preview issues
       proxy_cache off;
       proxy_buffering off;
       proxy_request_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

   **Proxy inverse de la console MinIO (console.example.com)** :

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9001;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # WebSocket support
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";

       # Critical settings
       proxy_cache off;
       proxy_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

3. **Accéder à la console pour créer des buckets et des clés d'accès**

   Pour une configuration détaillée, consultez la documentation officielle :  
   https://min.io/docs/minio/container/index.html  
   CN : https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Configuration supplémentaire (Optionnelle)**

   Les origines autorisées doivent inclure votre domaine frontend.  
   ![minio-2](./images/minio-2.png)

5. **Configurer MinIO dans CloudHarbor**

    - Connectez-vous au panneau d'administration de CloudHarbor
    - Allez dans « S3 Storage Settings » → « Add Storage Configuration »
    - Sélectionnez « Other S3-compatible service » comme fournisseur
    - Saisissez les informations :
        - Name : Nom personnalisé
        - Endpoint URL : URL du service MinIO (ex. `https://minio.example.com`)
        - Bucket Name : Bucket créé au préalable
        - Access Key ID : Votre Access Key
        - Secret Key : Votre Secret Key
        - Region : Laisser vide
        - Path-Style Access : DOIT ÊTRE ACTIVÉ !
    - Cliquez sur « Test Connection » pour vérifier
    - Enregistrez les paramètres

6. **Dépannage**

    - **Remarque** : Si vous utilisez le CDN de Cloudflare, vous devrez peut-être ajouter `proxy_set_header Accept-Encoding "identity"`, et des problèmes de mise en cache peuvent survenir. Il est recommandé d'utiliser uniquement la résolution DNS.
    - **Erreur 403** : Vérifiez que le proxy inverse inclut bien `proxy_cache off` et `proxy_buffering off`
    - **Problèmes d'aperçu** : Vérifiez que `MINIO_SERVER_URL` et `MINIO_BROWSER_REDIRECT_URL` sont correctement définis
    - **Échecs de téléversement** : Vérifiez les règles CORS ; les origines autorisées doivent inclure le domaine du frontend
    - **Console inaccessible** : Vérifiez la configuration WebSocket, notamment `Connection "upgrade"`

## D'autres configurations S3 arriveront bientôt......

</details>

<details>
<summary><b>👉 Guide de configuration WebDAV</b></summary>

## Guide de configuration et d'utilisation de WebDAV

CloudHarbor offre une prise en charge simple du protocole WebDAV, vous permettant de monter vos espaces de stockage comme lecteurs réseau afin d'accéder aux fichiers et de les gérer directement depuis votre gestionnaire de fichiers.

### Informations de base du service WebDAV

- **URL de base WebDAV** : `https://your-backend-domain/dav`
- **Méthodes d'authentification prises en charge** :
    - Authentification Basic (nom d'utilisateur + mot de passe)
- **Types de permissions pris en charge** :
    - Comptes administrateur - Tous les droits d'opération
    - Clés API - Nécessite l'activation de la permission de montage (`mount_permission`)

### Configuration des permissions

#### 1. Accès par compte administrateur

Utilisez le compte et le mot de passe administrateur pour accéder directement au service WebDAV :

- **Nom d'utilisateur** : Nom d'utilisateur administrateur
- **Mot de passe** : Mot de passe administrateur

#### 2. Accès par clé API (Recommandé)

Pour une méthode d'accès plus sûre, il est recommandé de créer une clé API dédiée :

1. Connectez-vous à l'interface d'administration
2. Accédez à « API Key Management »
3. Créez une nouvelle clé API et **assurez-vous que « Mount Permission » est activé**
4. Mode d'utilisation :
    - **Nom d'utilisateur** : Valeur de la clé API
    - **Mot de passe** : La même valeur de clé API que le nom d'utilisateur

### Configuration du proxy inverse NGINX

Si vous utilisez NGINX comme proxy inverse, une configuration WebDAV spécifique doit être ajoutée pour garantir le bon fonctionnement de toutes les méthodes WebDAV :

```nginx
# WebDAV Configuration
location /dav {
    proxy_pass http://localhost:8787;  # Points to your backend service

    # WebDAV necessary headers
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    # WebDAV method support
    proxy_pass_request_headers on;

    # Support all WebDAV methods
    proxy_method $request_method;

    # Necessary header processing
    proxy_set_header Destination $http_destination;
    proxy_set_header Overwrite $http_overwrite;

    # Handle large files
    client_max_body_size 0;

    # Timeout settings
    proxy_connect_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_read_timeout 3600s;
}
```

### Problèmes courants et solutions

1. **Problèmes de connexion** :

    - Vérifiez que le format de l'URL WebDAV est correct
    - Vérifiez que les identifiants d'authentification sont valides
    - Vérifiez que la clé API dispose de la permission de montage

2. **Erreurs de permission** :

    - Confirmez que le compte possède les permissions requises
    - Les comptes administrateur doivent disposer de tous les droits
    - Les clés API doivent avoir la permission de montage explicitement activée

3. **⚠️⚠️ Problèmes de téléversement WebDAV** :

    - La taille de téléversement pour WebDAV déployé via Workers peut être limitée par le CDN de CF à environ 100 Mo, entraînant une erreur 413.
    - Pour les déploiements Docker, il suffit de veiller à la configuration du proxy Nginx ; tout mode de téléversement est pris en charge.

</details>

## 🔧 Stack technique

### Frontend

- **Framework** : Vue.js 3 + Vite
- **Styles** : TailwindCSS
- **Éditeur** : Vditor
- **Internationalisation** : Vue-i18n
- **Graphiques** : Chart.js + Vue-chartjs

### Backend

- **Runtime** : Cloudflare Workers
- **Framework** : Hono
- **Base de données** : Cloudflare D1 (SQLite)
- **Stockage** : Plusieurs services compatibles S3 (prend en charge R2, B2, AWS S3)
- **Authentification** : Jetons JWT + clés API

## 💻 Développement

### Documentation API

[Documentation API](Api-doc.md)

[Documentation API de téléversement direct de fichiers sur le serveur](Api-s3_direct.md) - Description détaillée de l'interface de téléversement direct sur le serveur

### Configuration de l'environnement de développement local

1. **Cloner le dépôt du projet**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **Configurer le backend**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **Configurer le frontend**

   ```bash
   cd frontend
   npm install
   ```

4. **Configurer les variables d'environnement**

    - Dans le répertoire `backend`, créez un fichier `wrangler.toml` pour définir les variables d'environnement de développement
    - Dans le répertoire `frontend`, configurez le fichier `.env.development` pour définir les variables d'environnement du frontend

5. **Démarrer les serveurs de développement**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### Structure du projet

```
CloudHarbor/
├── frontend/                         # Frontend Vite + Vue 3 SPA
│   ├── src/
│   │   ├── api/                      # HTTP client & API services (no domain semantics)
│   │   ├── modules/                  # Domain modules layer (by business area)
│   │   │   ├── paste/                # Text sharing (editor / public view / admin)
│   │   │   ├── fileshare/            # File sharing (public page / admin)
│   │   │   ├── fs/                   # Mounted file system explorer (MountExplorer)
│   │   │   ├── upload/               # Upload controller & upload views
│   │   │   ├── storage-core/         # Storage drivers & Uppy wiring (low-level abstraction)
│   │   │   ├── security/             # Frontend auth bridge & Authorization header helpers
│   │   │   ├── pwa-offline/          # PWA offline queue & state
│   │   │   └── admin/                # Admin panel (dashboard / settings / key management, etc.)
│   │   ├── components/               # Reusable, cross-module UI components (no module imports)
│   │   ├── composables/              # Shared composition APIs (file-system / preview / upload, etc.)
│   │   ├── stores/                   # Pinia stores (auth / fileSystem / siteConfig, etc.)
│   │   ├── router/                   # Vue Router configuration (single entry for all views)
│   │   ├── pwa/                      # PWA state & installation prompts
│   │   ├── utils/                    # Utilities (clipboard / time / file icons, etc.)
│   │   ├── styles/                   # Global styles & Tailwind config entry
│   │   └── assets/                   # Static assets
│   ├── eslint.config.cjs             # Frontend ESLint config (including import boundaries)
│   ├── vite.config.js                # Vite build configuration
│   └── package.json
├── backend/                          # Backend (Cloudflare Workers / Docker runtime)
│   ├── src/
│   │   ├── routes/                   # HTTP routing layer (fs / files / pastes / admin / system, etc.)
│   │   │   ├── fs/                   # Mount FS APIs (list / read / write / search / share)
│   │   │   ├── files/                # File sharing APIs (public / protected)
│   │   │   ├── pastes/               # Text sharing APIs (public / protected)
│   │   │   ├── adminRoutes.js        # Generic admin routes
│   │   │   ├── apiKeyRoutes.js       # API key management routes
│   │   │   ├── mountRoutes.js        # Mount configuration routes
│   │   │   ├── systemRoutes.js       # System settings & dashboard stats
│   │   │   └── fsRoutes.js           # Unified FS entry aggregation
│   │   ├── services/                 # Domain services (pastes / files / system / apiKey, etc.)
│   │   ├── security/                 # Auth + authorization (AuthService / securityContext / authorize / policies)
│   │   ├── webdav/                   # WebDAV implementation & path handling
│   │   ├── storage/                  # Storage abstraction (S3 drivers, mount manager, file system ops)
│   │   ├── repositories/             # Data access layer (D1 + SQLite repositories)
│   │   ├── cache/                    # Cache & invalidation (mainly FS)
│   │   ├── constants/                # Constants (ApiStatus / Permission / DbTables / UserType, etc.)
│   │   ├── http/                     # Unified error types & response helpers
│   │   └── utils/                    # Utilities (common / crypto / environment, etc.)
│   ├── schema.sql                    # D1 / SQLite schema bootstrap
│   ├── wrangler.toml                 # Cloudflare Workers / D1 configuration
│   └── package.json
├── docs/                             # Architecture & design docs
│   ├── frontend-architecture-implementation.md    # Frontend layering & modules/* design
│   ├── frontend-architecture-optimization-plan.md # Frontend optimization plan (Phase 2/3)
│   ├── auth-permissions-design.md                # Auth & permissions system design
│   └── backend-error-handling-refactor.md        # Backend error handling refactor design
├── docker/                           # Docker & Compose deployment configs
├── images/                           # Screenshots used in README
├── Api-doc.md                        # API overview
├── Api-s3_direct.md                  # S3 direct upload API docs
└── README.md                         # Main project README
```

### Build Docker personnalisé

Si vous souhaitez personnaliser les images Docker ou déboguer pendant le développement, suivez ces étapes pour construire manuellement :

1. **Construire l'image backend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudharbor-backend:custom
   ```

2. **Construire l'image frontend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
   ```

3. **Docker Compose pour l'environnement de développement**

   Créez un fichier `docker-compose.dev.yml` :

   ```yaml
   version: "3.8"

   services:
     frontend:
       build:
         context: .
         dockerfile: docker/frontend/Dockerfile
       environment:
         - BACKEND_URL=http://backend:8787
       ports:
         - "80:80"
       depends_on:
         - backend

     backend:
       build:
         context: .
         dockerfile: docker/backend/Dockerfile
       environment:
         - NODE_ENV=development
         - RUNTIME_ENV=docker
         - PORT=8787
         - ENCRYPTION_SECRET=dev_secret_key
       volumes:
         - ./sql_data:/data
       ports:
         - "8787:8787"
   ```

   Démarrez l'environnement de développement :

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Licence

Apache License 2.0

Ce projet est publié sous licence Apache 2.0 – consultez le fichier [LICENSE](LICENSE) pour plus de détails.

## ❤️ Contributions
- **Contributeurs** : Merci aux contributeurs suivants pour leurs contributions désintéressées à ce projet !

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**Si vous trouvez ce projet utile, n'hésitez pas à lui offrir une étoile gratuite ✨✨. Merci beaucoup !**
