<div align="center">

<img src="docs/images/bytebot-logo.png" width="500" alt="Bytebot Logo">

# Bytebot : Agent de bureau IA open source

<a href="https://trendshift.io/repositories/14624" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14624" alt="bytebot-ai%2Fbytebot | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>

**Une IA qui dispose de son propre ordinateur pour accomplir des tâches à votre place**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

[![Docker](https://img.shields.io/badge/docker-ready-blue.svg)](https://github.com/bytebot-ai/bytebot/tree/main/docker)
[![License](https://img.shields.io/badge/license-Apache%202.0-green.svg)](LICENSE)
[![Discord](https://img.shields.io/discord/1232768900274585720?color=7289da&label=discord)](https://discord.com/invite/d9ewZkWPTP)

[🌐 Site web](https://bytebot.ai) • [📚 Documentation](https://docs.bytebot.ai) • [💬 Discord](https://discord.com/invite/d9ewZkWPTP) • [𝕏 Twitter](https://x.com/bytebot_ai)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/bytebot-ai/bytebot) | 
[Español](https://zdoc.app/es/bytebot-ai/bytebot) | 
[français](https://zdoc.app/fr/bytebot-ai/bytebot) | 
[日本語](https://zdoc.app/ja/bytebot-ai/bytebot) | 
[한국어](https://zdoc.app/ko/bytebot-ai/bytebot) | 
[Português](https://zdoc.app/pt/bytebot-ai/bytebot) | 
[Русский](https://zdoc.app/ru/bytebot-ai/bytebot) | 
[中文](https://zdoc.app/zh/bytebot-ai/bytebot)
</div>

---

https://github.com/user-attachments/assets/f271282a-27a3-43f3-9b99-b34007fdd169

https://github.com/user-attachments/assets/72a43cf2-bd87-44c5-a582-e7cbe176f37f

## Qu'est-ce qu'un agent de bureau ?

Un agent de bureau est une IA qui dispose de son propre ordinateur. Contrairement aux agents limités au navigateur ou aux outils RPA traditionnels, Bytebot est fourni avec un bureau virtuel complet où il peut :

- Utiliser n'importe quelle application (navigateurs, clients de messagerie, outils bureautiques, IDE)
- Télécharger et organiser des fichiers avec son propre système de fichiers
- Se connecter à des sites web et des applications à l'aide de gestionnaires de mots de passe
- Lire et traiter des documents, PDFs et feuilles de calcul
- Accomplir des workflows complexes en plusieurs étapes à travers différents programmes

Voyez-le comme un collaborateur virtuel disposant de son propre ordinateur, capable de voir l'écran, déplacer la souris, taper au clavier et accomplir des tâches exactement comme le ferait un humain.

## Pourquoi donner à l'IA son propre ordinateur ?

Lorsque l'IA a accès à un environnement de bureau complet, cela débloque des capacités impossibles avec des agents limités au navigateur ou des intégrations API :

### Autonomie complète sur les tâches

Confiez à Bytebot une tâche telle que « Télécharge toutes les factures depuis nos portails fournisseurs et classe-les dans un dossier », et il va :

- Ouvrir le navigateur
- Naviguer vers chaque portail
- Gérer l'authentification (y compris la 2FA via des gestionnaires de mots de passe)
- Télécharger les fichiers sur son système de fichiers local
- Les organiser dans un dossier

### Traiter des documents

Téléversez des fichiers directement sur le bureau de Bytebot et il peut :

- Lire des PDFs entiers dans son contexte
- Extraire des données de documents complexes
- Recouper des informations entre plusieurs fichiers
- Créer de nouveaux documents à partir de l'analyse
- Gérer des formats inaccessibles aux APIs

### Utiliser de vraies applications

Bytebot ne se limite pas aux interfaces web. Il peut :

- Utiliser des applications de bureau comme des éditeurs de texte, VS Code ou des clients mail
- Exécuter des scripts et des outils en ligne de commande
- Installer de nouveaux logiciels selon les besoins
- Configurer des applications pour des workflows spécifiques

## Démarrage rapide

### Déployer en 2 minutes

**Option 1 : Railway (Le plus simple)**
[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

Cliquez simplement et ajoutez votre clé API de fournisseur IA.

**Option 2 : Docker Compose**

```bash
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Add your AI provider key (choose one)
echo "ANTHROPIC_API_KEY=sk-ant-..." > docker/.env
# Or: echo "OPENAI_API_KEY=sk-..." > docker/.env
# Or: echo "GEMINI_API_KEY=..." > docker/.env

docker-compose -f docker/docker-compose.yml up -d

# Open http://localhost:9992
```

[Guide complet de déploiement →](https://docs.bytebot.ai/quickstart)

## Comment cela fonctionne

Bytebot se compose de quatre composants intégrés :

1. **Bureau virtuel** : Un environnement Ubuntu Linux complet avec des applications préinstallées
2. **Agent IA** : Comprend vos tâches et contrôle le bureau pour les accomplir
3. **Interface de tâches** : Interface web où vous créez des tâches et regardez Bytebot travailler
4. **APIs** : Points de terminaison REST pour la création programmatique de tâches et le contrôle du bureau

### Fonctionnalités clés

- **Tâches en langage naturel** : Décrivez simplement ce qui doit être fait
- **Téléversement de fichiers** : Déposez des fichiers sur les tâches pour que Bytebot les traite
- **Vue du bureau en direct** : Regardez Bytebot travailler en temps réel
- **Mode prise de contrôle (Takeover)** : Prenez la main lorsque vous devez aider ou configurer quelque chose
- **Support des gestionnaires de mots de passe** : Installez 1Password, Bitwarden, etc. pour une authentification automatique
- **Environnement persistant** : Installez des programmes et ils restent disponibles pour les tâches futures

## Exemples de tâches

### Exemples de base

```
"Go to Wikipedia and create a summary of quantum computing"
"Research flights from NYC to London and create a comparison document"
"Take screenshots of the top 5 news websites"
```

### Traitement de documents

```
"Read the uploaded contracts.pdf and extract all payment terms and deadlines"
"Process these 5 invoice PDFs and create a summary report"
"Download and analyze the latest financial report and answer: What were the key risks mentioned?"
```

### Workflows multi-applications

```
"Download last month's bank statements from our three banks and consolidate them"
"Check all our vendor portals for new invoices and create a summary report"
"Log into our CRM, export the customer list, and update records in the ERP system"
```

## Contrôle programmatique

### Créer des tâches via l'API

```python
import requests

# Simple task
response = requests.post('http://localhost:9991/tasks', json={
    'description': 'Download the latest sales report and create a summary'
})

# Task with file upload
files = {'files': open('contracts.pdf', 'rb')}
response = requests.post('http://localhost:9991/tasks',
    data={'description': 'Review these contracts for important dates'},
    files=files
)
```

### Contrôle direct du bureau

```bash
# Take a screenshot
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "screenshot"}'

# Click at specific coordinates
curl -X POST http://localhost:9990/computer-use \
  -H "Content-Type: application/json" \
  -d '{"action": "click_mouse", "coordinate": [500, 300]}'
```

[Documentation complète de l'API →](https://docs.bytebot.ai/api-reference/introduction)

## Configurer votre agent de bureau

### 1. Déployer Bytebot

Utilisez l'une des méthodes de déploiement ci-dessus pour démarrer Bytebot.

### 2. Configurer le bureau

Utilisez l'onglet Desktop dans l'interface pour :

- Installer les programmes supplémentaires dont vous avez besoin
- Configurer des gestionnaires de mots de passe pour l'authentification
- Configurer les applications selon vos préférences
- Vous connecter aux sites web auxquels vous souhaitez que Bytebot accède

### 3. Commencer à confier des tâches

Créez des tâches en langage naturel et regardez Bytebot les accomplir sur le bureau configuré.

## Cas d'usage

### Automatisation des processus métier

- Traitement de factures et extraction de données
- Synchronisation de données multi-systèmes
- Génération de rapports à partir de multiples sources
- Vérification de conformité entre plateformes

### Développement & Tests

- Tests d'interface utilisateur automatisés
- Vérifications de compatibilité entre navigateurs
- Génération de documentation avec captures d'écran
- Vérification de déploiements de code

### Recherche & Analyse

- Analyse concurrentielle sur des sites web
- Collecte de données à partir de sources multiples
- Analyse et synthèse de documents
- Compilation d'études de marché

## Architecture

Bytebot est construit avec :

- **Bureau** : Ubuntu 22.04 avec XFCE, Firefox, VS Code et d'autres outils
- **Agent** : Service NestJS qui coordonne l'IA et les actions sur le bureau
- **Interface** : Application Next.js pour la gestion des tâches
- **Support IA** : Fonctionne avec Anthropic Claude, OpenAI GPT, Google Gemini
- **Déploiement** : Conteneurs Docker pour un auto-hébergement facile

## Pourquoi l'auto-hébergement ?

- **Confidentialité des données** : Tout s'exécute sur votre infrastructure
- **Contrôle total** : Personnalisez l'environnement de bureau selon vos besoins
- **Aucune limite** : Utilisez vos propres clés API IA sans restrictions de plateforme
- **Flexibilité** : Installez n'importe quel logiciel, accédez à n'importe quel système

## Fonctionnalités avancées

### Fournisseurs d'IA multiples

Utilisez n'importe quel fournisseur d'IA grâce à notre [intégration LiteLLM](https://docs.bytebot.ai/deployment/litellm) :

- Azure OpenAI
- AWS Bedrock
- Modèles locaux via Ollama
- Plus de 100 autres fournisseurs

### Déploiement en entreprise

Déployez sur Kubernetes avec Helm :

```bash
# Clone the repository
git clone https://github.com/bytebot-ai/bytebot.git
cd bytebot

# Install with Helm
helm install bytebot ./helm \
  --set agent.env.ANTHROPIC_API_KEY=sk-ant-...
```

[Guide de déploiement en entreprise →](https://docs.bytebot.ai/deployment/helm)

## Communauté & Support

- **Discord** : [Rejoignez notre communauté](https://discord.com/invite/d9ewZkWPTP) pour obtenir de l'aide et discuter
- **Documentation** : Guides complets sur [docs.bytebot.ai](https://docs.bytebot.ai)
- **GitHub Issues** : Signalez des bugs et demandez des fonctionnalités

## Contribuer

Nous accueillons volontiers les contributions ! Qu'il s'agisse de :

- 🐛 Corrections de bugs
- ✨ Nouvelles fonctionnalités
- 📚 Améliorations de la documentation
- 🌐 Traductions

Veuillez :

1. Vérifier d'abord les [issues](https://github.com/bytebot-ai/bytebot/issues) existantes
2. Ouvrir une issue pour discuter des changements majeurs
3. Soumettre des PRs avec des descriptions claires
4. Rejoindre notre [Discord](https://discord.com/invite/d9ewZkWPTP) pour échanger des idées

## Licence

Bytebot est open source sous licence Apache 2.0.

---

<div align="center">

**Donnez à votre IA son propre ordinateur. Voyez ce qu'elle peut accomplir.**

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/bytebot?referralCode=L9lKXQ)

<sub>Conçu par [Tantl Labs](https://tantl.com) et la communauté open source</sub>

</div>
