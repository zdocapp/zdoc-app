<picture align="center">
  <source media="(prefers-color-scheme: dark)" srcset="./static/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./static/mobilerun.png">
  <img src="./static/mobilerun.png"  width="full">
</picture>

<p align="center">
  <strong>Mobilerun est un framework open source pour les tests d'applications mobiles, l'assurance qualité (QA) et l'exécution d'agents IA sur de vrais appareils Android et iOS.</strong><br>
  Il fournit aux agents des outils natifs mobiles pour inspecter l'état de l'interface, comprendre les captures d'écran, appuyer, balayer, saisir du texte, planifier des workflows en plusieurs étapes et renvoyer les résultats via une CLI ou une API Python.
</p>

<div align="center">

<a href="https://docs.mobilerun.ai">📕 Documentation</a>
·
<a href="https://cloud.mobilerun.ai">☁️ Mobilerun Cloud</a>
·
<a href="https://github.com/droidrun/mobile-harness">🛡️ Mobile Harness</a>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)



<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=dark&period=daily&t=1753948032207">
  <source media="(prefers-color-scheme: light)" srcset="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523">
  <a href="https://www.producthunt.com/products/droidrun-framework-for-mobile-agent?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_source=badge-droidrun" target="_blank"><img src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=983810&theme=neutral&period=daily&t=1753948125523" alt="Droidrun - Donner à l'IA un contrôle natif des téléphones physiques et virtuels. | Product Hunt" style="width: 200px; height: 54px;" width="200" height="54" /></a>
</picture>


