[![Ask DeepWiki](https://img.shields.io/badge/Ask-DeepWiki-blue)](https://deepwiki.com/we-promise/sure)
[![Voir les données de performance sur Skylight](https://badges.skylight.io/typical/s6PEZSKwcklL.svg)](https://oss.skylight.io/app/applications/s6PEZSKwcklL)
[![Dosu](https://raw.githubusercontent.com/dosu-ai/assets/main/dosu-badge.svg)](https://app.dosu.dev/a72bdcfd-15f5-4edc-bd85-ea0daa6c3adc/ask)
[![Pipelock Security Scan](https://github.com/we-promise/sure/actions/workflows/pipelock.yml/badge.svg)](https://github.com/we-promise/sure/actions/workflows/pipelock.yml)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-dark.webp">
  <img alt="Le tableau de bord Sure en deux colonnes (flux de trésorerie, valeur nette, dépenses et sorties) à côté de l'assistant IA répondant à une question sur l'épargne" src="https://raw.githubusercontent.com/we-promise/sure/main/docs/screenshots/dashboard-light.webp">
</picture>

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://readme-i18n.com/de/we-promise/sure">Deutsch</a> | 
  <a href="https://readme-i18n.com/es/we-promise/sure">Español</a> | 
  <a href="https://readme-i18n.com/fr/we-promise/sure">Français</a> | 
  <a href="https://readme-i18n.com/ja/we-promise/sure">日本語</a> | 
  <a href="https://readme-i18n.com/ko/we-promise/sure">한국어</a> | 
  <a href="https://readme-i18n.com/pt/we-promise/sure">Português</a> | 
  <a href="https://readme-i18n.com/ru/we-promise/sure">Русский</a> | 
  <a href="https://readme-i18n.com/zh/we-promise/sure">中文</a>
</p>

# Sure : L'application de finances personnelles pour tout le monde

<b>Participer : [Discord](https://discord.gg/36ZGBsxYEK) • [Site web](https://sure.am) • [Issues](https://github.com/we-promise/sure/issues)</b>

> [!IMPORTANT]
> Ce dépôt est un fork communautaire du projet désormais abandonné Maybe Finance. <br />
> En savoir plus dans leur document de [version finale](https://github.com/maybe-finance/maybe/releases/tag/v0.6.0).

## Histoire du projet

L'équipe de [Maybe Finance](https://github.com/maybe-finance/maybe) (dépôt archivé/abandonné) a passé la majeure partie des années 2021–2022 à construire une application complète de finances personnelles et de gestion de patrimoine. Elle incluait même une fonctionnalité « Ask an Advisor » qui mettait les utilisateurs en relation avec un véritable CFP/CFA — le tout inclus dans votre abonnement.

L'aspect commercial n'a pas fonctionné et ils ont donc arrêté le développement de l'application à la mi-2023.

Après avoir dépensé près d'un million de dollars en développement (employés, prestataires, fournisseurs de données, infrastructure, etc.), l'équipe a passé l'application en open source. Leur objectif était de permettre aux utilisateurs de l'auto-héberger gratuitement — et à terme de lancer une version hébergée moyennant un petit tarif.

Ils ont d'ailleurs lancé cette version hébergée … brièvement.

Cela n'a pas non plus fonctionné — du moins pas comme une activité B2C durable — et nous voilà donc ici : à maintenir un fork communautaire pour garder la base de code en vie et voir jusqu'où elle peut aller.

Rejoignez-nous !

## Héberger Sure

Sure est une application de finances personnelles entièrement fonctionnelle qui peut être [auto-hébergée avec Docker](docs/hosting/docker.md).
Sure est accessible depuis un navigateur, l'application de bureau macOS, l'application mobile, des clients API et des agents LLM. Consultez [Clients Sure](docs/clients.md) pour un aperçu.

## Forking et attribution

Ce dépôt est un fork communautaire du dépôt archivé Maybe Finance.
Vous êtes libre de le forker sous licence AGPLv3 — mais nous serions ravis que vous restiez plutôt ici pour contribuer.

Pour rester conforme et éviter tout problème de marque déposée :

- Veillez à inclure la [licence AGPLv3](https://github.com/maybe-finance/maybe/blob/main/LICENSE) d'origine et indiquez clairement dans votre README que votre fork est basé sur Maybe Finance mais n'est **ni affilié à ni approuvé par** Maybe Finance Inc.
- « Maybe » est une marque déposée de Maybe Finance Inc. et son utilisation n'est donc PAS autorisée dans les dépôts forkés (ni le logo).

## Problèmes de performance

Avec les applications riches en données, des problèmes de performance surviennent inévitablement. Nous avons mis en place un tableau de bord public affichant les requêtes problématiques observées sur le site de démonstration, ainsi que les traces de pile pour aider à les déboguer.

[https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints](https://oss.skylight.io/app/applications/F83VKBPfaAlS/recent/6h/endpoints)

Toute contribution visant à améliorer les performances est la bienvenue.

## Configuration du développement local

**Si vous souhaitez _auto-héberger_ l'application, [lisez ce guide pour commencer](docs/hosting/docker.md).**
Téléchargez les fichiers compose depuis la [dernière version](https://github.com/we-promise/sure/releases/latest), comme indiqué dans le guide. Les fichiers `compose.example*.yml` sur `main` suivent le développement et peuvent nécessiter une image plus récente que `stable`.

Les instructions ci-dessous sont destinées aux développeurs souhaitant commencer à contribuer à l'application.

### Prérequis

- Consultez le fichier `.ruby-version` pour connaître la version de Ruby requise
- PostgreSQL 12 ou version ultérieure (dernière version stable recommandée)
- Redis > 5.4 (dernière version stable recommandée)

### Démarrage
```sh
cd sure
cp .env.local.example .env.local
bin/setup
bin/dev

# Optionally, load demo data
rake demo_data:default
```

Rendez-vous sur http://localhost:3000 pour voir l'application.

Si vous avez chargé les données de démonstration optionnelles, connectez-vous avec ces identifiants :

- E-mail : `user@example.com`
- Mot de passe : `Password1!`

Pour plus d'instructions, consultez les guides ci-dessous.

### Guides d'installation

- [Configuration de dev Mac](https://github.com/we-promise/sure/wiki/Mac-Dev-Setup-Guide)
- [Configuration de dev Linux](https://github.com/we-promise/sure/wiki/Linux-Dev-Setup-Guide)
- [Configuration de dev Windows](https://github.com/we-promise/sure/wiki/Windows-Dev-Setup-Guide)
- Dev containers : consultez [ce guide](https://code.visualstudio.com/docs/devcontainers/containers)

### Installation en un clic

Render attend que chaque branche cible de bouton dispose d'un fichier `render.yaml` à la racine du dépôt. Les fichiers Blueprint prêts pour chaque branche se trouvent dans `branches/<branch-name>/render.yaml` dans un dépôt séparé et peuvent être copiés à la racine de chaque branche correspondante.

[![Sure sur CoreHost : à partir de 2,30 $ US/mois](https://api.corehost.io/public/v1/apps/sure/badge/price?theme=light)](https://corehost.io/p/sure?utm_source=github&utm_medium=readme)

| Option | Ce qui est déployé | `latest` | `stable` |
| --- | --- | --- | --- |
| **Sure - No AI** | Sure web, worker Sidekiq, Render Postgres et Render Key Value. Les jetons d'IA sont volontairement laissés vides. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-no-ai) |
| **Sure - Simple AI** | Sure avec paramètres d'IA basés sur OpenAI, Postgres prêt pour pgvector, Sidekiq et Render Key Value. Render demande le jeton OpenAI. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-simple-ai) |
| **Sure - External AI** | Sure avec paramètres d'assistant externe plus AlphaClaw, qui gère la passerelle OpenClaw sur Render. | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai-latest) | [![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/we-promise/sure-render-templates/tree/sure-external-ai) |

[![Run on PikaPods](https://www.pikapods.com/static/run-button.svg)](https://www.pikapods.com/pods?run=sure)

[![Deploy on Hostim](https://hostim.dev/img/deploy-button.svg)](https://console.hostim.dev/dashboard?preview=1&modal=1&template=sure)

[![Déployer Sure sur Weeny Cloud](https://weeny.cloud/deploy-on-weeny-cloud.svg)](https://weeny.cloud/deploy/sure)

## Licence et marques

Maybe et Sure sont tous deux distribués sous [licence AGPLv3](https://github.com/we-promise/sure/blob/main/LICENSE).
- « Maybe » est une marque déposée de Maybe Finance, Inc.
- « Sure » ne l'est pas, et désigne ce fork communautaire.
