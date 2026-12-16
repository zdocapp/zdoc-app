<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./docs/images/header-dark.png">
    <source media="(prefers-color-scheme: light)" srcset="./docs/images/header-light.png">
    <img src="./docs/images/header-light.png" alt="Plain Week : votre semaine, tout simplement. Un agenda hebdomadaire minimaliste et une liste de tâches." width="100%">
  </picture>
</p>

<p align="center">
  <strong>Votre semaine, tout simplement.</strong><br>
  <strong>Une semaine sur un seul écran. Local-first et privé : aucun compte requis, vos tâches restent dans votre navigateur et l'application
  fonctionne hors ligne. Gratuit et sous licence MIT.</strong><br>
  Gratuit dans votre navigateur et sur votre propre serveur ; la synchronisation entre appareils sur plainweek.eu est gratuite pour 5 nouvelles tâches par semaine,
  et un abonnement lève cette limite.
</p>

<p align="center">
  <img src="./docs/images/promo-loop.gif" alt="Plain Week en action : saisie de tâches directement dans les jours de la semaine, puis glisser-déposer d'un jour à l'autre" width="100%">
</p>

<p align="center">
  <a href="https://zdoc.app/de/victor-falcon/plain-week">Deutsch</a> |
  <a href="https://zdoc.app/es/victor-falcon/plain-week">Español</a> |
  <a href="https://zdoc.app/fr/victor-falcon/plain-week">Français</a> |
  <a href="https://zdoc.app/ja/victor-falcon/plain-week">日本語</a> |
  <a href="https://zdoc.app/ko/victor-falcon/plain-week">한국어</a> |
  <a href="https://zdoc.app/pt/victor-falcon/plain-week">Português</a> |
  <a href="https://zdoc.app/ru/victor-falcon/plain-week">Русский</a> |
  <a href="https://zdoc.app/zh/victor-falcon/plain-week">中文</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/github/license/victor-falcon/plain-week" alt="Licence : MIT"></a>
  <a href="https://github.com/victor-falcon/plain-week/releases/latest"><img src="https://img.shields.io/github/v/release/victor-falcon/plain-week" alt="Dernière version"></a>
  <a href="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml"><img src="https://github.com/victor-falcon/plain-week/actions/workflows/tests.yml/badge.svg?branch=main" alt="Tests"></a>
  <a href="https://github.com/victor-falcon/plain-week/pkgs/container/plain-week"><img src="https://img.shields.io/badge/ghcr.io-victor--falcon%2Fplain--week-2496ED?logo=docker&amp;logoColor=white" alt="Image Docker sur GHCR"></a>
</p>

## Démarrer