[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

</div>


<p align="center">
  <img src="./static/mobilerun-demo.gif" alt="Mobilerun automatisant un téléphone en langage naturel" width="320">
</p>

- 🤖 Contrôlez des appareils Android et iOS avec des commandes en langage naturel
- 🔀 Utilisez OpenAI, Anthropic, Gemini, xAI, Ollama, DeepSeek, OpenRouter et des modèles compatibles OpenAI
- 🧠 Exécutez des tâches directes ou activez le mode raisonnement pour des automatisations complexes en plusieurs étapes
- 💻 Automatisez depuis la CLI, une interface terminal, Docker ou du code Python
- 🐍 Étendez les agents avec des outils personnalisés, des sorties structurées, des fiches d'applications et des identifiants
- 📸 Combinez les arbres d'accessibilité avec des captures d'écran pour la compréhension visuelle
- 🫆 Tracez l'exécution avec Arize Phoenix ou Langfuse

Utilisez le framework lorsque vous souhaitez exécuter l'agent sur votre machine. Utilisez [Mobilerun Cloud](https://cloud.mobilerun.ai) lorsque vous voulez une solution prête à l'emploi pour vos téléphones locaux ou des téléphones virtuels/physiques hébergés dans le cloud, une infrastructure gérée et des workflows pilotés par API sans exécuter l'agent en local. [Consultez nos résultats de benchmark](https://mobilerun.ai/benchmark).

## 🎯 Plateformes prises en charge

| Cible | Pris en charge | Configuration |
| --- | :---: | --- |
| Appareil Android réel | ✅ | `adb` ou l'application [Portal](https://github.com/droidrun/mobilerun-portal) |
| Émulateur Android | ✅ | Émulateur en cours d'exécution (`adb`) |
| Appareil iOS réel | ✅ | [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) par USB |
| Simulateur iOS | ✅ | Application [iOS Portal](https://github.com/droidrun/ios-portal) |
| Android sur [Mobilerun Cloud](https://mobilerun.ai) | ✅ | Téléphones hébergés ou les vôtres |
| iOS sur [Mobilerun Cloud](https://mobilerun.ai) | ✅ | iPhones hébergés ou les vôtres |

## 📦 Installation

> **Remarque :** Python 3.14 n'est pas encore pris en charge. Veuillez utiliser Python `>=3.11,<3.14`.

Installez Mobilerun avec [`uv`](https://docs.astral.sh/uv/) :

```bash
# CLI usage
uv tool install mobilerun
```

```bash
# CLI + Python integration
uv pip install mobilerun
```

La plupart des fournisseurs de LLM sont inclus par défaut. Pour le support d'Anthropic, installez l'extra optionnel :

```bash
uv tool install "mobilerun[anthropic]"
```

## 🚀 Démarrage rapide

```bash
uv tool install mobilerun
mobilerun setup
mobilerun configure
mobilerun run "Open settings and turn on dark mode"
```

Avant de commencer, assurez-vous d'avoir installé [ADB](https://developer.android.com/studio/releases/platform-tools) et de disposer d'un appareil Android avec les options pour les développeurs et le débogage USB activés. Pour iOS, configurez [`mobilerun-ios`](https://docs.mobilerun.ai/framework/guides/device-setup) pour un iPhone ou l'application [iOS Portal](https://github.com/droidrun/ios-portal) pour le simulateur.

### 1. Installer Portal sur votre appareil

```bash
mobilerun setup
```

Cela installe l'application Mobilerun Portal, active son service d'accessibilité et prépare l'appareil pour le contrôle local.

### 2. Vérifier la connexion

```bash
mobilerun ping
```

Vous devriez voir la confirmation que Portal est installé et accessible.

### 3. Configurer votre fournisseur LLM

```bash
mobilerun configure
```

L'assistant vous guide pour choisir un fournisseur, une méthode d'authentification et un modèle. Vous pouvez également utiliser les variables d'environnement du fournisseur telles que `GOOGLE_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `XAI_API_KEY` ou `MINIMAX_API_KEY`.

### 4. Exécuter votre première commande

```bash
mobilerun run "Open the settings app and tell me the Android version"
```

Options d'exécution utiles :

```bash
mobilerun run "Open settings and turn on dark mode"
mobilerun run "What app is currently open?" --vision
mobilerun run "Find a contact named John and send him an email" --reasoning
mobilerun run "Take a screenshot" --ios
mobilerun run "Open Settings" --steps 30 --debug
```

Consultez la [documentation complète du framework](https://docs.mobilerun.ai/framework/quickstart).

## ⚙️ Fonctionnalités

- **CLI :** Exécutez des tâches ponctuelles en langage naturel, inspectez des appareils, rejouez des macros et déboguer depuis le terminal.
- **API Python :** Créez des workflows d'automatisation mobile personnalisés avec Python et utilisez des outils sur mesure.
- **Prise en charge Android et iOS :** Contrôlez Android via l'app Portal, les iPhones via `mobilerun-ios` ou le simulateur iOS via l'app iOS Portal.
- **Contrôle basé sur Portal :** Utilisez les arbres d'interface utilisateur, les captures d'écran, la saisie de texte, les gestes, le lancement d'applications et l'état de l'appareil depuis le runtime Portal.
- **Mode vision :** Envoyez des captures d'écran au LLM avec `--vision`, ou utilisez le contrôle uniquement par captures d'écran avec `--vision-only` (utile pour les applications ne fournissant pas d'informations d'arbre d'accessibilité).
- **Mode raisonnement :** Utilisez `--reasoning` pour une planification gestionnaire-exécuteur sur des tâches plus longues ou complexes.
- **Traçage et télémétrie :** Déboguez l'exécution avec Arize Phoenix, Langfuse, les trajectoires enregistrées et les journaux détaillés.
- **Sortie structurée :** Renvoyez des données structurées depuis vos workflows mobiles.
- **Fiches d'applications et outils personnalisés :** Ajoutez des instructions spécifiques à chaque application pour améliorer les performances de l'agent sur vos cas d'usage.
- **Docker :** Exécutez Mobilerun dans un conteneur pour des environnements locaux reproductibles.

## ☁️ Framework vs Cloud

| | Mobilerun Framework | Mobilerun Cloud |
| --- | --- | --- |
| Idéal pour | Exécuter des agents localement sur votre propre machine et vos appareils | Contrôle prêt à l'emploi de téléphones locaux, appareils réels ou virtuels hébergés, workflows API et gestion de flotte |
| Exécution | Votre machine | Infrastructure gérée par Mobilerun |
| Interface | CLI, Docker et API Python | Dashboard, API REST, SDKs et appareils hébergés |

Utilisez le framework lorsque vous souhaitez un contrôle local complet sur le runtime de l'agent. Utilisez [Mobilerun Cloud](https://cloud.mobilerun.ai) lorsque vous souhaitez des appareils gérés, des workflows de flotte ou des APIs cloud sans exécuter l'agent localement. En savoir plus dans la [présentation du framework](https://docs.mobilerun.ai/framework/overview) et la [documentation cloud](https://docs.mobilerun.ai).

### Que dois-je choisir ?

- Choisissez **Mobilerun Framework** pour une exécution locale d'agents et un contrôle au niveau du code.
- Choisissez **Mobilerun Cloud** pour des téléphones gérés, des APIs et de la montée en charge sans exécuter d'agents localement.

### Types d'appareils Cloud

| Type d'appareil | Ce que c'est | Idéal pour |
| --- | --- | --- |
| Personnel | Votre propre matériel connecté à Mobilerun Cloud | Automatisation rapide sur les appareils que vous possédez |
| Cloud Phone (Hébergé) | Téléphone hébergé dans le cloud disponible instantanément | Automatisation hébergée évolutive |
| Physical Phone (Hébergé) | Matériel réel, non émulé | QA et workflows nécessitant un comportement matériel réel (capteurs, caméra, push, paiements) |

### Exécuter un agent sur un Cloud Phone

Demandez à un agent de tester le parcours d'accueil de votre application : ouvrir l'app, terminer les écrans de bienvenue, se connecter avec un compte de test et confirmer le chargement de l'écran d'accueil. Observez chaque étape en direct et inspectez les résultats pour diagnostiquer les échecs.

### Générer des leads avec Google Maps sur un Cloud Phone

<a href="https://www.youtube.com/watch?v=CaL71WorysA">
  <img src="./static/google-maps.gif" alt="Mobilerun générant des leads commerciaux avec Google Maps sur un appareil cloud" width="800">
</a>

## 🧩 Skill d'agent

Donnez à Claude Code, Codex ou tout autre agent de code le contrôle direct des appareils Android et iOS grâce à la skill [mobile-harness](https://github.com/droidrun/mobile-harness). Copiez-collez ceci dans votre agent :

```text
Set up https://github.com/droidrun/mobile-harness for me.

Read `install.md` and follow the steps to install `mobile-harness`.
```

La skill apprend à l'agent à piloter des appareils locaux (ADB, Portal, iPhones, simulateur iOS) et des téléphones Mobilerun Cloud.

## 🎬 Vidéos de démonstration

### Réserver un hébergement à partir d'un prompt

Montre la navigation en plusieurs étapes, la saisie de texte et le raisonnement sur l'état de l'app pendant que Mobilerun recherche un hébergement.

<a href="https://youtu.be/VUpCyq1PSXw">
  <img src="./static/demo-apartment-search.gif" alt="Mobilerun réservant un hébergement à partir d'un prompt" width="800">
</a>

### Trouver du contenu tendance

Montre la navigation, l'utilisation d'applications et l'extraction de résultats à partir d'une tâche en langage naturel.

<a href="https://youtu.be/7V8S2f8PnkQ">
  <img src="./static/demo-reddit-trends.gif" alt="Mobilerun trouvant du contenu tendance à partir d'un prompt" width="800">
</a>

## 💡 Exemples de cas d'usage

- QA d'applications mobiles et tests de régression
- Parcours guidés pour utilisateurs non techniques
- Automatisation de tâches répétitives sur appareils mobiles
- Automatisation événementielle depuis des planifications, notifications ou déclencheurs personnalisés
- Extraction de données depuis des applications mobiles natives
- Test du même parcours sur de nombreux appareils et versions d'OS en parallèle

## 🌐 Partie intégrante de Mobilerun

Mobilerun fait partie d'une boîte à outils complète pour piloter de vrais téléphones avec des agents IA :

- **[Mobilerun Portal](https://github.com/droidrun/mobilerun-portal)** : l'application Android qui vous permet de contrôler et d'automatiser votre téléphone.
- **[mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases)** : connecte un iPhone par USB, soit à ce framework (`--local`), soit à Mobilerun Cloud.
- **[iOS Portal](https://github.com/droidrun/ios-portal)** : l'application iOS qui permet au framework de piloter le simulateur iOS.
- **[mobile-harness](https://github.com/droidrun/mobile-harness)** : une skill d'agent qui permet à Claude Code, Codex et OpenClaw de contrôler Android, iOS et les téléphones cloud. Les fiches d'applications enseignent à l'agent le fonctionnement de chaque app, et une mémoire partagée conserve ses apprentissages d'une tâche à l'autre. Elle obtient 100 % sur AndroidWorld et 98,34 % sur iOSWorld ([résultats de benchmark](https://mobilerun.ai/benchmark/)).
- **[Mobilerun Cloud](https://mobilerun.ai)** : des téléphones cloud pour agents IA. Téléphones Android hébergés et iPhones dédiés pour tester et exécuter vos agents sur de vrais appareils, avec numéros de téléphone et boîtes de réception pour que les flux de bout en bout comme la connexion et la vérification fonctionnent dans vos propres apps, appareils dans plusieurs régions pour des tests localisés, et déclencheurs planifiés ou événementiels. Pilotez-le via l'API REST, les SDKs [Python](https://github.com/droidrun/mobilerun-sdk-python) et [TypeScript](https://github.com/droidrun/mobilerun-sdk-typescript), ou MCP, et suivez chaque étape en direct.

## 📚 Documentation

- [Démarrage rapide du framework](https://docs.mobilerun.ai/framework/quickstart)
- [Démarrage rapide de Mobilerun Cloud](https://docs.mobilerun.ai/quickstart)
- [Configuration des appareils](https://docs.mobilerun.ai/framework/guides/device-setup)
- [Guide de la CLI](https://docs.mobilerun.ai/framework/guides/cli)
- [Référence du SDK](https://docs.mobilerun.ai/framework/sdk/reference)
- [Outils personnalisés](https://docs.mobilerun.ai/framework/features/custom-tools)
- [Architecture de l'agent](https://docs.mobilerun.ai/framework/concepts/architecture)
- [Sortie structurée](https://docs.mobilerun.ai/framework/features/structured-output)
- [Traçage](https://docs.mobilerun.ai/framework/features/tracing)

## 👥 Contribuer

Les contributions sont les bienvenues. N'hésitez pas à soumettre une pull request ou à ouvrir une issue.

## 📄 Licence

Ce projet est sous licence MIT. Voir [LICENSE](./LICENSE) pour plus de détails.

## Vérifications de sécurité

Pour aider à détecter les problèmes de sécurité avant de soumettre des modifications, exécutez :

```bash
bandit -r mobilerun
safety scan
```
