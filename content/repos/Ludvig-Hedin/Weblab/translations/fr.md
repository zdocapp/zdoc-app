<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Aperçu de Weblab" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    Cursor pour les designers
    <br />
    <a href="https://docs.weblab.build"><strong>Explorer la documentation »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">Signaler un bug</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">Demander une fonctionnalité</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **Vous cherchez la documentation ?** Consultez [`docs/README.md`](./docs/README.md) pour la table des matières principale regroupant la documentation agent, les guides, les audits, les notes de travail, les documents produit/marketing, les plans de fonctionnalités et les archives. Les sources du site de documentation publié se trouvent dans [`apps/docs`](./apps/docs).

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

Un éditeur de code open source centré sur le visuel pour créer et modifier de véritables projets web avec l'IA. Weblab vous permet de générer des projets, d'inspecter l'aperçu en direct, d'éditer visuellement et de garder ces modifications liées au code.

Weblab se concentre actuellement sur React et les projets web tels que Next.js, Vite, Remix, Astro, TanStack Start et le HTML statique, avec une prise en charge de premier plan pour TailwindCSS.

### 🚧 🚧 🚧 Weblab est encore en cours de développement 🚧 🚧 🚧

Nous recherchons activement des contributeurs pour faire de Weblab for Web une expérience « prompt-to-build » exceptionnelle. Consultez les [issues ouvertes](https://github.com/Ludvig-Hedin/Weblab/issues) pour obtenir la liste complète des fonctionnalités proposées (et des problèmes connus) afin de collaborer avec d'autres créateurs.

## Ce que vous pouvez faire avec Weblab

- [x] Créer des applications web en quelques secondes
  - [x] Démarrer à partir de texte ou d'une image
  - [x] Utiliser des modèles prêts à l'emploi
  - [x] Détecter automatiquement les frameworks du projet
  - [x] Importer depuis Figma
  - [x] Importer depuis un dépôt GitHub
  - [ ] Créer une PR sur un dépôt GitHub (Bientôt disponible)
- [x] Éditer votre application visuellement
  - [x] Utiliser une interface proche de Figma
  - [x] Prévisualiser votre application en temps réel
  - [x] Gérer les ressources de marque et les tokens
  - [x] Créer et naviguer entre les pages
  - [x] Parcourir les calques
  - [x] Gérer les images du projet
  - [x] Détecter et utiliser les composants – _Auparavant dans [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)_
  - [ ] Panneau de composants par glisser-déposer (Bientôt disponible)
  - [x] Utiliser le branching pour expérimenter différents designs
- [x] Outils de développement
  - [x] Éditeur de code en temps réel
  - [x] Enregistrer et restaurer des points de contrôle
  - [x] Exécuter des commandes via la CLI
  - [x] Se connecter à la place de marché d'applications
- [x] Déployer votre application en quelques secondes
  - [x] Générer des liens partageables
  - [x] Associer votre domaine personnalisé
- [x] Collaborer avec votre équipe
  - [x] Édition en temps réel
  - [x] Laisser des commentaires
- [ ] Capacités IA avancées
  - [x] Mettre plusieurs messages en file d'attente simultanément
  - [x] Utiliser des images comme références et ressources dans un projet
  - [ ] Configurer et utiliser des MCP dans les projets
  - [ ] Permettre à Weblab de s'utiliser lui-même comme appel d'outil pour la création et l'itération de branches
- [x] Prise en charge avancée des projets
  - [x] Prise en charge des projets non-Next.js
  - [x] Prise en charge des projets non-Tailwind

## Démarrage

Utilisez notre [application hébergée](https://weblab.build) ou [exécutez-la en local](https://docs.weblab.build/developers/running-locally).

### Installeurs Mac

- [Weblab pour Mac 0.2.0, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 build de test, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [Anciens installeurs Mac](https://github.com/Ludvig-Hedin/Weblab/releases)

Les installeurs sont des téléchargements issus des releases et ne sont pas stockés dans le dépôt Git.

### Utilisation

Importez un projet existant dans Weblab ou partez de zéro directement dans l'éditeur. Weblab est optimisé pour les applications web basées sur des composants et fonctionne avec Next.js, Vite, Remix, Astro, TanStack Start ainsi que les projets HTML statiques.

Utilisez le chat IA pour créer ou modifier le projet sur lequel vous travaillez. À tout moment, vous pouvez faire un clic droit sur un élément pour ouvrir son emplacement exact dans le code.

<br>

Dessinez de nouveaux `div` et réorganisez-les dans leurs conteneurs parents par glisser-déposer.

<img width="600" alt="image" src="assets/insert-div.png">

<br>

Prévisualisez le code côte à côte avec le design de votre site.

<img width="600" alt="image" src="assets/code-connect.png">

<br>

Utilisez la barre d'outils de l'éditeur Weblab pour ajuster les styles Tailwind, manipuler directement les objets et expérimenter des mises en page.

<img width="600" alt="image" src="assets/text-styling.png" />

## Documentation

Pour la documentation complète, rendez-vous sur [docs.weblab.build](https://docs.weblab.build).

Pour savoir comment contribuer, consultez [Contribuer à Weblab](https://docs.weblab.build/developers) dans notre documentation.

## Fonctionnement

<img width="676" alt="architecture" src="assets/architecture.png">

1. Lorsque vous créez une application, nous chargeons le code dans un conteneur web
2. Le conteneur exécute et sert le code
3. Notre éditeur reçoit le lien d'aperçu et l'affiche dans un iFrame
4. Notre éditeur lit et indexe le code depuis le conteneur
5. Nous instrumentons le code afin de relier chaque élément à son emplacement dans le code
6. Lorsqu'un élément est modifié, nous le mettons à jour dans notre iFrame, puis dans le code
7. Notre chat IA dispose également d'un accès au code et d'outils pour le comprendre et le modifier

Cette architecture peut s'adapter à tout langage ou framework affichant des éléments DOM de manière déclarative, tels que JSX, TSX et HTML. Weblab se concentre actuellement sur la stack web moderne tout en gardant la couche framework extensible.

Pour une présentation détaillée, consultez notre [Documentation d'architecture](https://docs.weblab.build/developers/architecture).

### Notre stack technique

#### Frontend et éditeur

- [Next.js](https://nextjs.org/) - Application web App Router
- [React](https://react.dev/) - Runtime d'interface utilisateur
- [TailwindCSS](https://tailwindcss.com/) - Styles
- [MobX](https://mobx.js.org/) - Gestion de l'état de l'éditeur
- [CodeMirror](https://codemirror.net/) - Édition de code
- [TipTap](https://tiptap.dev/) - Compositeur de prompts IA

#### Backend, données et authentification

- [Convex](https://www.convex.dev/) - Backend applicatif, données temps réel et stockage de fichiers
- [Clerk](https://clerk.com/) - Authentification et identité utilisateur
- [tRPC](https://trpc.io/) - Couche API héritée pendant la migration des appels restants vers Convex
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - Couche de données héritée conservée pour la compatibilité de migration

#### IA

- [AI SDK](https://ai-sdk.dev/) - Client LLM et interface de streaming
- [OpenRouter](https://openrouter.ai/) - Fournisseur de modèles LLM
- [Morph Fast Apply](https://morphllm.com) - Fournisseur de modèles Fast Apply
- [Relace](https://relace.ai) - Fournisseur de modèles Fast Apply

#### Sandboxes, déploiement et infrastructure

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - Sandboxes de développement dans le cloud
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - Runtime sandbox cloud optionnel
- [Freestyle](https://www.freestyle.sh/) - Hébergement managé d'applications
- [Railway](https://railway.com/) - Déploiement de l'application Weblab et de la documentation

#### Runtime

- [Bun](https://bun.sh/) - Gestionnaire de paquets monorepo, scripts et runtime
- [Docker](https://www.docker.com/) - Gestion des conteneurs

## Contribuer

![image](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

Si vous avez une suggestion d'amélioration, veuillez forker le dépôt et créer une pull request. Vous pouvez également [ouvrir des issues](https://github.com/Ludvig-Hedin/Weblab/issues).

Consultez [CONTRIBUTING.md](CONTRIBUTING.md) pour les instructions et le code de conduite.

## Contact

- Équipe :
  [E-mail](mailto:contact@weblab.build)
- Projet :
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- Site web : [https://weblab.build](https://weblab.build)

## Licence

Distribué sous licence Apache 2.0. Consultez [LICENSE.md](LICENSE.md) pour plus d'informations.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