- 🌐 **Utilisez-le dès maintenant sur [plainweek.eu](https://plainweek.eu).** Ouvrez et commencez à planifier, sans inscription.
- 🐳 **Lancez-le avec Docker.** Un seul conteneur, SQLite sur un volume, aucun autre service. Ouvrez ensuite http://localhost:8080.

    ```sh
    docker run -d -p 127.0.0.1:8080:8080 -v plainweek-storage:/app/storage \
      -e APP_URL=http://localhost:8080 -e APP_KEY="base64:$(openssl rand -base64 32)" \
      ghcr.io/victor-falcon/plain-week:latest
    ```

- 🚀 **Déployez sur [Coolify](https://coolify.io).** Créez une ressource **Docker Compose Empty**, collez
  [le modèle](https://raw.githubusercontent.com/victor-falcon/plain-week/main/deploy/coolify/plain-week.yaml), définissez le
  domaine du service `plainweek` et déployez ([détails](./docs/self-hosting.md#coolify)).

> ⭐ **Si Plain Week vous est utile, une étoile aide d'autres personnes à le découvrir.** Des idées, questions ou retours ? Venez en parler dans les
> [GitHub Discussions](https://github.com/victor-falcon/plain-week/discussions).

## Fonctionnalités

- ⚡ **Saisie rapide.** Cliquez sur une ligne vide, tapez, appuyez sur Entrée, continuez à taper. « 17:30 Gym » définit automatiquement l'heure.
- 🔁 **Tâches récurrentes.** Répétez tous les N jours, chaque semaine aux jours choisis ou chaque mois à une date donnée, avec une date de fin facultative.
  Modifiez ou déplacez une occurrence seule, ou celle-ci et toutes les suivantes.
- 🎨 **Couleurs, notes et sous-tâches.** Huit couleurs, des notes en texte brut et une liste de contrôle dans une seule fenêtre de tâche.
- ↔️ **Glisser-déposer.** Réorganisez au sein d'une journée, déplacez d'un jour à l'autre ou vers « Un jour », ou déposez au bord de l'écran pour envoyer une tâche vers
  une autre semaine. Souris, tactile et clavier.
- 🖱️ **Clic droit pour le reste.** Un menu contextuel pour colorer, dupliquer, supprimer ou déplacer une tâche vers demain, la semaine prochaine ou
  « Un jour », avec annulation possible.
- ⌨️ **Raccourcis clavier.** h / j / k / l ou les touches fléchées pour vous déplacer, H / L ou Shift ← / → pour changer de semaine, T pour revenir à aujourd'hui.
- 📴 **Hors ligne par défaut et installable.** Les données résident dans IndexedDB ; l'application se charge et fonctionne sans connexion et s'installe
  comme une application (PWA).
- 🔄 **Compte et synchronisation facultatifs.** Commencez en invité, entièrement en local. Créez un compte sur votre propre serveur ou sur
  [plainweek.eu](https://plainweek.eu) (gratuit pour 5 nouvelles tâches par semaine, illimité avec un abonnement) pour synchroniser vos appareils ;
  vos données locales vous suivent.
- 📦 **Export et import.** Avec un compte, téléchargez toutes vos tâches en JSON depuis Paramètres › Données et réimportez-les sur
  n'importe quelle instance.
- 🌗 **Mode clair et sombre, mises en page de droite à gauche.**
- 🏠 **Auto-hébergement dans un seul conteneur.** Une image Docker sur GHCR, un modèle Coolify, SQLite et aucun autre
  service.

![Plain Week : la vue hebdomadaire en mode clair](./docs/images/desktop-light.png)

| Mode sombre                                                        | Fenêtre de tâche                                          |
| ------------------------------------------------------------------ | --------------------------------------------------------- |
| ![La vue hebdomadaire en mode sombre](./docs/images/desktop-dark.png) | ![La fenêtre de tâche](./docs/images/dialog-light.png)   |

| Répétition tous les N jours                                            | Menu contextuel                                                 |
| ---------------------------------------------------------------------- | --------------------------------------------------------------- |
| ![Les options de répétition d'une tâche](./docs/images/repeat-light.png) | ![Le menu contextuel de la tâche](./docs/images/context-menu-light.png) |

| Export et import                                                            | Fenêtre de tâche, sombre                                          |
| --------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| ![Paramètres › Données : export et import](./docs/images/settings-data-light.png) | ![La fenêtre de tâche en mode sombre](./docs/images/dialog-dark.png) |

| Téléphone, clair                                                             | Téléphone, sombre                                                             |
| ---------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| <img src="./docs/images/mobile-light.png" alt="Téléphone, clair" width="300"> | <img src="./docs/images/mobile-dark.png" alt="Téléphone, sombre" width="300"> |

## Développement local

Prérequis : PHP 8.3+ (8.5 recommandé), Composer, bun 1.3+ et Node.js 24+.

```sh
git clone https://github.com/victor-falcon/plain-week.git
cd plain-week
composer setup      # install dependencies, create .env, generate key, migrate SQLite, build assets
composer run dev    # serve the app, queue worker, logs and Vite
```

Ouvrez ensuite http://127.0.0.1:8000.

Avant de pousser, exécutez les mêmes vérifications que la CI :

```sh
composer ci:check   # JS lint/format, TS types, JS tests, Pint, PHPStan, Pest
bun run build       # production assets
```

## Auto-hébergement

Un seul conteneur, SQLite sur un volume, aucun autre service : la commande `docker run` dans [Démarrer](#get-started) suffit.
Vous disposez également d'un modèle [Coolify](https://coolify.io), d'un `docker-compose.yml` pour tout serveur et d'un
guide pour l'exécution sans Docker, ainsi que de toutes les variables d'environnement (e-mail, Google Calendar, notifications) : consultez
[docs/self-hosting.md](./docs/self-hosting.md).

## Documentation

Consultez [docs/](./docs/README.md) pour l'architecture (hors ligne par défaut et contrat de synchronisation), le guide de style, la stack
et les conventions, ainsi que [CHANGELOG.md](./CHANGELOG.md) pour les changements de chaque version.

## Licence

[MIT](./LICENSE)
