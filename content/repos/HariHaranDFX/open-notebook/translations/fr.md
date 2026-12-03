<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->


<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/HariHaranDFX/open-notebook">
    <img src="docs/assets/hero.svg" alt="Logo">
  </a>

  <h3 align="center">Open Notebook</h3>

  <p align="center">
    Une alternative open source axée sur la confidentialité à Notebook LM de Google !
    <br /><strong>Rejoignez notre <a href="https://discord.gg/37XJPXfz2w">serveur Discord</a> pour obtenir de l'aide, partager des idées de flux de travail et suggérer des fonctionnalités !</strong>
    <br />
    <a href="https://www.open-notebook.ai"><strong>Consultez notre site web »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Commencer</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 Guide utilisateur</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Fonctionnalités</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Déployer</a>
  </p>
</div>

<p align="center">
<a href="https://trendshift.io/repositories/14536" target="_blank"><img src="https://trendshift.io/api/badge/repositories/14536" alt="Open Notebook | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/HariHaranDFX/open-notebook">Deutsch</a> | 
  <a href="https://zdoc.app/es/HariHaranDFX/open-notebook">Español</a> | 
  <a href="https://zdoc.app/fr/HariHaranDFX/open-notebook">français</a> | 
  <a href="https://zdoc.app/ja/HariHaranDFX/open-notebook">日本語</a> | 
  <a href="https://zdoc.app/ko/HariHaranDFX/open-notebook">한국어</a> | 
  <a href="https://zdoc.app/pt/HariHaranDFX/open-notebook">Português</a> | 
  <a href="https://zdoc.app/ru/HariHaranDFX/open-notebook">Русский</a> | 
  <a href="https://zdoc.app/zh/HariHaranDFX/open-notebook">中文</a>
</div>

## Une alternative privée, multi-modèle, 100 % locale et complète à Notebook LM

![New Notebook](docs/assets/asset_list.png)

Dans un monde dominé par l'intelligence artificielle, avoir la capacité de penser 🧠 et d'acquérir de nouvelles connaissances 💡 est une compétence qui ne devrait pas être un privilège réservé à quelques-uns, ni être restreinte à un seul fournisseur.

**Open Notebook vous permet de :**
- 🔒 **Contrôler vos données** - Gardez vos recherches privées et sécurisées
- 🤖 **Choisir vos modèles d'IA** - Prise en charge de plus de 18 fournisseurs, dont OpenAI, Anthropic, Ollama, LM Studio, etc.
- 📚 **Organiser du contenu multimodal** - PDF, vidéos, audio, pages web, etc.
- 🎙️ **Générer des podcasts professionnels** - Génération avancée de podcasts multi-intervenants
- 🔍 **Rechercher intelligemment** - Recherche en texte intégral et vectorielle dans l'ensemble de votre contenu
- 💬 **Discuter avec le contexte** - Conversations avec l'IA alimentées par vos recherches
- 🌐 **Interface multilingue** - Prise en charge de l'anglais, du portugais, du chinois (simplifié et traditionnel), du japonais, du russe et du bengali

