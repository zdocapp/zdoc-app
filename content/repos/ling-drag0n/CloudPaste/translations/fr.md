# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Outil serverless de gestion de fichiers et de partage Markdown, prenant en charge l'agrégation multi-stockage, l'aperçu en ligne de plus de 30 formats de fichiers et le montage WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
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

- **Edge Computing** : Basé sur Cloudflare Workers, WorkFlow et la base de données D1, avec plus de 300 nœuds mondiaux pour des réponses de proximité
- **Zéro maintenance** : Aucune gestion de serveur requise, mise à l'échelle automatique, facturation à la requête
- **Déploiement intégré** : Frontend et backend regroupés dans le même Worker, économisant temps et efforts
- **Déploiement séparé** : Séparation optionnelle frontend-backend, adaptable avec souplesse aux besoins personnels

### Support multi-stockage

- **Compatible S3** : Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO, etc.
- **Intégration stockage cloud** : WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (lecture seule), etc.
- **Stockage local** : Le déploiement Docker prend en charge le système de fichiers local
- **Téléversement intelligent** : Téléversement direct pré-signé côté frontend + téléversement en streaming + reprise par morceaux avec progression en temps réel, minimisant les limites de CF
- **Aperçu de fichiers** : Prise en charge directe de l'aperçu pour plus de 30 formats (images, vidéos, audio, PDF, Office, code, livres numériques, etc.), les autres formats peuvent être prévisualisés via intégration IFrame externe avec [KKFileview](https://github.com/kekingcn/kkFileView)
- **Tâches planifiées** : Prise en charge de tâches automatisées telles que le nettoyage des sessions de téléversement, la synchronisation du stockage, la reconstruction de l'index de recherche, etc.
- **Gestion unifiée** : Configuration visuelle pour plusieurs stockages, bascule souple des sources de stockage par défaut

### Éditeur Markdown puissant

- **Intégration Vditor** : Prise en charge du Markdown style GitHub, formules mathématiques, organigrammes, cartes mentales
- **Aperçu en temps réel** : Expérience d'édition WYSIWYG
- **Export multi-formats** : Export en un clic vers PDF, HTML, PNG, Word
- **Partage sécurisé** : Protection par mot de passe, durée d'expiration, limitation du nombre d'accès
- **Liens directs bruts** : Similaire à GitHub Raw, adapté à l'hébergement de fichiers de configuration

### Support du protocole WebDAV

- **Protocole standard** : Prend en charge le montage en tant que lecteur réseau avec n'importe quel client WebDAV
- **Opérations complètes** : Création de répertoires, téléversement de fichiers, suppression, renommage, déplacement
- **Contrôle des permissions** : Autorisation par clé API, contrôle d'accès granulaire
- **Optimisation du cache** : TTL configurable, réduisant les requêtes vers l'amont

### Gestion flexible des permissions

- **Clés API** : Créez des clés lecture/écriture multi-permissions, liées à des chemins de stockage spécifiques
- **Contrôle temporel** : Période de validité personnalisée, expiration automatique et révocation manuelle
- **Authentification JWT** : Système d'authentification administrateur sécurisé
- **Support PWA** : Peut être installé comme application de bureau, utilisable hors ligne

### Plusieurs méthodes de déploiement

- **Déploiement automatique** : Déploiement en un clic via GitHub Actions, prend en charge le déclenchement automatique
- **Déploiement manuel** : Déploiement via Wrangler CLI, flexible et maîtrisable
- **Déploiement Docker** : Images frontend et backend + démarrage en un clic avec Docker Compose
- **Multi-plateformes** : Prend en charge Cloudflare, Vercel, ClawCloud, HuggingFace, etc.

## 🚀 Guide de déploiement

### Prérequis

Avant de commencer le déploiement, assurez-vous d'avoir préparé les éléments suivants :

