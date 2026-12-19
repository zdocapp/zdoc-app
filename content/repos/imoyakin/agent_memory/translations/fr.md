# Agent Memory

Agent Memory est un système de mémoire local-first destiné aux agents de codage. Il offre à un agent une mémoire de projet durable qui survit aux réinitialisations de contexte, aux nouvelles sessions et aux différents jours de travail, sans envoyer la base de mémoire vers un service hébergé.

Utilisez-le lorsque vous souhaitez qu'un agent retienne les conventions du projet, les décisions, les échecs connus, les préférences utilisateur, les faits liés à l'environnement et les conclusions de recherche, puis récupère ce contexte avant toute tâche future.

## Fonctionnalités

- Stocke des souvenirs durables sous forme d'enregistrements structurés comprenant le contenu, le résumé, les clés, les étiquettes, la source, la confiance, les métadonnées de fiabilité et l'état d'embedding.
- Recherche dans la mémoire par correspondance exacte combinée à une recherche vectorielle, en renvoyant des résultats consultatifs que l'agent doit comparer à la vérité actuelle du dépôt.
- Exécute un service résident par racine de projet pour superviser les tâches d'embedding, Qdrant, l'état IPC et la découverte des processus locaux.
- Utilise le stockage local Qdrant par défaut. Docker n'est pas requis.
- S'installe comme skill Codex avec un point d'entrée stable `bin/agent-memory`.
- Injecte un bloc géré `AGENTS.md` afin que les futurs agents sachent comment découvrir, interroger et alimenter la mémoire du dépôt courant.
- Fournit une passerelle locale et un proxy vers le tableau de bord Qdrant pour l'inspection visuelle.
- Prend en charge les installations binaires depuis GitHub Releases ou les compilations locales depuis les sources avec Cargo.

La mémoire est consultative. Les instructions actuelles de l'utilisateur, le contenu vivant du dépôt, la documentation officielle et les sorties d'outils récentes priment toujours sur la mémoire stockée.

## Installation

Clonez ce dépôt en tant que répertoire de skill :

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

L'installateur propose deux modes :

- L'installation binaire télécharge `agent-memory-<platform>` depuis GitHub Releases dans `bin/`.
- L'installation depuis les sources compile ce dépôt localement avec Cargo.

Les deux modes convergent vers :

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

Le mode choisi, le tag de version, la plateforme et la date de vérification hebdomadaire des mises à jour sont enregistrés dans `bin/install-state.json`. Ce fichier constitue des métadonnées locales d'exécution et n'est pas commité.

Après l'installation ou la mise à jour de la skill, redémarrez Codex afin que la `SKILL.md` mise à jour soit chargée.

## Initialiser un projet

Exécutez l'initialisation depuis le dépôt qui doit recevoir la mémoire :

```bash
agent-memory setup
```

Modifiez le fichier `memory.yaml` généré selon votre fournisseur d'embeddings, modèle, dimension et point de terminaison. Initialisez ensuite l'état d'exécution et démarrez le service supervisé :

```bash
agent-memory init --start-service
```

Par défaut, l'installation écrit `.agents/agent_memory/memory.yaml` et enregistre ce chemin dans un bloc géré `AGENTS.md`. La découverte vérifie cet ordre :

1. Pointeur de configuration mémoire dans `AGENTS.md`
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

Utilisez `--config` si vous souhaitez placer la configuration à un autre chemin pris en charge. Commitez `assets/memory.example.yaml` comme exemple partagé ; conservez les vrais fichiers `memory.yaml` en local sauf si votre projet souhaite volontairement les partager.

## Flux de travail quotidien de l'agent

Découvrir la configuration active :

```bash
agent-memory --agent memory discover
```

Rechercher avant un travail sensible à l'historique :

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

Ajouter une mémoire durable après des découvertes étayées par des preuves :

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

Générer les embeddings des enregistrements en attente :

```bash
agent-memory --agent service worker --once
```

La sortie lisible par un humain est activée par défaut. Les agents, scripts, tests et intégrations doivent passer `--agent` et analyser le JSON plutôt que d'extraire des tableaux de terminal.

## Modèle d'exécution

