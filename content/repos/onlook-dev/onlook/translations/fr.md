<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>L'outil de développement pour les designers</strong>
    <br />
    Onlook est un éditeur gratuit et local-first où les designers façonnent des expériences exceptionnelles directement dans le code
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ Télécharger dès aujourd'hui </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">Nous recrutons des ingénieurs et des designers à SF !</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# Un canevas open source et axé sur le visuel pour le code

Créez des sites web, des prototypes et des designs avec l'IA sur un canevas pensé pour le travail créatif. Visualisez votre véritable application en temps réel, façonnez-la visuellement et laissez votre propre agent écrire le code. Une alternative open source à Figma, V0, Replit Agent, Base 44, Webflow, etc.

## Pourquoi Onlook

- 🎨 **Conçu pour le design.** Onlook est l'outil de développement open source dédié aux designers. Vous voyez votre véritable application tourner en direct sur un canevas, comparez vos idées côte à côte et sculptez l'interface visuellement plutôt que dans un terminal. Concevez des applications, sites web, affiches, visuels et bien plus avec vos polices et ressources locales.
- 🤖 **Apportez votre propre agent.** Nous n'embarquons pas notre propre modèle. Connectez le compte Claude Code ou ChatGPT/Codex que vous possédez déjà, et cet agent travaille directement dans votre projet. Branchez d'autres outils via des connecteurs MCP pour réunir tout le contexte nécessaire à votre flux créatif. Travaillez simultanément sur plusieurs tâches de design à travers différents dépôts et pages.
- 📁 **Fonctionne sur votre vrai dépôt.** Onlook ouvre n'importe quel dépôt Git sur votre machine et lance votre propre serveur de développement : ce que vous concevez est donc votre vrai produit, et non une maquette qu'il faudra reconstruire plus tard.
- 🖥️ **Une application de bureau, local-first.** Onlook s'exécute sur votre ordinateur. Votre code reste sur votre machine, et la compilation depuis les sources ne nécessite ni compte Onlook, ni clés cloud, ni fichier `.env`.
- 📤 **Partagez ce que vous créez.** Exportez des artefacts au format HTML, PNG, JPEG ou PDF autonome pour le transfert, la revue ou la publication.
- 🧡 **Open source.** Licence Apache 2.0. Lisez-le, forkez-le et personnalisez-le vous-même (nous serions ravis de découvrir vos personnalisations !).

## Ce que vous pouvez faire avec Onlook

- [x] Concevoir directement sur votre vraie base de code
  - [x] Application en direct sur un canevas infini
  - [x] Cadres mobile, tablette et bureau côte à côte
  - [x] Copie sécurisée par worktree afin que votre dossier ne soit jamais altéré
  - [x] Projets parallèles sous forme d'onglets
- [x] Concevoir avec votre propre agent
  - [x] Utilisez votre propre abonnement Claude Code ou ChatGPT/Codex
  - [x] Interrogez l'agent sur n'importe quel élément du canevas
  - [x] L'agent organise le canevas pour vous (variantes, états, parcours)
  - [x] Images de référence sur le canevas
- [x] Esquisser et partager
  - [x] Artefacts pour des maquettes HTML rapides en dehors de votre dépôt
  - [x] Exportation en HTML, PDF, PNG et JPEG
- [x] Livrer
  - [x] Importer un dépôt GitHub
  - [x] Démarrer de toutes nouvelles bases de code à partir de zéro
  - [x] Pull requests en un clic, des vérifications jusqu'à la fusion

