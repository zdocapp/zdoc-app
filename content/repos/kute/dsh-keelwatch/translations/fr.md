<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![tableau de bord](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> L'image ci-dessus utilise le mode de données d'exemple du tableau de bord (`?demo=1`) pour illustrer la mise en page ; une page en direct affiche vos propres sessions.

Keelwatch vous aide à répondre à une question très concrète avant de mettre à niveau DeepSeek Harness (DSH) : **les outils dont dépendent vos sessions fonctionneront-ils encore ?** La version 2 associe la surveillance des plugins en direct à une CLI locale pour l'inspection, les répétitions de mise à niveau et la récupération.

| Problème | Ce que vous observez | Ce que fait keelwatch |
|:---|:---|:---|
| Un plugin cesse silencieusement de fonctionner | DSH démarre normalement, mais une capacité a disparu | Lit le résultat de chargement de chaque bundle et signale le paquet exact qui a échoué |
| Une session perd un outil après une mise à niveau | Un appel qui réussissait auparavant disparaît ou change de forme | Compare les appels directs antérieurs aux noms d'outils et schémas d'entrée du dernier en-tête de requête |
| DSH ne parvient pas à démarrer | L'interface graphique et le rapport de chat sont indisponibles | Inspecte les manifestes et correctifs locaux, compare avec un point de contrôle et peut restaurer la configuration gérée par Keelwatch |
| L'amont a évolué, la prochaine réinstallation cassera | Fonctionne aujourd'hui, échoue après mise à niveau | Compare les plages de dépendances déclarées au registre et classe la dérive (major / minor / patch) |
| Un outil défaillant est relancé indéfiniment | Les jetons brûlent, les tours ralentissent | Applique en option un délai de refroidissement par session et par outil. Les annulations utilisateur et refus du frein sont exclus |
| Le coût en jetons reste un mystère | Factures élevées, aucune attribution | Attribue les jetons de surface par source (`user` / `model` / `tool` / `plugin:xxx`) et liste les messages individuels les plus coûteux |

## D'abord, qu'est-ce qu'un bundle ?

Un **profil (profile)** DSH (`~/.dsh/profiles/<name>/`) est un assemblage de plugins. L'unité que vous installez est un **bundle** : un paquet npm accompagné d'un correctif de configuration (`cordis.patch.yml`) qui insère plusieurs *lignes (rows)* de plugins dans votre profil. Dire « un plugin est cassé » peut donc signifier que le paquet n'a pas pu se charger ou qu'une ligne est mal configurée. La ligne `bundles:` du rapport correspond à la couche paquet ; `row` correspond à la couche configuration.

## Installation

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**Dans le marché de plugins DSH** : il n'existe pas d'index central — ajoutez cette URL dans Plugins → Discover → Add index source :

```
https://kute.github.io/dsh-keelwatch/index.json
```

Plage DSH prise en charge : `>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`. Le paquet nécessite Node `>=22.19`. Les lanceurs DSH utilisés en CI requièrent `^24.22.3 || >=26.13.1`. Pour DSH 0.2.x, utilisez Keelwatch 0.4.3.

## CLI : vérifier une mise à niveau

Depuis un dépôt cloné, remplacez `keelwatch` par `node lib/cli.js` ci-dessous. Dans un projet npm où le paquet est installé, utilisez `./node_modules/.bin/keelwatch`. Le profil par défaut est `web` ; passez explicitement `--profile` pour travailler sur un autre profil. La sortie est au format JSON. `--out file.json` crée un nouveau fichier et refuse d'en écraser un existant.

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor` (alias `inspect`) et `preflight` inspectent les fichiers sans importer le code candidat. Une vérification cible couvre les plages de moteurs, les dépendances, les lignes de correctif et certains indices de compatibilité. `preflight` retourne **0** pour des contrôles statiques sans anomalie, **1** en cas d'incompatibilité bloquante et **2** pour des risques, des preuves insuffisantes ou une entrée invalide. `doctor` signale aussi les constats non bloquants en JSON avec le code de sortie 0.
- Les autres commandes nécessitent une observation enregistrée. `sessions --from-profile old --profile new` associe le même pseudonyme de session entre profils. `missing` et `changed` comparent avec des appels directs réussis antérieurs ; `unknown` indique que les preuves actuelles sont indisponibles. La simple présence ne prouve pas l'exécution. `impact` s'appuie sur les préréglages observés et les correspondances explicites `toolToBundle`.
- `simulate` rejoue les résultats enregistrés selon la politique par défaut avec le seuil d'erreurs consécutives fourni (2–100). `successes` compte les appels réussis qu'il aurait bloqués.

### Lancer une répétition locale

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

Utilisez des chemins absolus vers des fichiers `lib/bin.js` DSH de confiance et des bundles locaux dont les dépendances sont installées. Chaque essai exécute le code dans un profil headless temporaire avec un modèle simulé sur loopback. **Cela n'offre aucun bac à sable au niveau du système d'exploitation.** Le modèle ne demande que l'état `keelwatch_report`. `--tool` vérifie une déclaration et ne rejoue jamais un appel d'outil capturé. `--profile` compare les exigences observées à l'en-tête headless, qui peut différer d'un préréglage Web. Une comparaison avec la référence signale les outils supprimés ou modifiés. `isolate` nécessite une base fonctionnelle et une combinaison défaillante reproductible ; il conserve les dépendances déclarées ensemble.

### Enregistrer une référence et restaurer

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

Créez le point de contrôle **avant** d'effectuer des modifications, après avoir observé une ligne active et un appel direct réussi durant cette exécution. Le profil dispose d'un seul point de contrôle. `verify` vérifie dans la dernière session ou `--session <pseudonym>` la correspondance des schémas et des résultats directs réussis depuis le démarrage. Il se termine avec le code 1 si des preuves manquent ou si un contrôle échoue.

Examinez `configChanges` et `canRestoreRow`. Pour appliquer l'aperçu, exécutez `keelwatch recover --profile keelwatch-verify --confirm <patch>` avec l'identifiant `patch` **courant**. La récupération sauvegarde le correctif et ne modifie que la section `config` gérée par Keelwatch. Les versions de paquets, les autres lignes et le YAML écrit à la main restent intacts. Redémarrez puis vérifiez à nouveau.

## Configuration

Choisissez comment gérer la surcharge du profil :

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration. L'enregistrement valide les valeurs et remplace la section `config` de la ligne par un mappage JSON sur une ligne après avoir créé une sauvegarde.
2. **YAML** — modifiez directement `~/.dsh/profiles/<profile>/cordis.patch.yml`. L'interface graphique traite un mappage en bloc écrit à la main comme étant en lecture seule.

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## Tableau de bord (optionnel, désactivé par défaut)

Activez-le depuis la page de configuration du plugin ou dans le YAML :

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

Ouvrez **打开仪表盘 ↗** depuis la page de configuration ou accédez à `/keelwatch/dashboard` sur la même origine DSH. Utilisez `?demo=1` pour des données synthétiques ou `?lang=en` pour l'anglais.

Les huit onglets couvrent les capacités, les sessions, les traces, l'utilisation, les incidents, les changements, la protection et la mise à niveau/récupération. Filtrez par session ou par outil et exportez un résumé d'incident avec horodatages, compteurs, types d'événements, codes et durées. Sous les onglets figurent la santé des bundles, la dérive, l'état du frein, les temps des outils, les sources de jetons, les messages coûteux, une tendance sur sept jours et l'historique récent.

Conservez DSH lié à loopback. Les routes du tableau de bord, de statut, de configuration et d'historique exigent le jeton GUI lorsque l'hôte l'annonce. Sinon, elles comparent l'hôte de `Origin` à `Host` lorsqu'il est présent ; les requêtes sans `Origin` peuvent passer. Désactiver le tableau de bord supprime uniquement les routes du tableau de bord et de statut.

## Déroulement de la détection

| Contrôle | Moment |
|:---|:---|
| Santé des bundles (échec de chargement ?) | 5 s après le démarrage, puis selon la planification du radar lorsqu'il est activé |
| Dérive des dépendances | Au démarrage, puis toutes les `checkIntervalHours` heures |
| Frein d'échec | Temps réel : comptabilisé après chaque appel, appliqué avant le suivant |
| Jetons / latence | Cumulés en temps réel, résumés à la demande |

`checkIntervalHours` (24 par défaut, `0` = au démarrage uniquement) définit les vérifications périodiques. Les rapports et requêtes du tableau de bord partagent un cache d'analyse de courte durée et peuvent déclencher une nouvelle analyse.

## Comment vous êtes informé

1. **Journaux** — les constats graves sont également envoyés sur `stderr` (p. ex. `~/Library/Logs/dsh-web.err.log`), afin qu'ils subsistent sans ouvrir de session.
2. **Page du plugin** — une liste *recent detections* indiquant l'heure, le niveau et une ligne bilingue par entrée.
3. **Chat** — `keelwatch_report` pour le rapport complet accompagné d'une conclusion.

Il n'injecte jamais de bruit de surveillance dans votre conversation : le push consomme du contexte, le pull reste plus propre.

## Où réside l'historique

| Emplacement | Contenu |
|:---|:---|
| Page du plugin → recent detections | 20 dernières entrées : heure, niveau, ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | Enregistrements bruts (`kind`/`level`/`en`/`zh`/`detail`/`at`) |
| `GET /keelwatch/history?limit=50` | Mêmes données via HTTP |

`DSH_HOME` vaut `~/.dsh` par défaut. En 2.0, chaque profil dispose de son propre répertoire. Les anciens fichiers partagés d'historique et de frein sont ignorés. L'historique est compacté à 500 entrées et `retentionDays` (7 par défaut). `runtime.json` conserve jusqu'à 64 sessions et 512 événements récents. L'état d'exécution et du frein (`brake.json`) est enregistré toutes les 30 secondes et lors d'un déchargement normal. Un fichier `checkpoint.json` explicite reste conservé jusqu'à son remplacement ou sa suppression.

L'enregistreur stocke les pseudonymes de sessions et d'appels, les noms, les empreintes de schéma, l'utilisation et les résultats. Il omet les prompts, les arguments d'outils et les résultats. Définissez `captureRuntime: false` pour arrêter l'enregistrement des instantanés d'exécution ; désactiver uniquement l'attribution des coûts peut laisser l'enregistrement actif si le radar ou le tableau de bord est activé. Les fichiers existants sont conservés. `previews: true` peut exposer des extraits de messages dans les rapports en direct et le tableau de bord. Traitez les points de contrôle, sauvegardes de configuration et exports comme des données privées.

## Le rapport

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

Chaque section comporte une lecture `EN:` et une lecture `ZH:`, et le rapport se termine par une unique `Conclusion` vous indiquant s'il faut agir :

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

Notes de lecture :

- `bundles` correspond à la couche paquets (y compris les bundles livrés mais désactivés) ; `drift` analyse uniquement les paquets dont le `package.json` est réellement présent sur disque, d'où l'écart entre les compteurs.
- `no findings` avec `alertLevel: major` signifie seulement qu'aucune frontière de version majeure n'a été franchie — définissez `all` pour voir les versions mineures.
- `unattributed` indique que la source était indisponible, par exemple parce qu'un message précède le démarrage ou que son enregistrement a expiré.

## Ce qu'il ne fait volontairement pas

L'hôte gère les délais d'expiration, les annulations et les rappels d'appels répétés. Keelwatch laisse intacts les appels en cours et le code source des plugins.

## Précision de l'attribution

| Dimension | Précision |
|:---|:---|
| Total de session, pression du contexte | Exacte (`ctx.tokenMeter` de l'hôte) |
| Jetons par type de source de message | Exacte pour les événements observés après le chargement de keelwatch |
| Latence et taux d'erreur par outil | Appels avec exécution et résultat final appariés ; p95 utilise les 200 derniers échantillons par outil |
| Attribution à un paquet npm | Mappages d'outils explicites ou étiquettes de source fournies par le plugin |

## Développement

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

Utilisez pnpm 11 pour le développement. `test/e2e-cordis.test.mjs` monte le plugin avec un vrai Cordis. Seul `tools` est injecté statiquement. Les minuteurs sont résolus via `std:timer`, l'ancien service `timer` ou un minuteur Node lié au cycle de vie.

Vérification et retour arrière : [VERIFY.md](VERIFY.md), [scripts/rollback.sh](scripts/rollback.sh).

## Licence

[MITNC-1.1](LICENSE) (MIT + No Capture License) — source-available, not OSI open source.
