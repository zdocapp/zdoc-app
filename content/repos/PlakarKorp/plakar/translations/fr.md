<div align="center">

<img src="./docs/banner.png" alt="Plakar : moteur de sauvegarde open source" />

# Plakar : moteur de sauvegarde open source

**Chiffré, dédupliqué, vérifiable et évolutif.**

Sauvegardez tout, stockez n'importe où, restaurez partout, avec un chiffrement zero-trust et sans enfermement propriétaire.

[![Join our Discord community](https://img.shields.io/badge/Discord-Join%20Us-purple?logo=discord&logoColor=white&style=for-the-badge)](https://discord.gg/uuegtnF2Q5)
[![Subscribe on YouTube](https://img.shields.io/badge/YouTube-Subscribe-red?logo=youtube&logoColor=white&style=for-the-badge)](https://www.youtube.com/@PlakarKorp)
[![Join our Subreddit](https://img.shields.io/badge/Reddit-Join%20r%2Fplakar-orange?logo=reddit&logoColor=white&style=for-the-badge)](https://www.reddit.com/r/plakar/)

[Deutsch](https://www.readme-i18n.com/PlakarKorp/plakar?lang=de) |
[Español](https://www.readme-i18n.com/PlakarKorp/plakar?lang=es) |
[français](https://www.readme-i18n.com/PlakarKorp/plakar?lang=fr) |
[日本語](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ja) |
[한국어](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ko) |
[Português](https://www.readme-i18n.com/PlakarKorp/plakar?lang=pt) |
[Русский](https://www.readme-i18n.com/PlakarKorp/plakar?lang=ru) |
[中文](https://www.readme-i18n.com/PlakarKorp/plakar?lang=zh)

</div>

## Qu'est-ce que Plakar ?

Plakar est une solution de sauvegarde open source propulsée par [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store) et [ptar](https://www.plakar.io/posts/2025-06-27/it-doesnt-make-sense-to-wrap-modern-data-in-a-1979-format-introducing-.ptar/). Elle crée des instantanés de vos données, les stocke dans un magasin chiffré et dédupliqué, et vous permet de les inspecter, vérifier et restaurer ultérieurement.

Plakar est développé ouvertement depuis mars 2021. Les versions sont répertoriées sur la [page des releases](https://github.com/PlakarKorp/plakar/releases), avec les notes de version dans [CHANGELOG.md](./CHANGELOG.md).

Plakar enregistre les sauvegardes dans un [Kloset](https://www.plakar.io/posts/2025-04-29/kloset-the-immutable-data-store), un magasin de données immuable open source qui permet de mettre en œuvre des scénarios avancés de protection des données.

Grâce aux [intégrations](https://www.plakar.io/integrations), Plakar peut sauvegarder et restaurer des bases de données, des charges de travail Kubernetes, des stockages objet et d'autres sources en plus des fichiers classiques.

Ce qui distingue Plakar :

- les instantanés sont navigables : vous pouvez inspecter leur contenu, comparer deux instantanés ou restaurer un seul fichier sans toucher au reste ;
- chaque instantané est vérifiable indépendamment sans rien restaurer ;
- les sauvegardes sont dédupliquées et compressées, de sorte que conserver de nombreux instantanés ne multiplie pas les coûts de stockage ;
- le chiffrement couvre à la fois les données et les métadonnées, avec une [implémentation cryptographique auditée](https://www.plakar.io/posts/2025-02-28/audit-of-plakar-cryptography/) ;
- Plakar est extensible via des intégrations pour des sources, backends de stockage et destinations supplémentaires.

Plakar peut être utilisé depuis la ligne de commande ou via son interface web intégrée.

## Démarrage rapide

```sh
# Install (macOS, Linux)
brew install plakar

# Create a local repository
plakar at /var/backups create

# Back up a directory
plakar at /var/backups backup /etc

# List snapshots
plakar at /var/backups ls

# Restore a snapshot
plakar at /var/backups restore -to /tmp/restore <snapshot-id>

# Open the web UI
plakar at /var/backups ui
```

Des binaires précompilés et un dépôt apt Debian/Ubuntu sont également disponibles : voir [Installation](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/). Pour une présentation complète pas à pas, consultez le [guide de démarrage rapide](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup).

## Sauvegarder vers S3

Un magasin peut résider directement dans n'importe quel bucket compatible S3 :

```sh
plakar pkg add s3
plakar store add mybucket location=s3://<endpoint>/<bucket> access_key=<key-id> secret_access_key=<secret>
plakar at @mybucket create
plakar at @mybucket backup /etc
```

Les paquets précompilés nécessitent `plakar login`. Sans compte, `plakar pkg build s3` compile l'intégration open source depuis les sources. Voir la [page d'intégration S3](https://www.plakar.io/docs/community/v1.1.0/integrations/s3/).

## Installation

### Homebrew

```sh
brew install plakar
```

### Debian et Ubuntu

Plakar publie un dépôt apt. Consultez le [guide d'installation](https://www.plakar.io/docs/community/v1.1.0/quickstart/installation/) pour les commandes de configuration.

### Binaires précompilés

Téléchargez un binaire pour votre plateforme : https://www.plakar.io/download

### Compiler depuis les sources

Plakar nécessite Go 1.23.3 ou supérieur.

```sh
go install github.com/PlakarKorp/plakar@latest
```

`@latest` installe la dernière version publiée, qui inclut l'interface web. Une compilation de la branche `main` ne l'inclut pas : avec `go install github.com/PlakarKorp/plakar@main`, ou `make` dans un clone, `plakar ui` sert l'API et une page expliquant comment obtenir l'interface. Pour compiler l'interface dans un clone, exécutez `make ui` avant `make` ; cela nécessite Node.js et pnpm.

## Aller plus loin avec Plakar

**Archives.** Vous pouvez exporter un ou plusieurs instantanés sous forme d'archive `.ptar` avec `plakar ptar`. Un fichier `.ptar` est une archive autonome, dédupliquée, compressée et chiffrée.

**Intégrations.** Plakar prend en charge des sources de sauvegarde et des backends de stockage supplémentaires via son gestionnaire de paquets. Les intégrations disponibles incluent PostgreSQL, MySQL, etcd, Kubernetes, les stockages objet compatibles S3, et plus encore.

```sh
plakar pkg add <integration>
```

**Magasins distribués.** Les magasins Kloset peuvent être synchronisés entre emplacements pour mettre en œuvre des stratégies de sauvegarde 3-2-1 ou des flux push, pull et sync plus avancés dans des environnements hétérogènes.

```sh
plakar at /var/backups sync to @s3
```

**Rétention.** `plakar at @mybucket prune -days 7 -per-day 1 -months 12 -per-month 1` conserve un instantané par jour pendant une semaine et un par mois pendant un an. La commande affiche uniquement ce qui serait supprimé tant que vous n'ajoutez pas `-apply`. `plakar maintenance` libère ensuite l'espace après un délai de 7 jours.

**Sauvegardes planifiées.** Plakar ne fonctionne pas en tant que démon. Pour sauvegarder selon un calendrier, exécutez `plakar backup` depuis un timer systemd ou cron. Voir [Planifier des sauvegardes](https://www.plakar.io/docs/community/v1.1.0/guides/setup-scheduler-daily-backups/).

```sh
0 2 * * * /usr/local/bin/plakar at /var/backups backup /etc
```

**Où atterrissent les fichiers restaurés.** `restore -to` écrit le contenu du chemin sauvegardé directement dans le répertoire cible. Si l'instantané a été pris depuis `/etc`, `plakar at /var/backups restore -to /tmp/restore <id>` donne `/tmp/restore/hosts`, et non `/tmp/restore/etc/hosts`. Pour restaurer un répertoire ou un fichier précis, ajoutez son chemin à l'ID de l'instantané : `<id>:/etc/ssh`.

Consultez la [documentation](https://www.plakar.io/docs/community) pour la liste complète des flux de travail pris en charge.

## Documentation

https://www.plakar.io/docs/community

La documentation est versionnée par version mineure : les pages sous `v1.1.0` couvrent chaque version 1.1.x, y compris la plus récente.

- [Démarrage rapide](https://www.plakar.io/docs/community/v1.1.0/quickstart/first-backup)
- [Référence des commandes](https://www.plakar.io/docs/community/v1.1.0/references/commands)
- [Intégrations](https://www.plakar.io/integrations)

## Contribuer et signaler des problèmes

Veuillez lire les [directives de contribution](./CONTRIBUTING.md) et le [code de conduite](./CODE_OF_CONDUCT.md) avant d'ouvrir une pull request.

Si vous trouvez un bogue ou souhaitez demander une modification, ouvrez une issue :

https://github.com/PlakarKorp/plakar/issues

## Publication de versions

Les tags de version incluent l'interface web compilée, contrairement à `main`. Les versions sont créées depuis une branche `release/vX.Y` : créez-la depuis `main` pour une nouvelle version mineure et réutilisez-la pour ses versions correctives. Pour publier `vX.Y.Z` :

```sh
git switch release/vX.Y        # for vX.Y.0: git switch -c release/vX.Y main
# set version to "vX.Y.Z" in utils/utils.go
make release-ui
git commit -am "release vX.Y.Z"
git tag vX.Y.Z
git push origin release/vX.Y vX.Y.Z
```

Exécutez `make release-ui` pour chaque version, y compris les versions correctives : la branche contient déjà l'interface de la version précédente, et le workflow de publication refuse un tag dont l'interface n'a pas été compilée depuis son propre `ui/web/src`.

## Communauté

- [Discord](https://discord.gg/A2yvjS6r2C)
- [Reddit](https://www.reddit.com/r/plakar/)
- [YouTube](https://www.youtube.com/@PlakarKorp)

## Journal des modifications

Voir [CHANGELOG.md](./CHANGELOG.md) pour les notes de version et l'historique des versions.