## Premiers pas
🖥️ [Télécharger l'application de bureau](https://www.onlook.com/install) (Recommandé) – Le moyen le plus rapide de démarrer avec Onlook.

* macOS (Apple Silicon · Intel x64) → [Télécharger](https://www.onlook.com/install)
* Windows (x64) → [Télécharger](https://www.onlook.com/install)
* Linux – Aucun binaire Linux n'est encore publié et nous évaluons actuellement la demande. Inscrivez-vous sur la [liste d'attente Linux ici](https://www.onlook.com/waitlist?os=linux) pour être averti par e-mail dès qu'il y aura du nouveau.

🧑‍💻 Compiler depuis les sources – [SOURCE_BUILD.md](SOURCE_BUILD.md) explique comment compiler et lancer Onlook sur Mac. Aucun compte Onlook ni clé cloud requis.

## Comment ça fonctionne

1. **Ouvrez un projet.** Indiquez à Onlook n'importe quel dépôt Git sur votre ordinateur ou importez-en un. Votre code reste là où il se trouve.
2. **Onlook exécute votre application.** Il lance votre propre serveur de développement en local, exactement comme depuis un terminal.
3. **Visualisez-la en direct sur un canevas.** Votre application en cours d'exécution apparaît dans des cadres sur un canevas ouvert, afin d'examiner pages, formats et idées côte à côte.
4. **Concevez avec votre agent.** Décrivez ce que vous souhaitez dans le chat. Onlook transmet la demande au compte Claude Code ou ChatGPT/Codex que vous avez connecté, et cet agent modifie les vrais fichiers de votre dépôt.
5. **Observez les mises à jour.** Les changements s'affichent sur le canevas au fur et à mesure que votre serveur de développement recharge, et Git conserve l'historique de toutes les modifications.
6. **Partagez le résultat.** Exportez les artefacts en HTML, PNG, JPEG ou PDF autonome.

Parce qu'Onlook exécute votre projet avec ses propres outils, il fonctionne avec tous les frameworks web ou langages déjà pris en charge par votre serveur de développement.

## Exemple de flux de travail

1. Démarrez un nouveau projet vide en cliquant sur le bouton « New Draft » en haut à gauche de la page des projets.
2. Utilisez le champ de saisie en bas à droite de l'écran pour décrire ce que vous souhaitez concevoir dans Onlook.
3. Répondez aux questions de clarification de l'agent et attendez qu'il génère le résultat.
4. Cliquez pour sélectionner des cadres individuels comme contexte dans vos prompts suivants, ou double-cliquez sur un élément précis pour utiliser le chat intégré et guider l'IA afin de modifier cet élément en particulier.
5. Proposez d'autres idées sur un ou plusieurs designs jusqu'à être prêt à partager votre travail avec un collègue.
6. Sélectionnez le cadre que vous souhaitez partager et demandez à l'agent de le convertir en Artifact pour l'exportation.
7. Exportez l'artefact en HTML/CSS ou en PNG à l'aide du bouton d'exportation en haut à droite du cadre.
8. Collez l'artefact exporté dans Slack, un e-mail ou tout autre outil de messagerie.


## Notre stack technique

| Couche | Stack |
|---|---|
| Bureau | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (Système de design)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| Votre projet | [Git](https://git-scm.com/) pour travailler directement sur votre dépôt · [node-pty](https://github.com/microsoft/node-pty) pour exécuter votre serveur de développement et vos shells |
| Outillage | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · statistiques d'utilisation (voir [Données d'utilisation](#usage-data)) |
| Export | HTML · PNG et JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) et [pdf-lib](https://pdf-lib.js.org/) |


## Contribuer

Si vous avez une suggestion pour améliorer le projet, veuillez forker le dépôt et créer une pull request. Vous pouvez également parcourir les [issues ouvertes](https://github.com/onlook-dev/onlook/issues).

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour les instructions et le code de conduite.

Pour signaler une faille de sécurité, suivez [SECURITY.md](SECURITY.md) plutôt que d'ouvrir une issue publique.

#### Contributeurs

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## Contact

- Nous contacter : [Discord](https://discord.gg/hERDfFZCsH) - [E-mail](mailto:contact@onlook.com)
- Actualités : [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- Projet : [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- Site web : [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## Vous cherchez la version précédente d'Onlook ?

- **Onlook v1 (web) :** la version navigateur se trouve sur la branche [`v1`](https://github.com/onlook-dev/onlook/tree/v1) de ce dépôt.
- **Onlook Desktop (Electron, version originale) :** la première version de bureau est disponible sur [onlook-dev/desktop](https://github.com/onlook-dev/desktop).

## Données d'utilisation

Onlook collecte des statistiques d'utilisation produit afin de nous aider à améliorer l'application. Elles sont activées par défaut dans le téléchargement officiel ; une compilation depuis les sources vous demande d'abord votre accord. Vous pouvez les désactiver dans les Paramètres ou définir `STUDIO_TELEMETRY=0` pour exécuter ou compiler sans télémétrie. Consultez la [politique de confidentialité](https://www.onlook.com/privacy-policy) pour plus de détails.

## Licence

Le code source d'Onlook est distribué sous licence Apache 2.0. Voir [LICENSE](LICENSE) pour plus de détails.

La licence couvre le code source, mais pas l'ensemble des ressources de ce dépôt. Les icônes d'Onlook proviennent de [Central Icons](https://iconists.co/central) d'Iconists. Elles sont concédées sous licence à Onlook pour son propre produit, et cette licence ne s'étend pas aux forks. Les éléments de marque Onlook, les visuels DMG et les sons ne sont pas non plus couverts. Consultez [ASSETS.md](ASSETS.md) pour savoir ce qui est couvert et ce qu'il convient de remplacer en cas de fork, ainsi que [NOTICE](NOTICE) pour les mentions de tiers.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
