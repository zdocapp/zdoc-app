# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry est un point d'entrée (entrypoint) Docker générique et prêt à l'emploi implémenté sous la forme d'un unique script shell : `smartentry.sh`. Il assemble votre conteneur à l'exécution à partir d'un répertoire « assets », avec gestion de modèles (templating), application de correctifs (patching), initialisation de volumes et réconciliation des permissions.

- Licence : MIT (voir `LICENSE`)
- Programme principal : `smartentry.sh`
- Utilitaire CI optionnel pour les mainteneurs : `smartentry-build` (utilisé dans `.github/workflows/build.yml`)

---

## Ce que fait Smartentry

Au démarrage du conteneur, Smartentry peut :
- Charger des variables d'environnement depuis un fichier `env` (avec surcharges optionnelles) et vérifier les variables requises.
- Matérialiser une arborescence modèle `rootfs/` dans `/`, avec substitution des variables `{{VARNAME}}` depuis l'environnement.
- Appliquer des fichiers `patch`/diff depuis `patch/` au moment du build ou à l'exécution.
- Initialiser des volumes persistants depuis une archive lors du premier démarrage et corriger éventuellement le propriétaire.
- Réconcilier les modes et la propriété des fichiers à partir d'un fichier `chmod.list` capturé.
- Exécuter des hooks optionnels avant le templating et avant l'exécution de votre processus principal.
- Exécuter votre programme principal en tant qu'utilisateur spécifique ou UID/GID.

Tout cela est contrôlé à l'aide de variables d'environnement (voir ci-dessous) et d'un répertoire assets (par défaut `/opt/smartentry/HEAD`).

## Démarrage rapide

Dockerfile minimal :

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

Exemple d'assets montés ou intégrés dans l'image :

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

Exécuter :

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## Images précompilées

Ce dépôt publie des images précompilées via GitHub Actions (voir `.github/workflows/build.yml`). Les images sont taguées `smartentry/<base>:<tag>` (par ex. `smartentry/debian:bookworm`) et sont reconstruites lorsque les tags amont sont mis à jour. Ces images incluent `smartentry.sh` comme entrypoint et conviennent à une utilisation directe avec un volume `ASSETS_DIR`.

## Structure du répertoire assets

- `env` : configuration d'environnement (voir sections suivantes)
- `rootfs/` : arborescence modèle copiée vers `/` (avec templating)
- `patch/` : fichiers diff unifiés appliqués sur `/` (build-time ou runtime)
- `pre-entry.sh` : sourcé avant le templating
- `pre-run` : exécuté juste avant le programme principal
- `run` : programme principal invoqué par `CMD ["run"]`
- `volumes.list` : liste de chemins séparés par des retours à la ligne à archiver/restaurer
- Générés au moment du build (optionnel) :
  - `checklist.md5` : liste de sommes de contrôle utilisée pour préserver les modifications utilisateur
  - `chmod.list` : données capturées de mode et de propriété des fichiers
  - `volumes.tar` : archive des volumes listés

Le chemin de base par défaut est `ASSETS_DIR=/opt/smartentry/HEAD` (configurable).

## Flux d'exécution (modes build vs run)

Smartentry prend en charge deux modes d'entrée :

- Mode build : `smartentry.sh build`
  - Génère éventuellement `checklist.md5` à partir des fichiers cibles existants pour préserver les modifications utilisateur
  - Capture `chmod.list` lorsque `ENABLE_CHMOD_AUTO_FIX=true`
  - Applique les patchs au moment du build (`PATCH_MODE=buildtime`)
  - Ajoute les chemins de `volumes.list` à `volumes.tar`

- Mode run (par défaut) : `smartentry.sh run [args...]` ou `smartentry.sh <command>`
  - Détecte le premier démarrage via `INITIALIZED_FLAG`
  - Source `pre-entry.sh`
  - Charge/vérifie `env`, applique le modèle (`rootfs/`) et le patching à l'exécution
  - Initialise les volumes et corrige la propriété si activé
  - Applique les corrections `chmod`/`chown` depuis `chmod.list`
  - Exécute `pre-run` (si activé), puis exécute le programme principal ou la commande fournie