Pour en savoir plus sur notre projet, visitez [https://www.open-notebook.ai](https://www.open-notebook.ai)

---

## 🆚 Open Notebook vs Google Notebook LM

| Fonctionnalité | Open Notebook | Google Notebook LM | Avantage |
|---------|---------------|--------------------|-----------|
| **Confidentialité et contrôle** | Auto-hébergé, vos données | Cloud Google uniquement | Souveraineté complète des données |
| **Choix du fournisseur d'IA** | Plus de 18 fournisseurs (OpenAI, Anthropic, Ollama, LM Studio, etc.) | Modèles Google uniquement | Flexibilité et optimisation des coûts |
| **Intervenants du podcast** | 1 à 4 intervenants avec des profils personnalisés | 2 intervenants uniquement | Flexibilité extrême |
| **Transformations de contenu** | Personnalisées et intégrées | Options limitées | Puissance de traitement illimitée |
| **Accès API** | API REST complète | Aucune API | Automatisation complète |
| **Déploiement** | Docker, cloud ou local | Hébergé par Google uniquement | Déploiement partout |
| **Citations** | Références de base (en cours d'amélioration) | Exhaustives avec sources | Intégrité de la recherche |
| **Personnalisation** | Open source, entièrement personnalisable | Système fermé | Extensibilité illimitée |
| **Coût** | Payez uniquement pour l'utilisation de l'IA | Offre gratuite + Abonnement mensuel | Transparent et maîtrisable |

**Pourquoi choisir Open Notebook ?**
- 🔒 **Confidentialité avant tout** : Vos recherches sensibles restent totalement privées
- 💰 **Contrôle des coûts** : Choisissez des fournisseurs d'IA moins chers ou exécutez localement avec Ollama
- 🎙️ **Meilleurs podcasts** : Contrôle total du script et flexibilité multi-intervenants par rapport au format limité à 2 intervenants
- 🔧 **Personnalisation illimitée** : Modifiez, étendez et intégrez selon vos besoins
- 🌐 **Pas de dépendance envers un fournisseur (vendor lock-in)** : Changez de fournisseur, déployez n'où vous voulez, possédez vos données

### Construit avec

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 Démarrage rapide (2 minutes)

### Prérequis
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé
- C'est tout ! (Clés API configurées ultérieurement dans l'interface utilisateur)

### Étape 1 : Obtenir docker-compose.yml

**Option A :** Télécharger directement
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/HariHaranDFX/open-notebook/main/docker-compose.yml
```

**Option B :** Créer le fichier manuellement
Copiez ceci dans un nouveau fichier nommé `docker-compose.yml` :

```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    # Credentials default to root:root for a zero-config local setup. Before
    # exposing this instance to a network, set SURREAL_USER / SURREAL_PASSWORD
    # in a .env file (see .env.example) — they are applied here and to the
    # open_notebook service below, so the two always stay in sync.
    # List (exec) form so each interpolated value stays a single argument —
    # a password containing spaces would otherwise be split into several.
    command: ["start", "--log", "info", "--user", "${SURREAL_USER:-root}", "--pass", "${SURREAL_PASSWORD:-root}", "rocksdb:/mydata/mydatabase.db"]
    user: root  # Required for bind mounts on Linux
    ports:
      # Bound to localhost only: the open_notebook service reaches this over
      # the internal compose network regardless, so the host port is purely
      # for local debugging (e.g. Surrealist, `surreal sql`). Exposing this
      # on 0.0.0.0 would let anyone who can reach the host connect with the
      # default root:root credentials.
      - "127.0.0.1:8000:8000"
    volumes:
      - ./surreal_data:/mydata
    environment:
      - SURREAL_EXPERIMENTAL_GRAPHQL=true
    restart: always
    pull_policy: always

  open_notebook:
    image: haribabudfx/open-notebook-commercial:latest
    ports:
      - "8502:8502"  # Web UI
      - "5055:5055"  # REST API
    environment:
      # REQUIRED: Change this to your own secret string
      # This encrypts your API keys in the database
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string

      # Database connection. SURREAL_USER / SURREAL_PASSWORD default to root:root
      # for local use; override them in a .env file before exposing the instance
      # (the same values configure the surrealdb service above).
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=${SURREAL_USER:-root}
      - SURREAL_PASSWORD=${SURREAL_PASSWORD:-root}
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
    pull_policy: always
```

### Étape 2 : Définir votre clé de chiffrement
Modifiez `docker-compose.yml` et changez cette ligne :
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
par une valeur secrète quelconque (par exemple, `my-super-secret-key-123`)

### Étape 3 : Démarrer les services
```bash
docker compose up -d
```

Attendez 15 à 20 secondes, puis ouvrez : **http://localhost:8502**

### Étape 4 : Configurer le fournisseur d'IA
1. Allez dans **Modèles** (Models) et choisissez votre fournisseur (OpenAI, Anthropic, Google, etc.)
2. Cliquez sur **+ Ajouter une configuration** (+ Add Configuration)
3. Collez votre clé API et les autres informations nécessaires, puis cliquez sur **Ajouter une configuration** (Add Configuration)
4. Cliquez sur **Tester** (Test) pour tester la connexion
5. Cliquez sur **Synchroniser les modèles** (Sync Models) et cochez les modèles à inclure
6. Sous **Attributions de modèles par défaut** (Default Model Assignments), cliquez sur **Attribuer automatiquement les valeurs par défaut** (Auto-Assign Defaults) ou spécifiez manuellement quels modèles utiliser pour quoi 

C'est fait ! Vous êtes prêt à créer votre premier carnet de notes.

> **Besoin d'une clé API ?** Obtenez-la sur :
> [OpenAI](https://platform.openai.com/api-keys) · [Anthropic](https://console.anthropic.com/) · [Google](https://aistudio.google.com/) · [Groq](https://console.groq.com/) (offre gratuite)

> **Vous voulez une IA locale gratuite ?** Consultez [examples/docker-compose-ollama.yml](examples/) pour la configuration d'Ollama

---

### 📚 Plus d'options d'installation

- **[Avec Ollama (IA locale gratuite)](examples/docker-compose-ollama.yml)** - Exécutez des modèles localement sans frais d'API
- **[Depuis les sources (Développeurs)](docs/1-INSTALLATION/from-source.md)** - Pour le développement et les contributions
- **[Guide d'installation complet](docs/1-INSTALLATION/index.md)** - Tous les scénarios de déploiement

---

### 📖 Besoin d'aide ?

- **🤖 Assistant d'installation IA** : [CustomGPT pour vous aider à l'installation](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant)
- **🆘 Dépannage** : [Guide de dépannage en 5 minutes](docs/6-TROUBLESHOOTING/quick-fixes.md)
- **💬 Support communautaire** : [Serveur Discord](https://discord.gg/37XJPXfz2w)
- **🐛 Signaler des problèmes** : [Problèmes GitHub](https://github.com/HariHaranDFX/open-notebook/issues)

---

## Historique des étoiles (Star History)

[![Star History Chart](https://api.star-history.com/svg?repos=HariHaranDFX/open-notebook&type=date&legend=top-left)](https://www.star-history.com/#HariHaranDFX/open-notebook&type=date&legend=top-left)


## Matrice de prise en charge des fournisseurs

Grâce à la bibliothèque [Esperanto](https://github.com/lfnovo/esperanto), nous prenons en charge ces fournisseurs dès l'installation !

| Fournisseur     | Prise en charge LLM | Prise en charge des embeddings | Transcription (Speech-to-Text) | Synthèse vocale (Text-to-Speech) |
|--------------|-------------|------------------|----------------|----------------|
| OpenAI       | ✅          | ✅               | ✅             | ✅             |
| Anthropic    | ✅          | ❌               | ❌             | ❌             |
| Groq         | ✅          | ❌               | ✅             | ❌             |
| Google (GenAI) | ✅          | ✅               | ✅             | ✅             |
| Vertex AI    | ✅          | ✅               | ❌             | ✅             |
| Ollama       | ✅          | ✅               | ❌             | ❌             |
| oMLX         | ✅          | ✅               | ❌             | ❌             |
| Perplexity   | ✅          | ❌               | ❌             | ❌             |
| ElevenLabs   | ❌          | ❌               | ✅             | ✅             |
| Deepgram     | ❌          | ❌               | ✅             | ✅             |
| Azure OpenAI | ✅          | ✅               | ✅             | ✅             |
| Mistral      | ✅          | ✅               | ✅             | ✅             |
| DeepSeek     | ✅          | ❌               | ❌             | ❌             |
| Cohere       | ✅          | ✅               | ❌             | ❌             |
| Voyage       | ❌          | ✅               | ❌             | ❌             |
| xAI          | ✅          | ❌               | ❌             | ✅             |
| OpenRouter   | ✅          | ✅               | ✅             | ✅             |
| DashScope (Qwen) | ✅          | ❌               | ❌             | ❌             |
| MiniMax      | ✅          | ❌               | ❌             | ❌             |
| Novita       | ✅          | ❌               | ❌             | ❌             |
| PayPerQ (PPQ) | ✅          | ✅               | ✅             | ✅             |
| OpenAI Compatible* | ✅          | ✅               | ✅             | ✅             |

*Prend en charge LM Studio et tout point de terminaison compatible OpenAI. Préférez le fournisseur natif **oMLX** pour [oMLX](https://omlx.ai/) (Apple Silicon) ; voir [docs/5-CONFIGURATION/omlx.md](docs/5-CONFIGURATION/omlx.md).

## ✨ Fonctionnalités clés

### Capacités principales
- **🔒 Confidentialité avant tout** : Vos données restent sous votre contrôle - aucune dépendance au cloud
- **🎯 Organisation multi-carnets** : Gérez plusieurs projets de recherche en toute fluidité
- **📚 Prise en charge de contenus universels** : PDF, vidéos, audio, pages web, documents Office, etc.
- **🤖 Prise en charge d'IA multi-modèles** : Plus de 18 fournisseurs, dont OpenAI, Anthropic, Ollama, Google, LM Studio, etc.
- **🎙️ Génération de podcasts professionnels** : Podcasts avancés multi-intervenants avec des profils d'épisodes
- **🔍 Recherche intelligente** : Recherche en texte intégral et vectorielle dans l'ensemble de votre contenu
- **💬 Chat contextuel** : Conversations avec l'IA alimentées par vos documents de recherche
- **📝 Notes assistées par IA** : Générez des analyses ou rédigez des notes manuellement

### Fonctionnalités avancées
- **⚡ Prise en charge des modèles de raisonnement** : Support complet des modèles de réflexion comme DeepSeek-R1 et Qwen3
- **🔧 Transformations de contenu** : Actions personnalisables puissantes pour résumer et extraire des informations
- **🌐 API REST complète** : Accès programmatique complet pour les intégrations personnalisées [![API Docs](https://img.shields.io/badge/API-Documentation-blue?style=flat-square)](http://localhost:5055/docs)
- **🔐 Protection par mot de passe optionnelle** : Sécurisez les déploiements publics avec une authentification
- **📊 Contrôle granulaire du contexte** : Choisissez exactement quoi partager avec les modèles d'IA
- **📎 Citations** : Obtenez des réponses accompagnées des citations de sources appropriées


## Fonctionnalité de podcast

[![Check out our podcast sample](https://img.youtube.com/vi/D-760MlGwaI/0.jpg)](https://www.youtube.com/watch?v=D-760MlGwaI)

## 📚 Documentation

### Pour commencer
- **[📖 Introduction](docs/0-START-HERE/index.md)** - Découvrez ce que propose Open Notebook
- **[⚡ Démarrage rapide avec OpenAI](docs/0-START-HERE/quick-start-openai.md)** - Soyez opérationnel en 5 minutes
- **[🔧 Installation](docs/1-INSTALLATION/index.md)** - Guide de configuration complet
- **[🎯 Exécution entièrement locale](docs/0-START-HERE/quick-start-local.md)** - Ollama / LM Studio, totalement privé

### Guide utilisateur
- **[📱 Vue d'ensemble de l'interface](docs/3-USER-GUIDE/interface-overview.md)** - Comprendre la disposition
- **[📚 Carnets, sources et notes](docs/2-CORE-CONCEPTS/notebooks-sources-notes.md)** - Organiser vos recherches
- **[📄 Ajout de sources](docs/3-USER-GUIDE/adding-sources.md)** - Gérer les types de contenu
- **[📝 Travailler avec les notes](docs/3-USER-GUIDE/working-with-notes.md)** - Créer et gérer des notes
- **[💬 Discuter efficacement](docs/3-USER-GUIDE/chat-effectively.md)** - Conversations avec l'IA
- **[🔍 Recherche](docs/3-USER-GUIDE/search.md)** - Trouver des informations

### Sujets avancés
- **[🎙️ Génération de podcasts](docs/2-CORE-CONCEPTS/podcasts-explained.md)** - Créez des podcasts professionnels
- **[🔧 Transformations de contenu](docs/3-USER-GUIDE/transformations.md)** - Personnalisez le traitement du contenu
- **[🤖 Modèles d'IA](docs/4-AI-PROVIDERS/index.md)** - Configuration des modèles d'IA
- **[🔌 Intégration MCP](docs/5-CONFIGURATION/mcp-integration.md)** - Connectez-vous avec Claude Desktop, VS Code et d'autres clients MCP
- **[🔧 Référence de l'API REST](docs/7-DEVELOPMENT/api-reference.md)** - Documentation complète de l'API
- **[🔐 Sécurité](docs/5-CONFIGURATION/security.md)** - Protection par mot de passe et confidentialité
- **[🚀 Déploiement](docs/1-INSTALLATION/index.md)** - Guides de déploiement complets pour tous les scénarios
- **[🧭 Vision et principes](VISION.md)** - Ce qu'est Open Notebook et où il va
- **[🛠️ Documentation développeur](docs/7-DEVELOPMENT/index.md)** - Architecture, configuration, contribution, registres de décision

<p align="right">(<a href="#readme-top">haut de page</a>)</p>

## 🗺️ Feuille de route (Roadmap)

### Fonctionnalités à venir
- **Mises à jour en direct du Front-End** : Mises à jour de l'interface utilisateur en temps réel pour une expérience plus fluide
- **Traitement asynchrone** : Interface plus rapide grâce au traitement asynchrone du contenu
- **Sources inter-carnets** : Réutilisez des documents de recherche entre différents projets
- **Intégration des signets (Bookmarks)** : Connectez-vous avec vos applications de favoris préférées

### Récemment terminé ✅
- **Interface Next.js** : Front-end moderne basé sur React avec des performances améliorées
- **API REST complète** : Accès programmatique complet à toutes les fonctionnalités
- **Prise en charge multi-modèles** : Plus de 18 fournisseurs d'IA, dont OpenAI, Anthropic, Ollama, LM Studio
- **Générateur de podcasts avancé** : Podcasts professionnels multi-intervenants avec profils d'épisodes
- **Transformations de contenu** : Actions personnalisables puissantes pour le traitement de contenu
- **Citations améliorées** : Mise en page améliorée et contrôle plus précis des citations de sources
- **Sessions de chat multiples** : Gérez différentes conversations au sein des carnets de notes

Consultez les [problèmes ouverts](https://github.com/HariHaranDFX/open-notebook/issues) pour obtenir la liste complète des fonctionnalités proposées et des problèmes connus.

<p align="right">(<a href="#readme-top">haut de page</a>)</p>


## 📖 Besoin d'aide ?
- **🤖 Assistant d'installation IA** : Nous avons un [CustomGPT conçu pour vous aider à installer Open Notebook](https://chatgpt.com/g/g-68776e2765b48191bd1bae3f30212631-open-notebook-installation-assistant) - il vous guidera à chaque étape !
- **Nouveau sur Open Notebook ?** Commencez par notre [Guide de démarrage](docs/0-START-HERE/index.md)
- **Besoin d'aide pour l'installation ?** Consultez notre [Guide d'installation](docs/1-INSTALLATION/index.md)
- **Vous voulez le voir en action ?** Essayez notre [Tutoriel de démarrage rapide](docs/0-START-HERE/index.md)

## 🤝 Communauté et contribution

### Rejoindre la communauté
- 💬 **[Serveur Discord](https://discord.gg/37XJPXfz2w)** - Obtenez de l'aide, partagez des idées et connectez-vous avec d'autres utilisateurs
- 🐛 **[Problèmes GitHub](https://github.com/HariHaranDFX/open-notebook/issues)** - Signalez des bugs et demandez des fonctionnalités
- ⭐ **Mettez une étoile à ce dépôt** - Montrez votre soutien et aidez les autres à découvrir Open Notebook

### Contribuer
Nous accueillons les contributions ! Nous recherchons particulièrement de l'aide pour :
- **Développement Front-End** : Aidez à améliorer notre interface utilisateur moderne Next.js/React
- **Tests et corrections de bugs** : Rendez Open Notebook plus robuste
- **Développement de fonctionnalités** : Construisons ensemble le meilleur outil de recherche
- **Documentation** : Améliorez les guides et les tutoriels

**Pile technique actuelle** : Python, FastAPI, Next.js, React, SurrealDB
**Feuille de route future** : Mises à jour en temps réel, traitement asynchrone amélioré

Consultez notre [Guide de contribution](CONTRIBUTING.md) pour obtenir des informations détaillées sur la façon de commencer, y compris nos directives pour les [contributions assistées par IA](docs/7-DEVELOPMENT/contributing.md#ai-assisted-and-agent-generated-prs). Pour comprendre ce que nous construisons (et ce que nous refusons), lisez [VISION.md](VISION.md).

<p align="right">(<a href="#readme-top">haut de page</a>)</p>


## 📄 Licence

Open Notebook est sous licence MIT. Consultez le fichier [LICENSE](LICENSE) pour plus de détails.


**Support communautaire** :
- 💬 [Serveur Discord](https://discord.gg/37XJPXfz2w) - Obtenez de l'aide, partagez des idées et connectez-vous avec les utilisateurs
- 🐛 [Problèmes GitHub](https://github.com/HariHaranDFX/open-notebook/issues) - Signalez des bugs et demandez des fonctionnalités
- 🌐 [Site web](https://www.open-notebook.ai) - En savoir plus sur le projet

<p align="right">(<a href="#readme-top">haut de page</a>)</p>


<!-- MARKDOWN LINKS & IMAGES -->
<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->
[contributors-shield]: https://img.shields.io/github/contributors/HariHaranDFX/open-notebook.svg?style=for-the-badge
[contributors-url]: https://github.com/HariHaranDFX/open-notebook/graphs/contributors
[forks-shield]: https://img.shields.io/github/forks/HariHaranDFX/open-notebook.svg?style=for-the-badge
[forks-url]: https://github.com/HariHaranDFX/open-notebook/network/members
[stars-shield]: https://img.shields.io/github/stars/HariHaranDFX/open-notebook.svg?style=for-the-badge
[stars-url]: https://github.com/HariHaranDFX/open-notebook/stargazers
[issues-shield]: https://img.shields.io/github/issues/HariHaranDFX/open-notebook.svg?style=for-the-badge
[issues-url]: https://github.com/HariHaranDFX/open-notebook/issues
[license-shield]: https://img.shields.io/github/license/HariHaranDFX/open-notebook.svg?style=for-the-badge
[license-url]: https://github.com/HariHaranDFX/open-notebook/blob/main/LICENSE
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?style=for-the-badge&logo=linkedin&colorB=555
[product-screenshot]: images/screenshot.png
[Next.js]: https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white
[Next-url]: https://nextjs.org/
[React]: https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black
[React-url]: https://reactjs.org/
[Python]: https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white
[Python-url]: https://www.python.org/
[LangChain]: https://img.shields.io/badge/LangChain-3A3A3A?style=for-the-badge&logo=chainlink&logoColor=white
[LangChain-url]: https://www.langchain.com/
[SurrealDB]: https://img.shields.io/badge/SurrealDB-FF5E00?style=for-the-badge&logo=databricks&logoColor=white
[SurrealDB-url]: https://surrealdb.com/