L'état d'exécution est local à la racine du projet, sauf si `--root` ou `memory_root` pointe ailleurs :

- `.memory/config.json` stocke la configuration d'exécution normalisée.
- `.memory/service.json`, `.memory/service.lock` et `.memory/service.log` suivent le service résident.
- `.memory/qdrant/<project>-<storage.instance_uuid>/` stocke les données locales de Qdrant.
- `.memory/qdrant-server.json` et `.memory/qdrant-server.log` suivent le processus Qdrant géré par le service.

Les enregistrements résident uniquement dans la base vectorielle configurée. Il n'existe aucune base JSONL, SQLite ou fichier ad hoc actif. Les nouveaux enregistrements sont insérés avec `embedding_status: pending` ; le worker met à jour le même point via `embedding`, `embedded` ou `failed`.

Qdrant est démarré uniquement par le service résident `agent-memory`. Si le point de terminaison configuré est déjà occupé par un processus Qdrant qui n'est pas rattaché au service de cette racine, le démarrage échoue au lieu de réutiliser silencieusement la mauvaise base de données.

## Service et interface

Démarrer ou réutiliser le service résident :

```bash
agent-memory service start
agent-memory service status
```

Lister les processus locaux Agent Memory :

```bash
agent-memory ps
```

Ouvrir le tableau de bord local Qdrant via la passerelle Agent Memory :

```bash
agent-memory service ui start
```

L'URL retournée ressemble à :

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

La passerelle peut également rattacher des passerelles distantes explicitement transférées par SSH :

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory ne crée pas de tunnels SSH et n'initie aucun rappel depuis des hôtes distants.

## Mises à jour

Exécutez une vérification hebdomadaire des versions depuis la racine de la skill :

```bash
scripts/install-agent-memory.sh --check-updates
```

Les installations binaires se mettent à jour silencieusement en remplaçant `bin/agent-memory` et en actualisant les fichiers de skill fournis dans la release. Les installations depuis les sources ne se recompilent pas silencieusement ; le script demande à l'agent de consulter l'utilisateur avant de mettre à jour, car une recompilation Cargo peut prendre du temps.

Les vérifications de mise à jour et l'actualisation des paquets n'écrasent pas `memory.yaml`, `.memory/` ni `.agents/agent_memory/` dans le dépôt cible.

## Releases

Les GitHub Releases sont générées par la CI à partir des tags de version :

```bash
git tag v0.1.0
git push origin v0.1.0
```

Le workflow de release compile et publie :

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- les fichiers `.sha256` correspondants
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

Le paquet de release de la skill contient le texte de la skill, les scripts d'installation, le code source Rust, les ressources, les références et les documents de conception. Il ne contient pas l'état local d'exécution `memory.yaml`, `.memory/`, `.agents/` ou `bin/`.

Les binaires de release utilisent le profil release Cargo de ce dépôt, qui privilégie une taille de paquet réduite avec `opt-level = "z"`, LTO, une seule unité de génération de code, la suppression des symboles et `panic = "abort"`.

## Configuration

Configuration locale par défaut des embeddings Ollama :

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

Embeddings compatibles OpenAI :

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

Pour les fournisseurs compatibles OpenAI, transmettez les identifiants via des variables d'environnement telles que `OPENAI_API_KEY`. Ne stockez pas de clés API dans `memory.yaml`.

Pour le contrat de configuration complet, consultez `references/configuration.md`.

## Désinstallation

Supprimer l'intégration d'un projet :

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

Le script de désinstallation supprime uniquement le bloc géré AGENTS exact généré par Agent Memory. Si un utilisateur a modifié ce bloc délimité, la désinstallation le laisse intact.

## README multilingue

zdoc se présente actuellement comme un outil gratuit qui traduit les README GitHub en plusieurs langues et les maintient à jour :

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

Tant que zdoc reste gratuit pour ce dépôt, utilisez-le comme point d'entrée public du README multilingue. S'il introduit des exigences payantes ou cesse de desservir ce dépôt, conservez le README anglais comme source de vérité et publiez les traductions depuis des fichiers Markdown gérés directement dans le dépôt.
