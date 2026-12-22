# GitHub RepoVault

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/densw/github_repovault">Deutsch</a> |
<a href="https://zdoc.app/en/densw/github_repovault">English</a> |
<a href="https://zdoc.app/es/densw/github_repovault">Español</a> |
<a href="https://zdoc.app/fr/densw/github_repovault">français</a> |
<a href="https://zdoc.app/ja/densw/github_repovault">日本語</a> |
<a href="https://zdoc.app/ko/densw/github_repovault">한국어</a> |
<a href="https://zdoc.app/pt/densw/github_repovault">Português</a> |
<a href="https://zdoc.app/ru/densw/github_repovault">Русский</a> |
<a href="https://zdoc.app/zh/densw/github_repovault">中文</a>

RepoVault est une collection locale de favoris pour projets open source. Collez un lien GitHub pour l'enregistrer, ou synchronisez vos propres Stars. Si vous oubliez le nom d'un dépôt, recherchez par usage, tags ou notes personnelles. Si vous craignez la suppression d'un projet, activez la sauvegarde du code source pour conserver une archive ZIP locale.

![Collection de bureau RepoVault avec données d'exemple](docs/images/home.png)

## Utilisation quotidienne

1. **Enregistrer** — Collez des liens de dépôts, fichiers, README ou Issues dans le champ d'accueil, un par ligne. L'enregistrement par lien n'exige pas d'ajouter une Star. Un même dépôt collecté depuis plusieurs entrées est fusionné, tout en conservant les liens précis dans la fiche détaillée.
2. **Organiser** — Décrivez l'usage avec des catégories et tags. Épinglez vos projets fréquents et notez votre cas d'utilisation. Vous pouvez aussi importer manuellement depuis Watching, Fork ou l'historique du navigateur.
3. **Retrouver** — Essayez de chercher « capture écran GIF ». Plusieurs mots peuvent correspondre à différents champs. Vous pouvez également filtrer par catégorie, source ou date d'ajout, ou chercher dans les README locaux.
4. **Protéger le code** — Activez la sauvegarde du code source pour les projets importants et vérifiez le fichier local après le premier téléchargement réussi. Le statut favori et la sauvegarde du code se règlent indépendamment.

## Synchronisation et mises à jour

| Tâche | Fréquence par défaut | Comportement |
| --- | --- | --- |
| Synchroniser mes Stars | Désactivée par défaut ; activée : contrôle au démarrage, nouveautés toutes les heures, vérification complète quotidienne | Nécessite un GitHub Token pouvant lire vos Stars. La première sync récupère tout par lots ; le retrait d'une Star n'est marqué qu'après une vérification complète réussie |
| Actualiser les fiches | Quotidienne (modifiable en hebdomadaire) | Vérifie la description et le README de tous les favoris GitHub actifs, y compris ceux ajoutés uniquement par lien |
| Sauvegarder les projets importants | Téléchargement immédiat à l'activation, puis à chaque vérification | Télécharge et vérifie un nouveau ZIP lorsque le commit de la branche par défaut change ; ne remplace le fichier local qu'en cas de succès |

Aucune tâche planifiée ne tourne lorsque le service est arrêté ; les éléments arrivés à échéance sont rattrapés au redémarrage. Exécutez un seul processus pour éviter des tâches de fond concurrentes. Retirer une Star ne supprime pas le favori local ; le placer dans la corbeille met les mises à jour en pause.

**Chaque projet important ne conserve que la dernière sauvegarde réussie du code source.** Si le dépôt distant est inaccessible ou si la vérification échoue, le fichier local est conservé. Désactiver la sauvegarde stoppe uniquement les futures mises à jour. Lors d'une suppression définitive, vérifiez si vous souhaitez aussi supprimer le ZIP. La sauvegarde n'inclut ni l'historique Git complet, ni les autres branches, sous-modules ou pièces jointes de Release. Ne comptez pas dessus pour les gros fichiers Git LFS ou dépendances externes. Pour restaurer d'anciennes versions ou prévenir une panne disque, conservez une sauvegarde séparée.

## Démarrage rapide

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

python -m pip install -U pip
python -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Ouvrez [Collection locale](http://127.0.0.1:8011) dans votre navigateur.

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --host 127.0.0.1 --port 8011
```

Ouvrez [Collection locale](http://127.0.0.1:8011) dans votre navigateur.

## Démarrage Docker

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault
cp .env.example .env
docker compose up --build
```

Adresse par défaut du service :

```text
http://127.0.0.1:8011
```

Docker monte les données d'exécution sur l'hôte :

```text
./.env   本地配置和密钥
./data   SQLite 数据库、定期更新的 README、源码 ZIP 和检查状态
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Ces répertoires sont des artefacts locaux d'exécution et ne doivent pas être commités dans un dépôt public.

## Configuration

Copiez `.env.example` vers `.env` et renseignez les champs selon vos besoins :

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=disabled
```

Paramètres courants :

| Paramètre | Description |
| --- | --- |
| `DEEPSEEK_API_KEY` | Clé API DeepSeek pour la classification IA ou le secours de traduction |
| `OPENAI_API_KEY` | Clé API OpenAI pour la classification IA ou le secours de traduction |
| `GITHUB_TOKEN` | GitHub Personal Access Token pour augmenter les quotas API |
| `GITHUB_API_BASE_URL` | URL de base de l'API GitHub, par défaut `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Source du README chinois : `zdoc`, `api`, `disabled` |

Une nouvelle installation utilise par défaut la classification locale par règles et désactive la traduction externe. Aucune clé IA n'est requise pour enregistrer des projets publics. L'activation de la classification ou traduction en ligne envoie le contenu nécessaire au service choisi. Lors d'une mise à niveau d'une instance existante, vérifiez vos réglages et `.env` pour éviter tout appel externe involontaire. Les requêtes GitHub nécessitent toujours Internet, mais le contenu enregistré reste consultable hors ligne.

## Stockage local

Sauvegardez vos données existantes et conservez votre `.env` avant toute mise à niveau. Les colonnes manquantes de la base sont ajoutées automatiquement au démarrage. Chemins par défaut :

| Chemin | Contenu |
| --- | --- |
| `data/knowledge.db` | Enregistrements SQLite, catégories, tags, notes personnelles et paramètres |
| `data/backups/<id>.zip` | Unique sauvegarde automatique du code source d'un projet important |
| `data/backups/<id>.md`, `<id>.json` | Dernier README récupéré et état de vérification |
| `vault/` | Notes et index de projets ouvrables dans Obsidian |
| `repos/` | Répertoire de travail pour les clones/mises à jour Git manuels, indépendant du backup ZIP |

## Aperçu de l'API

| Méthode | Chemin | Description |
| --- | --- | --- |
| `POST` | `/api/links` | Soumettre un ou plusieurs liens |
| `POST` | `/api/stars` | Synchroniser intégralement ses Stars avec fusion par source |
| `POST` | `/api/check` | Vérifier immédiatement tous les favoris GitHub actifs |
| `POST` | `/api/items/{id}/check` | Vérifier un dépôt unique |
| `GET` | `/api/items/{id}/zip` | Télécharger l'archive source sauvegardée |
| `POST` | `/api/categories` | Créer ou ajuster des catégories |
| `GET` | `/api/items` | Consulter la liste des ressources |
| `PATCH` | `/api/items/{id}` | Modifier les informations d'une ressource |
| `DELETE` | `/api/items/{id}` | Déplacer dans la corbeille |
| `POST` | `/api/items/{id}/restore` | Restaurer depuis la corbeille |
| `DELETE` | `/api/items/{id}/permanent` | Supprimer définitivement un élément de la corbeille ; passer explicitement `?delete_zip=true` pour supprimer aussi le ZIP |
| `POST` | `/api/items/{id}/reclassify` | Reclassifier |
| `POST` | `/api/import/browser-history` | Importer des dépôts GitHub depuis l'historique du navigateur |
| `POST` | `/api/import/github` | Importer depuis GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Mettre à jour un dépôt et synchroniser son README |
| `POST` | `/api/git/update-all` | Mettre à jour tous les dépôts GitHub |
| `POST` | `/api/readme/backfill` | Rattraper la synchronisation des README par lots |
| `GET` | `/api/settings` | Consulter la configuration publique |
| `PUT` | `/api/settings` | Mettre à jour la configuration locale |
| `POST` | `/api/github/token` | Définir le GitHub Token pour le processus courant |
| `DELETE` | `/api/github/token` | Effacer le GitHub Token du processus courant |

Les endpoints d'importation par lots (historique navigateur et GitHub) acceptent `?wait=1`. Envoyez `PATCH /api/items/{id}` avec `{"backup_enabled":true}` pour activer la sauvegarde du code source. Envoyez `PUT /api/settings` avec `{"refresh_days":"7","sync_stars":"1"}` pour passer à une vérification hebdomadaire et activer la synchronisation des Stars.

## Développement et tests

L'application repose sur Python 3.10+, FastAPI, SQLite, Jinja2 et JavaScript/CSS natif, sans étape de build frontend.

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Conventions du projet :

- Garder le backend basé sur FastAPI et orienté système de fichiers local.
- Utiliser du JavaScript natif côté frontend sans chaîne de build Node.
- Mettre à jour `.env.example` et le README à chaque nouvelle option.
- Ajouter des tests pytest pour tout nouvel endpoint ou comportement clé.
- Ne jamais commiter `.env`, bases de données, coffres personnels, dépôts clonés ou répertoires de cache.

## Sécurité

Ne commitez jamais les éléments suivants :

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Toute clé API, GitHub Token, clé privée, cookie ou base d'historique navigateur

Le fichier `.env.example` du dépôt ne contient que des champs vides ; les secrets réels doivent rester dans votre `.env` local ou vos variables d'environnement.

Appliquez le principe du moindre privilège pour le GitHub Token. Synchroniser les README de dépôts publics ne requiert que la lecture du contenu public ; pour les dépôts privés, accordez uniquement des droits en lecture seule selon besoin.

## FAQ

### GitHub API 403 ou quota insuffisant

Définissez `GITHUB_TOKEN` dans `.env` ou collez temporairement un GitHub Personal Access Token dans la page des paramètres puis réessayez.

### Aucun README chinois généré

Vérifiez `TRANSLATION_PROVIDER` :

- `zdoc` : récupère la traduction depuis les pages de dépôts publics indexés. Rendez-vous dans « Paramètres → Classification & Traduction → Traduction README », sélectionnez `zdoc` et enregistrez, puis cliquez sur « Vérifier maintenant » dans la fiche du projet. Les vérifications planifiées actualisent aussi la traduction. Le fichier `README_ZH.md` est stocké à côté des notes locales et peut être consulté ou téléchargé depuis la page de détails. Il n'est jamais poussé vers le dépôt distant ni écrit dans le ZIP source. En cas de dépôt non indexé ou d'échec, le fichier existant est conservé.
- `api` : utilise DeepSeek ou OpenAI configuré pour la traduction.
- `disabled` : enregistre uniquement le README d'origine et tout README chinois déjà présent dans le dépôt.

## Licence

Ce projet est publié sous licence [MIT License](LICENSE). Vous pouvez utiliser, copier, modifier et distribuer ce code librement, à condition de conserver la mention de copyright et le texte de licence d'origine.
