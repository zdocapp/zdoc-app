<div align="center">

<h1>Dish AI Commit Gen</h1>

Une puissante extension VSCode qui utilise la technologie de l'IA pour générer des messages de commit Git/SVN standardisés. Prend en charge plusieurs fournisseurs d'IA avec analyse intelligente du code et indexation sémantique.

[Signaler un bogue][github-issues-link] · [Demander une fonctionnalité][github-issues-link]

<!-- SHIELD GROUP -->

[![][github-contributors-shield]][github-contributors-link]
[![][github-forks-shield]][github-forks-link]
[![][github-stars-shield]][github-stars-link]
[![][github-issues-shield]][github-issues-link]
[![][vscode-marketplace-shield]][vscode-marketplace-link]
[![][total-installs-shield]][total-installs-link]
[![][avarage-rating-shield]][avarage-rating-link]
[![][github-license-shield]][github-license-link]

![Demo](images/demo.gif)

</div>

[English](README.md) | [简体中文](README.zh-CN.md)

<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=de) |
[Español](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=es) |
[français](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=fr) |
[日本語](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ja) |
[한국어](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ko) |
[Português](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=pt) |
[Русский](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=ru) |
[中文](https://www.readme-i18n.com/littleCareless/dish-ai-commit?lang=zh)



> 💡 **Pourquoi nous choisir ?** Par rapport aux autres outils de commit par IA, nous offrons la prise en charge la plus complète de fournisseurs d'IA, une analyse sémantique du code pionnière et des fonctionnalités de génération intelligente multidimensionnelles, faisant de nous le meilleur choix pour les développeurs.

## 🚀 Aperçu des fonctionnalités principales

- **Génération de commits par IA** : Création intelligente de messages de commit à partir des modifications de code avec analyse contextuelle
- **Prise en charge multi-VCS** : Fonctionne aussi bien avec les systèmes de contrôle de version Git que SVN
- **20+ fournisseurs d'IA** : OpenAI, Ollama, GitHub Copilot, Zhipu AI, DashScope, Gemini, Anthropic Claude, Mistral AI et plus encore (y compris des options gratuites, le déploiement local avec Ollama et des solutions d'entreprise telles qu'Azure OpenAI, Vertex AI, Cloudflare Workers AI)
- **Analyse sémantique du code** : Tree-sitter + base vectorielle Qdrant pour fournir un contexte précis lors de la génération des messages de commit
- **Prise en charge multilingue** : 19 langues, dont l'anglais et le chinois
- **Format de commit standardisé** : Respecte la spécification Conventional Commits avec correspondance intelligente des emojis
- **Génération de résumés de PR** : Génération automatique des titres et descriptions de PR à partir de l'historique des commits
- **Génération de noms de branche** : Nommage intelligent des branches selon les besoins ou les modifications de code
- **Génération de rapports hebdomadaires** : Résumés de travail et suivi d'avancement propulsés par l'IA
- **Revue de code** : Revue de code assistée par IA avec retours détaillés
- **Interface de chat interactive** : Génération de commits en temps réel en langage naturel
- **Interface de paramètres dynamique** : Interface de configuration générée automatiquement à partir d'un schéma
- **Prise en charge multi-dépôts** : Gérez plusieurs dépôts dans un seul espace de travail

## 🎯 Avantages uniques par rapport à la concurrence

### 1. **Prise en charge la plus complète de fournisseurs d'IA**
- Prise en charge de 10+ services d'IA majeurs, y compris des options gratuites
- Basculement en un clic entre différents modèles d'IA pour répondre à divers scénarios

### 2. **Analyse sémantique intelligente**
- Indexation sémantique du code pionnière basée sur tree-sitter
- Offre une compréhension plus précise des modifications de code et une analyse contextuelle

### 3. **Génération intelligente multidimensionnelle**
- Ne génère pas seulement des messages de commit, mais prend aussi en charge les résumés de PR, les noms de branche et les rapports hebdomadaires
- Solution tout-en-un pour les besoins de documentation des développeurs

### 4. **Fonctionnalités de niveau entreprise**
- Prise en charge des systèmes de contrôle de version SVN et Git
- Interface de configuration dynamique adaptée à la collaboration d'équipe
- Gestion complète des erreurs et mécanismes de retour utilisateur

## ✨ Nouveautés

- **Génération de résumés de PR** : Génère automatiquement les titres et descriptions de PR à partir de l'historique des commits Git.
- **Indexation et recherche sémantiques de code** : Utilise `tree-sitter` et une base de données vectorielle (Qdrant) pour indexer sémantiquement la base de code, offrant un contexte plus riche pour générer les messages de commit et les revues de code.
- **Mode Function Calling** : Une fonctionnalité expérimentale qui génère des messages de commit structurés grâce aux capacités d'appel de fonctions de l'IA.
- **Interface de paramètres dynamique** : L'interface de configuration du plugin est désormais générée dynamiquement à partir des définitions de configuration, offrant des options plus souples et détaillées.

## Fonctionnalités

### 🤖 Prise en charge complète des fournisseurs d'IA

Notre extension prend en charge 20+ fournisseurs d'IA, ce qui en fait le générateur de messages de commit par IA le plus complet disponible :

| Catégorie | Fournisseurs | Fonctionnalités clés | Idéal pour |
|----------|-----------|--------------|----------|
| **IA Premium** | OpenAI (GPT-3.5, GPT-4, GPT-4o, o1-preview, o1-mini) | Qualité maximale, modèles les plus récents | Usage en production, exigences de haute qualité |
| **Déploiement local** | Ollama, LM Studio | 100+ modèles open source, confidentialité totale | Environnements sensibles aux données, usage hors ligne |
| **Intégration VSCode** | GitHub Copilot | Service d'IA intégré à VSCode | Abonnés Copilot |
| **Services d'IA chinois** | Zhipu AI (GLM-4), DashScope (Alibaba), Doubao (ByteDance), Deepseek, Baidu Qianfan | Excellent traitement du chinois, support entreprise | Utilisateurs chinois, applications d'entreprise |
| **Services internationaux** | Gemini AI, Anthropic Claude, Mistral AI, SiliconFlow, OpenRouter | Portée mondiale, options de modèles variées | Équipes internationales, flexibilité des modèles |
| **Solutions d'entreprise** | Azure OpenAI, Vertex AI, Cloudflare Workers AI | Sécurité et conformité de niveau entreprise | Grandes organisations, exigences de conformité |
| **Open Source** | Together AI, X.AI (Grok), Groq, Prem AI | Rentable, porté par la communauté | Utilisateurs soucieux du budget, projets open source |

#### 🆓 Modèles d'IA gratuits

- **Zhipu AI (GLM-4-Flash)** : Quota gratuit mensuel fixe ([Obtenir une clé API](https://open.bigmodel.cn/usercenter/apikeys))
- **Gemini AI** : 1 500 requêtes gratuites par jour ([Obtenir une clé API](https://makersuite.google.com/app/apikey))
- **Ollama** : Déploiement local entièrement gratuit avec 100+ modèles
- **LM Studio** : Hébergement et gestion locaux gratuits de modèles

### 📝 Prise en charge des systèmes de contrôle de version

- **Git** : Prise en charge complète des dépôts Git avec fonctionnalités avancées
- **SVN** : Intégration complète de SVN avec génération de messages de commit
- **Multi-dépôts** : Gérez plusieurs dépôts dans un même espace de travail
- **Environnements mixtes** : Travaillez sans friction avec des projets Git et SVN

### 📊 Génération de rapports hebdomadaires

- **Résumés propulsés par l'IA** : Génère automatiquement des rapports de travail hebdomadaires complets
- **Suivi d'avancement** : Analyse l'historique des commits et les changements de code pour résumer la progression
- **Modèles personnalisables** : Créez des formats et structures de rapport personnalisés
- **Prise en charge multi-fournisseurs** : Utilisez n'importe quel fournisseur d'IA pris en charge pour générer les rapports
- **Options d'export** : Générez des rapports dans divers formats pour le partage

### 🌿 Génération de noms de branche

- **Nommage intelligent des branches** : Génère automatiquement des noms de branche standardisés selon les besoins
- **Plusieurs modes de saisie** : Génération à partir de descriptions de fonctionnalités ou de modifications de code
- **Conventions de nommage** : Prend en charge divers schémas et formats de noms de branche
- **Intégration IA** : Intégration fluide avec tous les fournisseurs d'IA pris en charge
- **Cohérence d'équipe** : Garantit un nommage homogène des branches au sein des équipes de développement

### 🧠 Analyse avancée du code et indexation sémantique

- **Intégration Tree-sitter** : Analyse approfondie du code pour 30+ langages de programmation
- **Base de données vectorielle** : Indexation sémantique du code propulsée par Qdrant pour une compréhension intelligente du contexte
- **Extraction de blocs sémantiques** : Identifie et extrait fonctions, classes, interfaces et méthodes
- **Collecte intelligente du contexte** : Analyse automatique des modifications de code et construction du contexte
- **Prise en charge multi-embedding** : Services d'embedding OpenAI, Ollama et compatibles OpenAI
- **Indexation incrémentale** : Mises à jour intelligentes uniquement pour les fichiers modifiés, améliorant les performances

### 🎨 Interface WebView moderne

- **Interface de chat interactive** : Génération de messages de commit en temps réel via une conversation en langage naturel
- **Interface de paramètres dynamique** : Interface de configuration générée automatiquement à partir de définitions de schémas
- **Prise en charge des thèmes** : Basculement thème clair/sombre intégré à VS Code
- **Design réactif** : UI moderne basée sur React avec style Tailwind CSS
- **Aperçu en temps réel** : Prévisualisation en direct et édition des messages de commit
- **Intégration à la palette de commandes** : Accès rapide à toutes les fonctionnalités via la palette de commandes VSCode

### ⚙️ Configuration de niveau entreprise

- **Configuration dynamique** : Paramètres pilotés par schéma avec validation automatique
- **Sélection de modèle** : Changement rapide de fournisseur et de modèle d'IA avec mise à jour en temps réel
- **Statistiques de jetons** : Suivi complet de l'utilisation et contrôle des coûts
- **Prompts personnalisés** : Prompts système personnalisés selon les scénarios et cas d'usage
- **Intégration à l'espace de travail** : Gestion et héritage de configuration spécifiques au projet
- **Validation de configuration** : Validation automatique des paramètres et des clés API

### 🌍 Génération multilingue de messages de commit

Prend en charge les 19 langues suivantes :

- Chinois simplifié (简体中文)
- Chinois traditionnel (繁體中文)
- Japonais (日本語)
- Coréen (한국어)
- Tchèque (Čeština)
- Allemand (Deutsch)
- Français (Français)
- Italien (Italiano)
- Néerlandais (Nederlands)
- Portugais (Português)
- Vietnamien (Tiếng Việt)
- Anglais
- Espagnol (Español)
- Suédois (Svenska)
- Russe (Русский)
- Indonésien (Bahasa Indonesia)
- Polonais (Polski)
- Turc (Türkçe)
- Thaï (ไทย)

### 🎨 Conforme à Conventional Commits

Génère des messages de commit conformes à la spécification [Conventional Commits](https://www.conventionalcommits.org/) :

- Format du message de commit :

  ```
  <type>[optional scope]: <description>

  [optional body]

  [optional footer(s)]
  ```

- Types de commit pris en charge :

  - `feat` : Nouvelle fonctionnalité
  - `fix` : Correction de bogue
  - `docs` : Modifications de documentation
  - `style` : Ajustements de style du code
  - `refactor` : Refactorisation du code
  - `perf` : Améliorations de performance
  - `test` : Modifications liées aux tests
  - `build` : Modifications liées au build
  - `ci` : Modifications liées à la CI/CD
  - `chore` : Autres modifications
  - `revert` : Annulation de commits

- Détection automatique du scope :

  - Déduit automatiquement à partir des chemins des fichiers modifiés
  - Catégorisation intelligente pour les modifications multi-fichiers
  - Règles de scope personnalisables via la configuration

- Prise en charge des Breaking Changes :

  - Signale les changements cassants avec `!`
  - Description détaillée de l'impact dans le corps du message
  - Exemple : `feat!: Restructure authentication system`

- Génération intelligente de descriptions :
  - Analyse automatique des modifications de code
  - Extraction des points clés de modification
  - Génération de descriptions claires et concises

### 😄 Ajout automatique d'emojis

- Ajoute automatiquement des emojis aux messages de commit
- Peut être activé/désactivé dans la configuration :

```json
{
  "dish-ai-commit.features.commitFormat.enableEmoji": true // Enable emoji
}
```

- Les emojis correspondent automatiquement aux types de commit :
  - ✨ feat : Nouvelles fonctionnalités
  - 🐛 fix : Corrections de bogues
  - 📝 docs : Documentation
  - 💄 style : Style
  - ♻️ refactor : Refactorisation
  - ⚡️ perf : Performance
  - ✅ test : Tests
  - 🔧 chore : Autres modifications

### 📊 Fonctionnalités d'analyse de code

- Analyse intelligente des différences de code
- Simplification automatique des modifications complexes
- Préservation des informations contextuelles clés

### 🔄 Prise en charge des Merge Commits

En activant l'option enableMergeCommit, vous pouvez :

- Fusionner les modifications de plusieurs fichiers liés en un seul message de commit
- Analyser automatiquement les associations de fichiers
- Générer des historiques de commit plus concis

### 📋 Messages de commit avec titre uniquement

En désactivant l'option enableBody, vous pouvez :

- Générer des messages de commit contenant uniquement la ligne de titre (sans corps)
- Créer un historique de commits plus concis
- Vous concentrer sur l'information essentielle

Activer/désactiver via la configuration :

```json
{
  "dish-ai-commit.features.commitFormat.enableBody": false // Disable commit message body
}
```

### 📝 Modèles de rapports hebdomadaires

La génération de rapports hebdomadaires prend en charge des modèles personnalisés :

- Personnalisez les prompts via la configuration `systemPrompt`
- Résumez par projet/tâche
- Personnalisez le format du rapport et le contenu clé

### 🚀 Génération de résumés de PR

- **Génération automatique de résumés de PR** : Génère automatiquement les titres et descriptions de PR à partir de l'historique des commits Git.
- **Prise en charge multi-fournisseurs d'IA** : Prend en charge plusieurs fournisseurs d'IA pour la génération de résumés.
- **Personnalisable** : Modèles de résumé personnalisables.

### 🧠 Indexation et recherche sémantiques de code

- **Indexation sémantique** : Utilise `tree-sitter` et une base de données vectorielle (Qdrant) pour indexer sémantiquement la base de code.
- **Enrichissement du contexte** : Fournit un contexte plus riche pour générer les messages de commit et les revues de code.
- **Prise en charge multi-services d'embedding** : Prend en charge plusieurs services d'embedding tels qu'Ollama et Qdrant.

### 📞 Mode Function Calling

- **Commits structurés** : Une fonctionnalité expérimentale qui génère des messages de commit structurés grâce aux capacités d'appel de fonctions de l'IA.
- **Intégration d'outils** : Permet au modèle d'IA de renvoyer des données structurées de message de commit via des outils spécifiés.

### ⚙️ Interface de paramètres dynamique

- **Génération dynamique** : L'interface de paramètres du plugin est désormais générée dynamiquement à partir des définitions de configuration.
- **Configuration flexible** : Offre des options de configuration plus souples et détaillées.

### 📢 Notifications système

- **Retour instantané** : Recevez des notifications système dès qu'un message de commit ou un rapport hebdomadaire est généré avec succès.
- **Multiplateforme** : Utilise `node-notifier` pour prendre en charge les notifications natives sous macOS, Windows et Linux.
- **Dépendances** : Cette fonctionnalité repose sur des bibliothèques système natives. Assurez-vous que votre système dispose des composants requis pour le bon fonctionnement des notifications (par ex. `SnoreToast` sous Windows, `terminal-notifier` sous macOS).

## Configuration

| Configuration                                          | Type    | Par défaut                | Description                                         |
| ------------------------------------------------------ | ------- | ------------------------- | --------------------------------------------------- |
| dish-ai-commit.base.language                           | string  | Simplified Chinese        | Langue du message de commit                         |
| dish-ai-commit.base.systemPrompt                       | string  | ""                        | Prompt système personnalisé                         |
| dish-ai-commit.base.provider                           | string  | OpenAI                    | Fournisseur d'IA                                    |
| dish-ai-commit.base.model                              | string  | gpt-3.5-turbo             | Modèle d'IA                                         |
| dish-ai-commit.providers.openai.apiKey                 | string  | ""                        | Clé API OpenAI                                      |
| dish-ai-commit.providers.openai.baseUrl                | string  | https://api.openai.com/v1 | URL de base de l'API OpenAI                         |
| dish-ai-commit.providers.zhipu.apiKey                  | string  | ""                        | Clé API Zhipu AI                                    |
| dish-ai-commit.providers.dashscope.apiKey              | string  | ""                        | Clé API DashScope                                   |
| dish-ai-commit.providers.doubao.apiKey                 | string  | ""                        | Clé API Doubao                                      |
| dish-ai-commit.providers.ollama.baseUrl                | string  | http://localhost:11434    | URL de base de l'API Ollama                         |
| dish-ai-commit.providers.gemini.apiKey                 | string  | ""                        | Clé API Gemini AI                                   |
| dish-ai-commit.providers.deepseek.apiKey               | string  | ""                        | Clé API Deepseek AI                                 |
| dish-ai-commit.providers.siliconflow.apiKey            | string  | ""                        | Clé API SiliconFlow                                 |
| dish-ai-commit.providers.openrouter.apiKey             | string  | ""                        | Clé API OpenRouter                                  |
| dish-ai-commit.features.codeAnalysis.simplifyDiff      | boolean | false                     | Activer la simplification du contenu diff           |
| dish-ai-commit.features.commitFormat.enableMergeCommit | boolean | false                     | Autoriser la fusion de plusieurs modifications de fichiers en un commit |
| dish-ai-commit.features.commitFormat.enableEmoji       | boolean | true                      | Utiliser des emojis dans les messages de commit     |
| dish-ai-commit.features.commitFormat.enableBody        | boolean | true                      | Inclure le corps du message dans les commits        |
| dish-ai-commit.features.weeklyReport.systemPrompt      | string  | ""                        | Prompt système personnalisé pour les rapports hebdomadaires |
| dish-ai-commit.features.prSummary.systemPrompt         | string  | ""                        | Prompt système personnalisé pour les résumés de PR  |
| dish-ai-commit.features.codeIndex.enabled              | boolean | false                     | Activer l'indexation sémantique du code             |
| dish-ai-commit.features.codeIndex.provider             | string  | "ollama"                  | Fournisseur d'embedding pour l'indexation du code   |
| dish-ai-commit.features.codeIndex.model                | string  | "nomic-embed-text"        | Modèle d'embedding pour l'indexation du code        |
| dish-ai-commit.features.codeIndex.qdrantUrl            | string  | "http://localhost:6333"   | URL de la base vectorielle Qdrant                   |

### Commandes

| ID de commande                       | Catégorie        | Titre                                       | Description                                                        |
| ------------------------------------ | ---------------- | ------------------------------------------- | ------------------------------------------------------------------ |
| dish-ai-commit.selectModel           | [Dish AI Commit] | Select the AI ​​model for commit generation | Sélectionner le modèle d'IA pour générer les messages de commit    |
| dish-ai-commit.generateWeeklyReport  | [Dish AI Commit] | Generate weekly report                      | Générer un rapport de travail hebdomadaire propulsé par l'IA       |
| dish-ai-commit.generateBranchName    | [Dish AI Commit] | Generate branch name                        | Générer un nom de branche standardisé selon la description des besoins |
| dish-ai-commit.generateCommitMessage | [Dish AI Commit] | Generate commit message                     | Générer un message de commit conforme à la spécification           |
| dish-ai-commit.reviewCode            | [Dish AI Commit] | Code review                                 | Revue de code assistée par IA                                      |
| dish-ai-commit.generatePRSummary     | [Dish AI Commit] | Generate PR Summary                         | Générer un résumé de PR basé sur l'historique des commits Git      |

## Instructions de configuration

1. Configuration OpenAI

```json
{
  "dish-ai-commit.base.provider": "openai",
  "dish-ai-commit.providers.openai.apiKey": "your-api-key",
  "dish-ai-commit.providers.openai.baseUrl": "https://api.openai.com/v1"
}
```

2. Configuration Ollama

```json
{
  "dish-ai-commit.base.provider": "ollama",
  "dish-ai-commit.providers.ollama.baseUrl": "http://localhost:11434"
}
```

3. Configuration VSCode

```json
{
  "dish-ai-commit.base.provider": "vscode"
}
```

4. Configuration Deepseek AI

```json
{
  "dish-ai-commit.base.provider": "deepseek",
  "dish-ai-commit.providers.deepseek.apiKey": "your-api-key"
}
```

5. Configuration SiliconFlow

```json
{
  "dish-ai-commit.base.provider": "siliconflow",
  "dish-ai-commit.providers.siliconflow.apiKey": "your-api-key"
}
```

6. Configuration OpenRouter

```json
{
  "dish-ai-commit.base.provider": "openrouter",
  "dish-ai-commit.providers.openrouter.apiKey": "your-api-key"
}
```

## 📋 Comment utiliser

- Sélectionnez le fichier à soumettre dans le gestionnaire de code source
- Cliquez sur l'icône « Dish AI Commit » dans la barre de titre du gestionnaire de code source
- Ou exécutez la commande « Dish AI Commit » dans la palette de commandes
- L'IA générera automatiquement un message de commit conforme aux spécifications

## 📥 Installer

1. Recherchez « Dish AI Commit » dans le marketplace d'extensions VS Code
2. Cliquez sur Installer
3. Redémarrez VS Code
4. Configurez les paramètres du service d'IA selon vos besoins réels

## 📝 Journal des modifications

Voir [CHANGELOG.md](CHANGELOG.md) pour l'historique détaillé des versions.

## 📋 Dépendances requises

- VS Code 1.80.0+
- [SVN Command Line Tool](http://subversion.apache.org/packages.html)
- SVN SCM (Optionnel) - Installez [SVN SCM v2.18.1+](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai) si vous devez saisir des messages de commit dans le champ SCM de VSCode
  - Téléchargez la dernière version de l'extension SVN SCM depuis la [page des versions](https://marketplace.visualstudio.com/items?itemName=littleCareless.svn-scm-ai)
- Git SCM (Optionnel) - Installez [Git SCM](https://marketplace.visualstudio.com/items?itemName=vscode.git) si vous devez saisir des messages de commit dans le champ SCM de VSCode
- Configuration valide d'un service d'IA (clé API OpenAI ou service Ollama)

## 💡 Foire aux questions

- Vérifiez que l'outil en ligne de commande SVN est correctement installé et accessible
- Vérifiez que l'extension SVN SCM est correctement installée et activée
- Configurez correctement les paramètres du service d'IA
- Assurez-vous que le réseau peut accéder au service d'IA sélectionné

## 🛠️ Guide de développement

Vous pouvez utiliser GitHub Codespaces pour le développement en ligne :

[![github-codespace][github-codespace-shield]][github-codespace-link]

Vous pouvez également cloner le dépôt et exécuter la commande suivante pour le développement local :

```bash
$ git clone https://github.com/littleCareless/dish-ai-commit
$ cd dish-ai-commit
$ npm install
```

Ouvrez le dossier du projet dans VSCode. Appuyez sur F5 pour lancer le projet. Une nouvelle fenêtre Extension Development Host s'ouvrira et démarrera l'extension.

## 🤝 Consignes de contribution

Nous accueillons toutes les formes de contributions, notamment :

- Soumettre des [Issues][github-issues-link] pour signaler des bogues
- Proposer de nouvelles fonctionnalités
- Soumettre des Pull Requests pour améliorer le code
- Améliorer la documentation

Veuillez vous assurer avant de soumettre une PR :

1. Que le code a été testé

2. Que les documents concernés ont été mis à jour

3. Que les normes de code du projet sont respectées

[![][pr-welcome-shield]][pr-welcome-link]

### 💗 Merci à nos contributeurs

[![][github-contrib-shield]][github-contrib-link]

## 🙏 Remerciements

Ce projet s'inspire de et fait référence à ces excellents projets open source :

- [svn-scm](https://github.com/JohnstonCode/svn-scm) - Gestion de contrôle de source SVN pour VSCode
- [vscode](https://github.com/microsoft/vscode) - Éditeur Visual Studio Code
- [vscode-gitlens](https://github.com/gitkraken/vscode-gitlens) - Git suralimenté pour VSCode
- [ai-commit](https://github.com/Sitoi/ai-commit) - Génération de messages de commit Git assistée par IA
- [vscode-copilot-chat](https://github.com/microsoft/vscode-copilot-chat) - Fonctionnalités de chat IA propulsées par Copilot

## 📄 Licence

Ce projet est sous licence [MIT](./LICENSE).

<!-- LINK GROUP -->

[github-codespace-link]: https://codespaces.new/littleCareless/dish-ai-commit
[github-codespace-shield]: https://github.com/littleCareless/dish-ai-commit/blob/main/images/codespaces.png?raw=true
[github-contributors-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contributors-shield]: https://img.shields.io/github/contributors/littleCareless/dish-ai-commit?color=c4f042&labelColor=black&style=flat-square
[github-forks-link]: https://github.com/littleCareless/dish-ai-commit/network/members
[github-forks-shield]: https://img.shields.io/github/forks/littleCareless/dish-ai-commit?color=8ae8ff&labelColor=black&style=flat-square
[github-issues-link]: https://github.com/littleCareless/dish-ai-commit/issues
[github-issues-shield]: https://img.shields.io/github/issues/littleCareless/dish-ai-commit?color=ff80eb&labelColor=black&style=flat-square
[github-license-link]: https://github.com/littleCareless/dish-ai-commit/blob/main/LICENSE
[github-license-shield]: https://img.shields.io/github/license/littleCareless/dish-ai-commit?color=white&labelColor=black&style=flat-square
[github-stars-link]: https://github.com/littleCareless/dish-ai-commit/network/stargazers
[github-stars-shield]: https://img.shields.io/github/stars/littleCareless/dish-ai-commit?color=ffcb47&labelColor=black&style=flat-square
[pr-welcome-link]: https://github.com/littleCareless/dish-ai-commit/pulls
[pr-welcome-shield]: https://img.shields.io/badge/🤯_pr_welcome-%E2%86%92-ffcb47?labelColor=black&style=for-the-badge
[github-contrib-link]: https://github.com/littleCareless/dish-ai-commit/graphs/contributors
[github-contrib-shield]: https://contrib.rocks/image?repo=littleCareless%2Fdish-ai-commit
[vscode-marketplace-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[vscode-marketplace-shield]: https://img.shields.io/vscode-marketplace/v/littleCareless.dish-ai-commit.svg?label=vscode%20marketplace&color=blue&labelColor=black&style=flat-square
[total-installs-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[total-installs-shield]: https://img.shields.io/vscode-marketplace/d/littleCareless.dish-ai-commit.svg?&color=greeen&labelColor=black&style=flat-square
[avarage-rating-link]: https://marketplace.visualstudio.com/items?itemName=littleCareless.dish-ai-commit
[avarage-rating-shield]: https://img.shields.io/vscode-marketplace/r/littleCareless.dish-ai-commit.svg?&color=green&labelColor=black&style=flat-square