## Hooks et scripts

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`) : script optionnel exécuté en mode build avant les autres étapes.
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`) : sourcé à l'exécution avant le templating.
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`) : exécuté juste avant le programme principal.
- `RUN_SCRIPT` (`$ASSETS_DIR/run`) : programme principal lors de l'utilisation de `CMD ["run"]`.

À activer/désactiver avec `ENABLE_PRE_RUN_SCRIPT`, etc. (voir les options ci-dessous).

---

## Chargement de l'environnement et variables requises

- `ENV_FILE` vaut par défaut `$ASSETS_DIR/env`.
- Les lignes `KEY=VALUE` exportent des variables (sauf si `ENABLE_OVERRIDE_ENV=false` et que la variable est déjà définie dans l'environnement).
- Les lignes contenant uniquement `KEY` déclarent des variables obligatoires. Si `ENABLE_MANDATORY_CHECK_ENV=true`, Smartentry s'arrête si une variable requise est manquante.

Astuce : vous pouvez fournir des fichiers de type `.env` via un bind mount vers `$ASSETS_DIR/env`.

---

## Templating (`{{VAR}}`) et découverte de variables

- Les fichiers copiés de `rootfs/` vers `/` subissent une substitution de chaîne : chaque `{{VARNAME}}` est remplacé par la valeur de `$VARNAME`.
- Le remplacement est littéral pour `/` afin d'éviter de casser les chemins.
- Les variables sans valeur sont remplacées par une chaîne vide.
- Un script utilitaire est fourni pour lister les variables référencées dans les modèles :

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## Patching (build-time vs runtime)

- Stockez des diffs compatibles GNU `patch` sous `patch/`, avec des chemins de destination relatifs à `/`. Smartentry exécute `patch <destination> <diff-file>` pour chaque fichier ; le diff doit donc décrire comment transformer le fichier de destination existant.
- Choisissez le moment d'application avec `PATCH_MODE` :
  - `buildtime` : appliqué par `smartentry.sh build`
  - `runtime` : appliqué à chaque démarrage du conteneur
- Exemple d'arborescence :

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- Pour créer un diff à partir d'un fichier modifié :

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## Préserver les modifications utilisateur (sommes de contrôle)

- Lorsque `ENABLE_KEEP_USER_MODIFICATION=true` et que `checklist.md5` existe, Smartentry n'écrase un fichier cible que si sa somme de contrôle correspond toujours à la valeur enregistrée (c.-à-d. que l'utilisateur ne l'a pas modifié). Les nouveaux fichiers sont toujours créés.
- Générez `checklist.md5` en mode build : pour chaque fichier sous `rootfs/`, enregistre la somme de contrôle du chemin de destination s'il existe.

## Initialisation des volumes et permissions

- Listez les chemins à persister dans `volumes.list`. Le mode build ajoute chacun à `volumes.tar`.
- Au premier démarrage, si un chemin listé est vide ou manquant (ou lorsque `ENABLE_FORCE_INIT_VOLUMES_DATA=true`), il est extrait de `volumes.tar`.
- Corrections de propriété pour les utilisateurs non-root :
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` change le propriétaire du chemin de premier niveau
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` change la propriété de manière récursive

## Réconciliation des modes et de la propriété des fichiers

- Si `ENABLE_CHMOD_AUTO_FIX=true` en mode build, Smartentry capture le mode, le propriétaire et le groupe dans `chmod.list` pour tous les fichiers/répertoires sous `rootfs/` qui existent à destination.
- À l'exécution avec `ENABLE_CHMOD_FIX=true`, il applique les modes et la propriété enregistrés là où les chemins existent.

## Mappage d'utilisateur et de répertoire personnel

Vous pouvez exécuter le programme principal en tant que :
- Un UID spécifique (`DOCKER_UID`) : Smartentry associe ou crée une entrée `passwd`.
- Un nom d'utilisateur spécifique (`DOCKER_USER`) : Smartentry résout UID/GID.
- Par défaut : root (UID/GID 0).

`DOCKER_HOME` peut être surchargé ; Smartentry met à jour `/etc/passwd` pour refléter le nouveau répertoire personnel de l'utilisateur choisi.

## Durcissement de l'environnement (unset optionnel)

Définissez `ENABLE_UNSET_ENV_VARIBLES=true` pour vider l'environnement avant d'exécuter le programme principal, en ne conservant que `TERM`, `PATH`, `HOME` et `SHLVL`.

Utilisez ceci pour réduire les fuites accidentelles de secrets de build-time vers l'exécution.

## Référence de configuration (tableaux)

### Chemins de base et fichiers

| Variable | Par défaut |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime` (ou `runtime`) |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### Options de fonctionnalités

| Variable | Par défaut |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### Sélection d'utilisateur

| Variable |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## Projets d'exemple

- Parcourir des utilisations réelles des images Smartentry : [Recherche GitHub](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## Note de maintenance : utilitaire CI

Pour les mainteneurs du dépôt, un petit utilitaire Python (`smartentry-build`) orchestre les builds différentiels multi-architectures en CI. Il est utilisé par la GitHub Action définie dans `.github/workflows/build.yml`. Les utilisateurs finaux de `smartentry.sh` n'ont pas besoin de cet utilitaire.

## Licence

Licence MIT. Voir `LICENSE`.
