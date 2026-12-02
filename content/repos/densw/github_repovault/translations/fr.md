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

GitHub RepoVault est un outil de base de connaissances locale (local-first) pour les ressources GitHub. Il permet de collecter des dépôts GitHub, des articles et des liens vidéo, de récupérer automatiquement les métadonnées, de les classer et organiser, et de synchroniser les README des dépôts dans un coffre Markdown directement ouvrable dans Obsidian.

Le projet convient à toute personne qui met souvent des projets open source en favoris et souhaite consolider les ressources de ses Star / Watching / Fork dans une bibliothèque locale. Toutes les données d'exécution sont enregistrées localement par défaut ; les clés API et le jeton GitHub sont lus uniquement depuis les variables d'environnement ou `.env` et ne sont jamais écrits en base de données.

## Aperçu de l'interface

![Aperçu de l'accueil RepoVault](https://github.com/densw/github_repovault/blob/main/docs/images/home.png?raw=true)

## Fonctionnalités principales

- Importation par lot de liens : prend en charge le collage manuel de plusieurs URL.
- Importation de compte GitHub : prend en charge l'importation des dépôts Star, Watching et Fork.
- Importation depuis l'historique du navigateur : extrait les dépôts GitHub consultés depuis l'historique local du navigateur.
- Synchronisation des README : privilégie l'enregistrement du `README.md` original du dépôt amont.
- README en chinois : enregistre sous `README_ZH.md` lorsqu'un README chinois natif est détecté, ou récupère une version chinoise synchronisée via zdoc.
- Classification assistée par IA : peut utiliser DeepSeek ou OpenAI pour générer catégories, résumés, tags et raisons de sauvegarde ; en l'absence de clé, bascule sur une classification hors ligne.
- Compatible Obsidian : génère des répertoires et index Markdown selon `Catégorie/Sous-catégorie/NomDeRessource`.
- Maintenance Git locale : permet de cloner ou mettre à jour (`clone` / `pull`) les dépôts GitHub enregistrés dans `repos/` en local.
- Interface web locale : FastAPI + templates Jinja2 + JavaScript natif, sans étape de build frontend.

## Stack technique

- Python 3.10+
- FastAPI
- SQLite
- Jinja2
- JavaScript / CSS natif
- pytest
- Docker / Docker Compose

## Démarrage rapide

### Windows

```powershell
git clone https://github.com/densw/github_repovault.git
cd github_repovault

py -m venv .venv
.\.venv\Scripts\Activate.ps1

py -m pip install -U pip
py -m pip install -r requirements.txt

Copy-Item .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Ouvrez :

```text
http://127.0.0.1:8011
```

### macOS / Linux

```bash
git clone https://github.com/densw/github_repovault.git
cd github_repovault

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -U pip
python -m pip install -r requirements.txt

cp .env.example .env
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8011
```

Ouvrez :

```text
http://127.0.0.1:8011
```

## Démarrage avec Docker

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
./data   SQLite 数据库
./vault  Obsidian Markdown 知识库
./repos  克隆下来的 GitHub 仓库
```

Ces répertoires sont des artefacts d'exécution locaux ; il est déconseillé de les commiter dans des dépôts publics.

## Configuration

Après avoir copié `.env.example` en `.env`, renseignez selon vos besoins :

```env
DEEPSEEK_API_KEY=
OPENAI_API_KEY=

GITHUB_TOKEN=
GITHUB_API_BASE_URL=https://api.github.com

DEEPSEEK_MODEL=deepseek-v4-pro
OPENAI_MODEL=gpt-5.5

TRANSLATION_PROVIDER=zdoc
```

Paramètres courants :

| Paramètre | Description |
| --- | --- |
| `DEEPSEEK_API_KEY` | Clé API DeepSeek pour la classification IA ou le repli de traduction |
| `OPENAI_API_KEY` | Clé API OpenAI pour la classification IA ou le repli de traduction |
| `GITHUB_TOKEN` | GitHub Personal Access Token pour augmenter les limites de l'API |
| `GITHUB_API_BASE_URL` | Adresse de l'API GitHub, par défaut `https://api.github.com` |
| `TRANSLATION_PROVIDER` | Source du README chinois ; options : `zdoc`, `api`, `disabled` |

Si aucune clé IA n'est configurée, le projet fonctionne tout de même en utilisant des règles hors ligne pour la classification et les résumés.

## Flux de travail

```mermaid
flowchart LR
  A["提交链接或导入来源"] --> B["抓取网页 / GitHub 元数据"]
  B --> C["AI 或离线规则分类"]
  C --> D["写入 SQLite"]
  D --> E["生成 Obsidian Markdown"]
  E --> F["同步原始 README"]
  F --> G["保存中文 README"]
  F --> H["可选 clone / pull 仓库"]
```

Organisation des répertoires principaux :

```text
app/                 应用代码
app/services/        分类、导入、GitHub、README 同步、Vault 写入等服务
app/templates/       Jinja2 页面模板
app/static/          前端 JavaScript 和 CSS
tests/               pytest 测试
data/                本地数据库，运行时生成，不提交
vault/               本地 Obsidian 知识库，运行时生成，不提交
repos/               本地克隆仓库，运行时生成，不提交
```

## Aperçu de l'API

| Méthode | Chemin | Description |
| --- | --- | --- |
| `POST` | `/api/links` | Soumettre un ou plusieurs liens |
| `GET` | `/api/items` | Consulter la liste des ressources |
| `PATCH` | `/api/items/{id}` | Modifier les informations d'une ressource |
| `DELETE` | `/api/items/{id}` | Déplacer vers la corbeille |
| `POST` | `/api/items/{id}/restore` | Restaurer depuis la corbeille |
| `DELETE` | `/api/items/{id}/permanent` | Supprimer définitivement l'entrée d'index |
| `POST` | `/api/items/{id}/reclassify` | Reclassifier |
| `POST` | `/api/import/browser-history` | Importer des dépôts GitHub depuis l'historique du navigateur |
| `POST` | `/api/import/github` | Importer depuis GitHub Star / Watching / Fork |
| `POST` | `/api/git/update/{id}` | Mettre à jour un dépôt et synchroniser son README |
| `POST` | `/api/git/update-all` | Mettre à jour tous les dépôts GitHub |
| `POST` | `/api/readme/backfill` | Synchroniser en lot les README manquants |
| `GET` | `/api/settings` | Voir la configuration publique |
| `PUT` | `/api/settings` | Mettre à jour la configuration locale |
| `POST` | `/api/github/token` | Définir le jeton GitHub pour le processus en cours |
| `DELETE` | `/api/github/token` | Effacer le jeton GitHub du processus en cours |

Les points de terminaison d'importation prennent en charge `?wait=1` pour permettre aux scripts d'attendre la fin de la tâche.

## Développement et tests

```powershell
.\.venv\Scripts\Activate.ps1

python -m pytest
python -m compileall app
node --check app\static\app.js
```

Conventions du projet :

- Le backend reste basé sur FastAPI et privilégie le système de fichiers local.
- Le frontend utilise du JavaScript natif sans introduire de chaîne de build Node.
- Mettre à jour `.env.example` et README de manière synchronisée lors de l'ajout de nouveaux paramètres.
- Ajouter des tests pytest lors de l'ajout de nouveaux endpoints ou comportements clés.
- Ne jamais commiter `.env`, les bases de données, les coffres personnels, les dépôts clonés ou les répertoires de cache.

## Sécurité

Veuillez ne pas commiter les éléments suivants :

- `.env`
- `data/`
- `vault/`
- `repos/`
- `.venv/`
- `.idea/`
- `.pytest_cache/`
- Toute clé API, jeton GitHub, clé privée, cookie ou base d'historique de navigateur

Le fichier `.env.example` du dépôt ne contient que des champs vides ; les vrais secrets doivent rester uniquement dans votre `.env` local ou vos variables d'environnement système.

Il est recommandé d'utiliser les permissions minimales pour le jeton GitHub. La synchronisation des README de dépôts publics ne nécessite généralement que la lecture du contenu public ; pour accéder à des dépôts privés, accordez uniquement les droits en lecture seule nécessaires.

## Questions fréquentes

### Erreur 403 de l'API GitHub ou quota insuffisant

Définissez `GITHUB_TOKEN` dans `.env`, ou collez temporairement un GitHub Personal Access Token sur la page des paramètres puis réessayez.

### Aucun README chinois généré

Vérifiez `TRANSLATION_PROVIDER` :

- `zdoc` : tente de récupérer le README chinois depuis zdoc.
- `api` : utilise DeepSeek ou OpenAI configuré pour la traduction.
- `disabled` : enregistre uniquement le README original amont et les README chinois déjà présents dans le dépôt.

## Licence

Ce projet est open source sous licence [MIT License](LICENSE). Vous êtes libre d'utiliser, copier, modifier et distribuer ce code, à condition de conserver la mention de copyright d'origine et le texte de la licence.