- [ ] Compte [Cloudflare](https://dash.cloudflare.com) (requis)
- [ ] Si vous utilisez R2 : Activer le service **Cloudflare R2** et créer un bucket (nécessite un moyen de paiement)
- [ ] Si vous utilisez Vercel : Créer un compte [Vercel](https://vercel.com)
- [ ] Informations de configuration pour d'autres services de stockage S3 :
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Le tutoriel suivant peut être obsolète. Pour plus de détails, consultez : [Documentation de déploiement en ligne de Cloudpaste](https://doc.cloudpaste.qzz.io)**

<details>
<summary><b>👉 Voir le guide complet de déploiement</b></summary>

### 📑 Table des matières

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Déploiement automatisé via Action

L'utilisation de GitHub Actions permet le déploiement automatique de votre application après l'envoi du code. CloudPaste propose deux architectures de déploiement au choix.

### Choix de l'architecture de déploiement

#### 🔄 Déploiement unifié (recommandé)

**Frontend et backend déployés sur le même Cloudflare Worker**

✨ **Avantages :**
- **Même origine (Same Origin)** - Aucun problème CORS, configuration plus simple
- **Coût réduit** - Les requêtes de navigation sont gratuites, économisant plus de 60 % par rapport au déploiement séparé
- **Déploiement plus simple** - Déployez frontend et backend en une seule fois, sans gérer plusieurs services
- **Meilleures performances** - Frontend et backend sur le même Worker, temps de réponse plus rapide

#### 🔀 Déploiement séparé

**Backend déployé sur Cloudflare Workers, frontend déployé sur Cloudflare Pages**

✨ **Avantages :**
- **Gestion flexible** - Déploiement indépendant, sans interférence mutuelle
- **Collaboration en équipe** - Frontend et backend peuvent être maintenus par des équipes différentes
- **Évolutivité** - Le frontend peut facilement basculer vers d'autres plateformes (ex. Vercel)

---

### Configurer le dépôt GitHub

#### 1️⃣ Forker ou cloner le dépôt

Visitez et forkez le dépôt : [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ Configurer les GitHub Secrets

Accédez aux paramètres de votre dépôt GitHub : **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Ajoutez les Secrets suivants :

| Nom du Secret           | Requis   | Objectif                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Jeton API Cloudflare (requiert les permissions Workers, D1 et Pages)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | ID de compte Cloudflare                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | Clé pour chiffrer les données sensibles (générée automatiquement si non fournie)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | Jeton GitHub pour le panneau de contrôle de déploiement (requis uniquement lors de l'utilisation du panneau de contrôle, sinon ignorer) |

#### 3️⃣ Obtenir le jeton API Cloudflare

**Obtenir le jeton API :**

1. Visitez [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Cliquez sur **Create Token**
3. Sélectionnez le modèle **Edit Cloudflare Workers**
4. **Ajoutez des permissions supplémentaires** :
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (en cas de déploiement séparé)
5. Cliquez sur **Continue to summary** → **Create Token**
6. **Copiez le jeton** et enregistrez-le dans GitHub Secrets

![D1 Permission](./images/D1.png)

**Obtenir l'ID de compte :**

1. Visitez le [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Trouvez **Account ID** dans la barre latérale droite
3. Cliquez pour copier et enregistrez dans GitHub Secrets

#### 4️⃣ (Optionnel) Configurer le panneau de contrôle de déploiement

Si vous souhaitez utiliser le panneau de contrôle visuel pour gérer les interrupteurs d'auto-déploiement, une configuration supplémentaire est nécessaire :

**Créer un GitHub Personal Access Token :**

1. Visitez [GitHub Token Settings](https://github.com/settings/tokens)
2. Cliquez sur **Generate new token** → **Generate new token (classic)**
3. Définissez le nom du jeton (ex. `CloudPaste Deployment Control`)
4. Sélectionnez les permissions :
    - ✅ **repo** (Accès complet au dépôt)
    - ✅ **workflow** (Permissions de workflow)
5. Cliquez sur **Generate token**
6. Copiez le jeton et enregistrez-le comme Secret `ACTIONS_VAR_TOKEN`

**Utiliser le panneau de contrôle :**

1. Allez dans l'onglet **Actions** du dépôt
2. Dans la liste des workflows à gauche, cliquez sur **🎛️ Deployment Control Panel**
3. Cliquez sur **Run workflow** → **Run workflow** à droite
4. Dans la fenêtre contextuelle, sélectionnez la méthode de déploiement à activer/désactiver
5. Cliquez sur **Run workflow** pour appliquer la configuration
6. Après mise à jour de l'état de l'interrupteur, le panneau de contrôle déclenchera automatiquement une fois le workflow de déploiement correspondant (le déploiement effectif dépend de l'état actuel de l'interrupteur)

---

### 🔄 Tutoriel de déploiement unifié (recommandé)

#### Étapes de déploiement

1️⃣ **Configurer les GitHub Secrets** (voir la section de configuration ci-dessus)

2️⃣ **Déclencher le workflow de déploiement**

Méthode 1 : Déclenchement manuel (recommandé pour le premier déploiement)

- Allez dans l'onglet **Actions** du dépôt
- Cliquez sur **Deploy SPA CF Workers[一体化部署]** à gauche
- Cliquez sur **Run workflow** à droite → sélectionnez la branche `main` → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **SPA Unified Auto Deploy**
- Ensuite, le déploiement se déclenchera automatiquement lors d'un push dans le répertoire `frontend/` ou `backend/` sur la branche `main`

> Remarque : Lorsque vous exécutez manuellement **Deploy SPA CF Workers[一体化部署]** depuis la page Actions, il **déploie toujours une fois quel que soit l'interrupteur d'auto-déploiement**. Le comportement automatique (déclenché par push ou panneau de contrôle) reste contrôlé par l'interrupteur `SPA_DEPLOY`.

3️⃣ **Attendre la fin du déploiement**

Le processus de déploiement prend environ 3 à 5 minutes. Le workflow effectuera automatiquement les étapes suivantes :

- ✅ Compiler les ressources statiques du frontend
- ✅ Installer les dépendances du backend
- ✅ Créer/vérifier la base de données D1
- ✅ Initialiser le schéma de base de données
- ✅ Définir le secret de chiffrement
- ✅ Déployer sur Cloudflare Workers

4️⃣ **Obtenir l'URL de déploiement**

Après un déploiement réussi, vous verrez une sortie similaire dans le journal Actions :

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

Votre CloudPaste a été déployé avec succès ! Visitez l'URL ci-dessus pour l'utiliser.

#### Déploiement terminé

**Visitez votre application :** `https://cloudpaste-spa.your-account.workers.dev`

**Configuration post-déploiement :**

1. La base de données sera automatiquement initialisée lors de la première visite
2. Connectez-vous avec le compte administrateur par défaut :
    - Nom d'utilisateur : `admin`
    - Mot de passe : `admin123`
3. **⚠️ Important : Changez immédiatement le mot de passe administrateur par défaut !**
4. Configurez votre service de stockage compatible S3 dans le panneau d'administration
5. (Optionnel) Associez un domaine personnalisé dans le tableau de bord Cloudflare

**Rappel des avantages :**
- ✅ Même origine pour le frontend et le backend, aucun problème CORS
- ✅ Les requêtes de navigation sont gratuites, réduisant les coûts de plus de 60 %
- ✅ Déploiement en une seule fois, gestion simple

---

### 🔀 Tutoriel de déploiement séparé

Si vous choisissez le déploiement séparé, suivez ces étapes :

#### Déploiement du backend

1️⃣ **Configurer les GitHub Secrets** (voir la section de configuration ci-dessus)

2️⃣ **Déclencher le déploiement du backend**

Méthode 1 : Déclenchement manuel

- Allez dans l'onglet **Actions** du dépôt
- Cliquez sur **Deploy Backend CF Workers[Worker后端分离部署]** à gauche
- Cliquez sur **Run workflow** → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **Backend Separated Auto Deploy**
- Le déploiement se déclenchera automatiquement lors d'un push de code dans le répertoire `backend/`

3️⃣ **Attendre la fin du déploiement**

Le workflow effectuera automatiquement :

- ✅ Créer/vérifier la base de données D1
- ✅ Initialiser le schéma de base de données
- ✅ Définir le secret de chiffrement
- ✅ Déployer le Worker sur Cloudflare

4️⃣ **Noter l'URL du backend**

Après un déploiement réussi, notez l'URL de votre Worker backend :
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Important : Mémorisez votre domaine backend, vous en aurez besoin pour le déploiement du frontend !</span>**

#### Déploiement du frontend

##### Cloudflare Pages

1️⃣ **Déclencher le déploiement du frontend**

Méthode 1 : Déclenchement manuel

- Allez dans l'onglet **Actions** du dépôt
- Cliquez sur **Deploy Frontend CF Pages[Pages前端分离部署]** à gauche
- Cliquez sur **Run workflow** → **Run workflow**

Méthode 2 : Déclenchement automatique

- Utilisez le panneau de contrôle de déploiement pour activer **Frontend Separated Auto Deploy**
- Le déploiement se déclenchera automatiquement lors d'un push de code dans le répertoire `frontend/`

> Remarque : Lorsque vous exécutez manuellement les workflows de déploiement **Backend** ou **Frontend** depuis la page Actions, ils **déploient toujours une fois quel que soit l'interrupteur d'auto-déploiement**. Le comportement automatique est contrôlé par les interrupteurs `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Configurer les variables d'environnement**

**Étape obligatoire : Après le déploiement du frontend, vous devez configurer manuellement l'adresse du backend !**

1. Connectez-vous au [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Naviguez vers **Pages** → **cloudpaste-frontend**
3. Cliquez sur **Settings** → **Environment variables**
4. Ajoutez une variable d'environnement :
    - **Name** : `VITE_BACKEND_URL`
    - **Value** : Votre URL du Worker backend (ex. `https://cloudpaste-backend.your-account.workers.dev`)
    - **Remarque** : Pas de `/` final, domaine personnalisé recommandé

**<span style="color:red">⚠️ Vous devez renseigner le domaine backend complet, format : https://xxxx.com</span>**

3️⃣ **Redéployer le frontend**

**Important : Après avoir configuré les variables d'environnement, vous devez relancer le workflow frontend !**

- Retournez dans GitHub Actions
- Déclenchez manuellement à nouveau le workflow **Deploy Frontend CF Pages**
- Cela est nécessaire pour charger la configuration du domaine backend

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Accéder à l'application**

URL de déploiement du frontend : `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ Veuillez suivre strictement les étapes, sinon le chargement du domaine backend échouera !</span>**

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
    - Value : Votre URL du Worker backend
4. Cliquez sur le bouton **Deploy** pour déployer

**☝️ Choisissez soit Cloudflare Pages, soit Vercel**

**<span style="color:red">⚠️ Avis de sécurité : Veuillez changer immédiatement le mot de passe administrateur par défaut après l'initialisation du système (nom d'utilisateur : admin, mot de passe : admin123).</span>**

---

## Déploiement manuel

CloudPaste prend en charge deux méthodes de déploiement manuel : le déploiement unifié (recommandé) et le déploiement séparé.

### 🔄 Déploiement manuel unifié (recommandé)

Le déploiement unifié déploie le frontend et le backend sur le même Cloudflare Worker, offrant une configuration plus simple et des coûts réduits.

#### Étape 1 : Cloner le dépôt

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### Étape 2 : Compiler le frontend

```bash
cd frontend
npm install
npm run build
cd ..
```

**Vérifier la sortie de compilation :** Assurez-vous que le répertoire `frontend/dist` existe et contient `index.html`

#### Étape 3 : Configurer le backend

```bash
cd backend
npm install
npx wrangler login
```

#### Étape 4 : Créer la base de données D1

```bash
npx wrangler d1 create cloudpaste-db
```

Notez le `database_id` dans la sortie (ex. `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Étape 5 : Initialiser la base de données

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### Étape 6 : Configurer `wrangler.spa.toml`

Éditez le fichier `backend/wrangler.spa.toml` et modifiez l'ID de base de données :

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Étape 7 : Déployer sur Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Après un déploiement réussi, vous verrez l'URL de votre application :

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### Déploiement terminé !

**Visitez votre application :** Ouvrez l'URL ci-dessus pour utiliser CloudPaste

**Configuration post-déploiement :**
1. La base de données sera automatiquement initialisée lors de la première visite
2. Connectez-vous avec le compte administrateur par défaut (nom d'utilisateur : `admin`, mot de passe : `admin123`)
3. **⚠️ Changez immédiatement le mot de passe administrateur par défaut !**
4. Configurez un service de stockage compatible S3 dans le panneau d'administration
5. (Optionnel) Associez un domaine personnalisé dans Cloudflare Dashboard

**<span style="color:red">⚠️ Avis de sécurité : Veuillez changer immédiatement le mot de passe administrateur par défaut après l'initialisation du système.</span>**

---

### 🔀 Déploiement manuel séparé

Si vous devez déployer et gérer le frontend et le backend indépendamment, vous pouvez choisir la méthode de déploiement séparé.

#### Déploiement manuel du backend

1. Cloner le dépôt

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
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
   npx wrangler d1 create cloudpaste-db
   ```

   Notez l'ID de base de données dans la sortie.

5. Modifier la configuration `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Déployer le Worker

   ```bash
   npx wrangler deploy
   ```

   Notez l'URL dans la sortie ; c'est votre adresse API backend.

7. Initialiser la base de données (automatique)
   Visitez l'URL de votre Worker pour déclencher l'initialisation :

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Important : Mémorisez votre domaine backend, vous en aurez besoin pour le déploiement du frontend !</span>**

#### Déploiement manuel du frontend

#### Cloudflare Pages

1. Préparer le code frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Configurer les variables d'environnement
   Créez ou modifiez le fichier `.env.production` :

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Compiler le projet frontend

   ```bash
   npm run build
   ```

   [Faites attention lors de la compilation !!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Déployer sur Cloudflare Pages

   **Méthode 1** : Via Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **Méthode 2** : Via Cloudflare Dashboard

    1. Connectez-vous au [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Sélectionnez « Pages »
    3. Cliquez sur « Create a project » → « Direct Upload »
    4. Téléversez les fichiers du répertoire `dist`
    5. Définissez le nom du projet (ex. « cloudpaste-frontend »)
    6. Cliquez sur « Save and Deploy »

#### Vercel

1. Préparer le code frontend

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Installer et se connecter à Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Configurer les variables d'environnement, comme pour Cloudflare Pages
4. Compiler et déployer

   ```bash
   vercel --prod
   ```

   Suivez les invites pour configurer le projet.

---

## Tutoriel de déploiement ClawCloud CloudPaste

#### 10 Go de trafic gratuit par mois, adapté uniquement à un usage léger

###### Étape 1 :

Lien d'inscription : [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (sans #AFF)
Aucune carte bancaire requise ; tant que la date d'inscription de votre compte GitHub date de plus de 180 jours, vous recevez 5 $ de crédit chaque mois.

###### Étape 2 :

Après l'inscription, cliquez sur APP Launchpad sur la page d'accueil, puis cliquez sur create app en haut à droite

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Étape 3 :

Déployez d'abord le backend, comme illustré sur la figure (à titre indicatif uniquement) :
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Le stockage des données du backend se trouve ici :
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Étape 4 :

Ensuite le frontend, comme illustré sur la figure (à titre indicatif uniquement) :
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Le déploiement est terminé et prêt à l'emploi, des noms de domaine personnalisés peuvent être configurés selon les besoins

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

Le backend CloudPaste peut être déployé rapidement à l'aide de l'image Docker officielle.

1. Créer le répertoire de stockage des données

   ```bash
   mkdir -p sql_data
   ```

2. Lancer le conteneur backend

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   Notez l'URL de déploiement (ex. `http://your-server-ip:8787`), qui sera nécessaire pour le déploiement du frontend.

**<span style="color:red">⚠️ Conseil de sécurité : Veillez à personnaliser ENCRYPTION_SECRET et à le conserver en sécurité, car cette clé sert à chiffrer les données sensibles.</span>**

### Déploiement Docker du frontend

Le frontend utilise Nginx pour servir les fichiers et configure l'adresse de l'API backend au démarrage.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ Remarque : BACKEND_URL doit inclure l'URL complète (y compris le protocole http:// ou https://)</span>**
**<span style="color:red">⚠️ Rappel de sécurité : Veuillez changer immédiatement le mot de passe administrateur par défaut après l'initialisation du système (Nom d'utilisateur : admin, Mot de passe : admin123).</span>**

### Mise à jour de l'image Docker

Lorsqu'une nouvelle version du projet est publiée, vous pouvez mettre à jour votre déploiement Docker en suivant ces étapes :

1. Récupérer les dernières images

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. Arrêter et supprimer les anciens conteneurs

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. Démarrer de nouveaux conteneurs avec les mêmes commandes run que ci-dessus (en conservant le répertoire de données et la configuration)

## Déploiement en un clic avec Docker Compose

L'utilisation de Docker Compose vous permet de déployer les services frontend et backend en un clic, ce qui constitue la méthode recommandée la plus simple.

1. Créer un fichier `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: dragon730/cloudpaste-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudpaste-network
    restart: unless-stopped

  backend:
    image: dragon730/cloudpaste-backend:latest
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
      - cloudpaste-network
    restart: unless-stopped

networks:
  cloudpaste-network:
    driver: bridge
```

2. Démarrer les services

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Rappel de sécurité : Veuillez changer immédiatement le mot de passe administrateur par défaut après l'initialisation du système (Nom d'utilisateur : admin, Mot de passe : admin123).</span>**

3. Accéder aux services

Frontend : `http://your-server-ip:80`
Backend : `http://your-server-ip:8787`

### Mise à jour de Docker Compose

Lorsque vous devez mettre à jour vers une nouvelle version :

1. Récupérer les dernières images

   ```bash
   docker-compose pull
   ```

2. Recréer les conteneurs avec les nouvelles images (en conservant les volumes de données)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Astuce : En cas de changements de configuration, vous devrez peut-être sauvegarder les données et modifier le fichier docker-compose.yml</span>**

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
        client_max_body_size 0;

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
<summary><b>👉 Guide de configuration Cross-Origin S3</b></summary>

## Récupération de l'API R2 et configuration Cross-Origin

1. Connectez-vous au Cloudflare Dashboard
2. Cliquez sur R2 Storage et créez un bucket.
3. Créez un jeton API
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Enregistrez toutes les données après la création ; vous en aurez besoin plus tard
5. Configurez les règles cross-origin : cliquez sur le bucket correspondant, cliquez sur Settings, modifiez la politique CORS comme indiqué ci-dessous :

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
   ![B2账号注册](./images/B2/B2-1.png)
2. Cliquez sur Application Key dans la barre latérale, cliquez sur Create Key et suivez l'illustration.
   ![B2key](./images/B2/B2-2.png)
3. Configurez le cross-origin B2 ; la configuration cross-origin B2 est plus complexe, prenez note
   ![B2cors](./images/B2/B2-3.png)
4. Vous pouvez d'abord essayer les options 1 ou 2, aller sur la page de téléversement et voir si vous pouvez téléverser. Si la console F12 affiche des erreurs cross-origin, utilisez l'option 3. Pour une solution permanente, utilisez directement l'option 3.

   ![B21](./images/B2/B2-4.png)

Concernant la configuration de l'option 3, comme le panneau ne permet pas de la configurer, vous devez configurer manuellement en [téléchargeant l'outil B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Pour plus de détails, consultez : "https://docs.cloudreve.org/zh/usage/storage/b2".

Après le téléchargement, dans le répertoire de téléchargement correspondant sous CMD, saisissez les commandes suivantes :

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Configuration Windows, utilisez ".\b2-windows.exe xxx",
Python CLI serait similaire :

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Remplacez <bucketName> par le nom de votre bucket. Pour `allowedOrigins` dans l'autorisation cross-origin, vous pouvez configurer selon vos besoins ; ici tout est autorisé.

5. Configuration cross-origin terminée

## Accès API MinIO et configuration Cross-Origin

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

2. **Configurer le proxy inverse (référence)**

   Pour garantir le bon fonctionnement de MinIO, en particulier l'aperçu des fichiers, configurez correctement le proxy inverse. Paramètres OpenResty/Nginx recommandés :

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

3. **Accéder à la console pour créer des Buckets et Access Keys**

   Pour une configuration détaillée, consultez la documentation officielle :  
   https://min.io/docs/minio/container/index.html  
   CN : https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Configuration supplémentaire (optionnelle)**

   Allowed origins doit inclure votre domaine frontend.  
   ![minio-2](./images/minio-2.png)

5. **Configurer MinIO dans CloudPaste**

    - Connectez-vous au panneau d'administration CloudPaste
    - Allez dans « S3 Storage Settings » → « Add Storage Configuration »
    - Sélectionnez « Other S3-compatible service » comme fournisseur
    - Saisissez les détails :
        - Name : Nom personnalisé
        - Endpoint URL : URL du service MinIO (ex. `https://minio.example.com`)
        - Bucket Name : Bucket pré-créé
        - Access Key ID : Votre Access Key
        - Secret Key : Votre Secret Key
        - Region : Laisser vide
        - Path-Style Access : DOIT ÊTRE ACTIVÉ !
    - Cliquez sur « Test Connection » pour vérifier
    - Enregistrez les paramètres

6. **Dépannage**

    - **Remarque** : Si vous utilisez le CDN de Cloudflare, vous devrez peut-être ajouter `proxy_set_header Accept-Encoding "identity"`, et tenir compte des problèmes de mise en cache. Il est recommandé d'utiliser uniquement la résolution DNS.
    - **Erreur 403** : Assurez-vous que le proxy inverse inclut `proxy_cache off` et `proxy_buffering off`
    - **Problèmes d'aperçu** : Vérifiez que `MINIO_SERVER_URL` et `MINIO_BROWSER_REDIRECT_URL` sont correctement définis
    - **Échecs de téléversement** : Vérifiez les paramètres CORS ; allowed origins doit inclure le domaine frontend
    - **Console inaccessible** : Vérifiez la configuration WebSocket, notamment `Connection "upgrade"`

## D'autres configurations liées à S3 à venir......

</details>

<details>
<summary><b>👉 Guide de configuration WebDAV</b></summary>

## Guide de configuration et d'utilisation de WebDAV

CloudPaste offre une prise en charge simple du protocole WebDAV, vous permettant de monter des espaces de stockage comme lecteurs réseau pour accéder aux fichiers et les gérer facilement directement depuis vos gestionnaires de fichiers.

### Informations de base du service WebDAV

- **URL de base WebDAV** : `https://your-backend-domain/dav`
- **Méthodes d'authentification prises en charge** :
    - Authentification basique (nom d'utilisateur+mot de passe)
- **Types de permissions pris en charge** :
    - Comptes administrateurs - Permissions d'opération complètes
    - Clés API - Nécessite la permission de montage activée (mount_permission)

### Configuration des permissions

#### 1. Accès par compte administrateur

Utilisez le compte et le mot de passe administrateur pour accéder directement au service WebDAV :

- **Nom d'utilisateur** : Nom d'utilisateur administrateur
- **Mot de passe** : Mot de passe administrateur

#### 2. Accès par clé API (recommandé)

Pour une méthode d'accès plus sûre, il est recommandé de créer une clé API dédiée :

1. Connectez-vous à l'interface de gestion
2. Naviguez vers « API Key Management »
3. Créez une nouvelle clé API, **assurez-vous d'activer « Mount Permission »**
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

    - Confirmez que le format de l'URL WebDAV est correct
    - Vérifiez que les identifiants d'authentification sont valides
    - Vérifiez si la clé API dispose de la permission de montage

2. **Erreurs de permission** :

    - Confirmez que le compte dispose des permissions requises
    - Les comptes administrateurs doivent avoir toutes les permissions
    - Les clés API doivent avoir la permission de montage spécifiquement activée

3. **⚠️⚠️ Problèmes de téléversement WebDAV** :

    - La taille de téléversement pour WebDAV déployé via Workers peut être limitée par les restrictions CDN de CF à environ 100 Mo, entraînant une erreur 413.
    - Pour les déploiements Docker, faites simplement attention à la configuration du proxy nginx, tout mode de téléversement est acceptable

</details>

## 🔧 Stack technique

### Frontend

- **Framework** : Vue.js 3 + Vite
- **Style** : TailwindCSS
- **Éditeur** : Vditor
- **Internationalisation** : Vue-i18n
- **Graphiques** : Chart.js + Vue-chartjs

### Backend

- **Environnement d'exécution** : Cloudflare Workers
- **Framework** : Hono
- **Base de données** : Cloudflare D1 (SQLite)
- **Stockage** : Plusieurs services compatibles S3 (prend en charge R2, B2, AWS S3)
- **Authentification** : Jetons JWT + clés API

## 💻 Développement

### Documentation de l'API

[Documentation de l'API](Api-doc.md)

[Documentation de l'API de téléversement direct de fichiers sur le serveur](Api-s3_direct.md) - Description détaillée de l'interface de téléversement direct de fichiers sur le serveur

### Configuration de développement local

1. **Cloner le dépôt du projet**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **Configuration du backend**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **Configuration du frontend**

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
CloudPaste/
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

Si vous souhaitez personnaliser les images Docker ou déboguer pendant le développement, vous pouvez suivre ces étapes pour compiler manuellement :

1. **Compiler l'image backend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudpaste-backend:custom
   ```

2. **Compiler l'image frontend**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
   ```

3. **Docker Compose pour environnement de développement**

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

Ce projet est sous licence Apache License 2.0 - voir le fichier [LICENSE](LICENSE) pour plus de détails.

## ❤️ Contribution
- **Parrainage** : Maintenir le projet n'est pas facile. Si vous aimez ce projet, vous pouvez apporter un peu d'encouragement à l'auteur. Chaque soutien est ma motivation pour continuer~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **Sponsors** : Un immense merci aux sponsors suivants pour leur soutien à ce projet !!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **Contributeurs** : Merci aux contributeurs suivants pour leur contribution désintéressée à ce projet !

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**Si vous pensez que le projet est bon, j'espère que vous pourrez donner une étoile gratuite ✨✨, Merci beaucoup !**
