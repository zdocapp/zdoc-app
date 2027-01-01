<div align="center">

<img src="https://img.pub/p/e810c5680509b4f051a5.png" width="128" alt="Logo LandPPT" />

# LandPPT

Plateforme de génération de présentations basée sur les grands modèles de langage (LLM) : saisissez un sujet ou importez des documents pour générer des diapositives HTML / SVG modifiables, avec prise en charge des notes d'orateur, de la narration page par page, des vidéos explicatives et de l'export multi-format.

[![GitHub stars](https://img.shields.io/github/stars/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/network)
[![GitHub issues](https://img.shields.io/github/issues/sligter/LandPPT?style=flat-square)](https://github.com/sligter/LandPPT/issues)
[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg?style=flat-square)](LICENSE)
[![Python](https://img.shields.io/badge/python-3.11+-blue.svg?style=flat-square)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg?style=flat-square)](https://fastapi.tiangolo.com)
[![Docker](https://img.shields.io/badge/docker-supported-blue.svg?style=flat-square)](https://hub.docker.com/r/bradleylzh/landppt)

**简体中文** · [English](README_EN.md) · Version actuelle `0.6.0`

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/sligter/LandPPT) | 
[Español](https://zdoc.app/es/sligter/LandPPT) | 
[Français](https://zdoc.app/fr/sligter/LandPPT) | 
[日本語](https://zdoc.app/ja/sligter/LandPPT) | 
[한국어](https://zdoc.app/ko/sligter/LandPPT) | 
[Português](https://zdoc.app/pt/sligter/LandPPT) | 
[Русский](https://zdoc.app/ru/sligter/LandPPT)

[Documentation](http://landppt-doc.52yyds.top/docs) · [Docker Hub](https://hub.docker.com/r/bradleylzh/landppt) · [Issues](https://github.com/sligter/LandPPT/issues) · [Discussions](https://github.com/sligter/LandPPT/discussions) · [Guide de déploiement](deploy/README.md)

</div>

## ❤️ Sponsors

Ce projet est sponsorisé par <a href="https://a6api.ai/?auth=register&aff=SiOW">A6API (Bourse de tokens A6)</a> · **[Apparaître ici ?](mailto:ai@yydsapp.com)**

<details open>
<summary>Cliquer pour réduire</summary>

<table>
  <tr>
    <td width="300"><a href="https://a6api.ai/?auth=register&aff=SiOW"><img src="assets/sponsors/a6api.jpg" alt="A6API (Bourse de tokens A6)" width="280"></a></td>
    <td>
      <strong>Plateforme d'échange de tokens IA · Comparateur de prix de tokens</strong><br>
      🛒 <strong>Des milliers de fournisseurs, comparaison centralisée</strong> : multiplicateurs GPT dès 0,01 ; le routage intelligent sélectionne automatiquement les canaux rapides et économiques, une seule clé pour tous les modèles<br>
      🛡 <strong>Canaux authentiques, indemnisation 10x en cas de contrefaçon</strong> : contrôle strict contre la dilution, la falsification et la surfacturation des tokens ; prix bas sans compromis sur la qualité<br>
      🎁 <strong>10 millions de tokens gratuits par jour</strong> : renouvellement quotidien automatique ; chaque ami parrainé qui s'inscrit rapporte 10 millions supplémentaires, sans date d'expiration
    </td>
  </tr>
</table>

</details>

## Aperçu de l'interface

<table>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/home.png" alt="Page de présentation du produit" />
      <br /><sub>Page de présentation du produit</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/dashboard.png" alt="Accueil de création et projets récents" />
      <br /><sub>Accueil de création et projets récents</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor.png" alt="Espace d'édition : thème Rome antique" />
      <br /><sub>Espace d'édition et assistant IA (Exemple 1)</sub>
    </td>
    <td width="50%" align="center">
      <img src="assets/screenshots/editor-2.png" alt="Espace d'édition : thème veste" />
      <br /><sub>Espace d'édition et assistant IA (Exemple 2)</sub>
    </td>
  </tr>
</table>

<details>
<summary>Voir plus d'exemples (génération de discours / export)</summary>

<p align="center">
  <img src="https://img.pub/p/c53b752e0a6833c0ee87.png" alt="Exemple de génération de discours" />
  <br /><sub>Génération de discours</sub>
</p>
<p align="center">
  <img src="https://img.pub/p/62694101810bfa472db9.png" alt="Exemple de résultat d'export" />
  <br /><sub>Résultat d'export</sub>
</p>

</details>

## Fonctionnalités principales

- **Analyse multi-format de documents et recherche** : prend en charge `.pdf`, `.docx`, `.xlsx`, `.pptx`, `.md`, `.txt`, `.jpg`, `.jpeg` et `.png` (les fichiers Office sont analysés via MarkItDown et doivent contenir du texte modifiable ; `.doc` / `.xls` / `.ppt` ne sont pas pris en charge). Prend en charge la recherche et le résumé web avec Tavily et SearXNG.
- **Génération de diapositives en double mode** :
  - *Mode standard (HTML)* : confirmation des besoins → édition du plan → suivi des tâches → génération parallèle de diapositives HTML, avec modèles maîtres globaux, modèles de scénarios et édition conversationnelle dans la barre latérale IA.
  - *Mode rapide (packs de modèles SVG)* : l'IA génère un contenu structuré, l'associe aux mises en page réutilisables d'un pack de modèles et remplit les composants SVG ; prend en charge les packs intégrés, l'importation, la création depuis `.pptx` / `.potx` / `.ppsx` (« réplique visuelle » ou « conserver le fond d'origine », limite de 50 Mo / 40 pages par fichier) ainsi que la création par IA.
- **Multi-modèle et routage par rôle** : compatible avec OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, Ollama et les interfaces compatibles OpenAI (DeepSeek, Moonshot, Qwen, etc.). Permet d'assigner un modèle distinct pour le plan, les diapositives, l'édition, les modèles et les discours.
- **Images multi-sources** : intègre la bibliothèque locale, Pixabay / Unsplash et la génération d'images par IA (OpenAI DALL·E, Gemini, SiliconFlow, Pollinations), désactivé par défaut (`ENABLE_IMAGE_SERVICE=true` pour activer).
- **Discours, voix off et vidéos explicatives** : génère des scripts au format DOCX / Markdown / notes PPT ; prend en charge la narration page par page via Edge-TTS, Fish Audio et ComfyUI Qwen3-TD, et exporte des vidéos MP4 1080p (30/60 ips) avec sous-titres via `ffmpeg` ; la page de partage publique permet de lire l'audio et les sous-titres.
- **Comptes et déploiement multi-locataire** : connexion par nom d'utilisateur/e-mail, OAuth GitHub / Linux Do, vérification d'e-mail, limitation des inscriptions, Cloudflare Turnstile et système de crédits optionnel. Les tâches d'arrière-plan (PDF / PPTX / vidéo) s'exécutent de manière asynchrone via Worker.
- **Intégration automatisée** : service MCP Streamable HTTP intégré, endpoints compatibles OpenAI (`/v1/chat/completions`, `/v1/completions`, `/v1/models`) et API REST authentifiée par clé API.

### PPTX et autres méthodes d'export

Outre PDF, HTML, images, DOCX et Markdown, l'export PPTX propose 5 méthodes :

| Méthode d'export | Pages concernées | Caractéristiques | Dépendances supplémentaires |
| :--- | :--- | :--- | :--- |
| Export PPTX côté client (Beta) | Pages HTML | Conversion dans le navigateur ; texte et formes pris en charge modifiables | Aucune |
| PPTX objets natifs SVG | Pages SVG | Convertit le texte et les formes en objets PowerPoint natifs | Aucune |
| PPTX vectoriel fidèle SVG | Pages SVG | Un calque SVG complet par page pour une fidélité maximale | Aucune |
| PPTX basé sur images | Toutes | Captures côté serveur ; meilleure fidélité sur les mises en page complexes, non modifiable | Aucune |
| PPTX standard (hérité) | Pages HTML | Affiché uniquement si activé par l'administrateur avec une licence configurée | `APRYSE_LICENSE_KEY` |

## Démarrage rapide

### Prérequis

- Python 3.11+ (exécution locale depuis les sources)
- Node.js 22.12+ (requis pour compiler les ressources frontend en local)
- SQLite 3 (par défaut en local, aucune base de données externe requise)
- `ffmpeg` (requis pour l'export de vidéos explicatives)
- Docker et Docker Compose (optionnel pour le déploiement en conteneurs)

### Méthode 1 : Exécution locale (uv)

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

# 编译 Ant Design 前端资源
npm ci --prefix frontend
npm run build --prefix frontend

# 安装 Python 依赖
uv sync --extra dev

# 初始化配置（至少填写一个 AI 提供商的 API Key）
cp .env.example .env

# 启动服务（默认 http://localhost:8000，SQLite + 内存缓存）
uv run python run.py
```

<details>
<summary>Installation avec pip (sans uv)</summary>

```bash
git clone https://github.com/sligter/LandPPT.git
cd LandPPT

python -m venv venv
# Windows: venv\Scripts\activate
# macOS / Linux: source venv/bin/activate

npm ci --prefix frontend
npm run build --prefix frontend
pip install -e .
cp .env.example .env
python run.py
```

</details>

### Méthode 2 : Docker Compose (recommandé en production)

`docker-compose.yml` orchestre `landppt` (Web), `worker`, PostgreSQL, Valkey, RustFS (avec création automatique du bucket `rustfs-init`) et `pptx-renderer` :

```bash
cp .env.example .env
# 生产启动前至少修改：AI API Key、SECRET_KEY、POSTGRES_PASSWORD

docker compose up -d
docker compose logs -f landppt
```

- Interface web : `http://localhost:8000` (modifiable via `LANDPPT_PORT`)
- Documentation API : `http://localhost:8000/docs`
- Vérification d'état : `http://localhost:8000/health`
- Console RustFS : `http://localhost:9001` (compatible avec les anciennes variables `MINIO_ROOT_USER` / `MINIO_ROOT_PASSWORD`)

> L'orchestration de production désactive par défaut l'initialisation automatique de l'administrateur ; lors du premier déploiement, définissez `LANDPPT_BOOTSTRAP_ADMIN_ENABLED=true` ainsi que les identifiants souhaités, puis modifiez-les ou désactivez l'option après connexion.

### Méthode 3 : Conteneur Docker unique

```bash
# 先在当前目录准备 .env（至少包含 AI API Key）
docker pull bradleylzh/landppt:latest

docker run -d \
  --name landppt \
  -p 8000:8000 \
  -v $(pwd)/.env:/app/.env \
  -v landppt_data:/app/data \
  -v landppt_uploads:/app/uploads \
  -v landppt_reports:/app/research_reports \
  -v landppt_cache:/app/temp \
  -v landppt_lib:/app/lib \
  bradleylzh/landppt:latest
```

### Méthode 4 : Déploiement en un clic sur Railway

[![Deploy on Railway](https://railway.com/button.svg)](https://railway.com/deploy/landppt-ai-presentations)

Déploiement mono-nœud avec l'image officielle `bradleylzh/landppt` et PostgreSQL ; les fichiers sont stockés dans le volume persistant `/app/data`. Chaque déploiement génère automatiquement une clé `SECRET_KEY` aléatoire et un mot de passe administrateur (voir la variable d'environnement `LANDPPT_BOOTSTRAP_ADMIN_PASSWORD`).

<details>
<summary>Rechargement à chaud en développement, débogage frontend et tests de régression UI</summary>

```bash
cp .env.example .env
npm ci --prefix frontend
npm run build --prefix frontend
docker compose -f docker-compose-dev.yaml up -d --build
```

- La configuration de développement monte le code source local avec rechargement à chaud et initialise le compte `admin` / `admin123` (usage local uniquement).
- Les sources frontend se trouvent dans `frontend/` et sont compilées dans `src/landppt/web/static/antd/` ; en développement, exécutez `npm run dev --prefix frontend` pour la compilation en continu.
- Installez Chromium avant d'exécuter les tests isolés de régression UI :

```bash
uv run --extra dev python -m playwright install chromium
uv run --extra dev pytest tests/test_app_ui.py tests/test_antd_ui.py tests/test_antd_projects_ui.py tests/test_antd_account_ui.py tests/test_antd_admin_ui.py tests/test_antd_admin_management_ui.py tests/test_antd_community_ui.py tests/test_antd_images_ui.py tests/test_antd_templates_ui.py tests/test_antd_creation_research_ui.py tests/test_antd_home_generator_ui.py tests/test_antd_presentation_ui.py tests/test_antd_todo_ui.py tests/test_antd_editor_ui.py tests/test_antd_remaining_ui.py tests/test_template_package_workspace_ui.py -q
```

</details>

### Migrations de base de données

Les migrations sont détectées et exécutées automatiquement au démarrage par défaut (désactivable via `LANDPPT_AUTO_MIGRATE_ON_STARTUP=false`). Pour les bases partagées multi-nœuds ou la mise à niveau depuis une ancienne version vers les packs de modèles (migration `019`, ajoutant notamment `template_kind` aux anciens modèles et créant la table des versions), il est recommandé d'exécuter la migration séparément avant de démarrer la nouvelle version :

```bash
uv run python -m landppt.cli migrate
# Compose 环境：
# docker compose exec landppt python -m landppt.cli migrate
```

Consultez [deploy/README.md](deploy/README.md#helm-and-argo-cd) pour le stockage partagé, l'isolation du moteur de rendu et les Jobs de migration avec Helm et Argo CD.

## Configuration

Voir la liste complète des variables d'environnement dans [`.env.example`](.env.example) et leur définition dans `src/landppt/core/config.py`.

### Configuration minimale (local)

```env
DEFAULT_AI_PROVIDER=openai
OPENAI_API_KEY=your_openai_api_key_here
# 也可改用 ANTHROPIC_API_KEY / GOOGLE_API_KEY / 本地 Ollama

HOST=0.0.0.0
PORT=8000
```

### Paramètres obligatoires en production

```env
SECRET_KEY=replace-with-long-random-string
POSTGRES_PASSWORD=replace-with-strong-password

LANDPPT_BOOTSTRAP_ADMIN_ENABLED=false
# 首次部署可临时设为 true 并指定管理员账号密码
# LANDPPT_BOOTSTRAP_ADMIN_USERNAME=
# LANDPPT_BOOTSTRAP_ADMIN_PASSWORD=

LANDPPT_API_KEY=replace-with-strong-random-key
# 多密钥格式：LANDPPT_API_KEYS=admin:prod-key,robot:n8n-key

# 生产数据库与缓存
# DATABASE_URL=postgresql://landppt:password@localhost:5432/landppt
# CACHE_BACKEND=valkey
# VALKEY_URL=valkey://localhost:6379
```

### Options courantes

```env
# 按角色分配模型
OUTLINE_MODEL_NAME=gpt-4o-mini
SLIDE_GENERATION_MODEL_NAME=gpt-4o
SPEECH_SCRIPT_MODEL_NAME=gpt-4o-mini

# 深度研究
TAVILY_API_KEY=
# SEARXNG_HOST=http://localhost:8888
# RESEARCH_PROVIDER=tavily   # tavily | searxng | both

# 图像服务（默认关闭）
ENABLE_IMAGE_SERVICE=true
PIXABAY_API_KEY=
UNSPLASH_ACCESS_KEY=
SILICONFLOW_API_KEY=

# TTS 配音（可选）
# FISH_AUDIO_API_KEY=
# FISH_AUDIO_MODEL_ID=s2.1-pro-free
# FISH_AUDIO_REFERENCE_ID=
# COMFYUI_BASE_URL=http://127.0.0.1:8188
# COMFYUI_TTS_WORKFLOW_PATH=tests/Qwen3-TD-TTS.json

# 账号 / OAuth / 积分 / 旧版 PPTX 导出
# ENABLE_USER_REGISTRATION=true
# GITHUB_OAUTH_ENABLED=false
# ENABLE_CREDITS_SYSTEM=false
# APRYSE_LICENSE_KEY=
```

## Dépendances et limites fonctionnelles

| Fonctionnalité | Dépendances requises | Remarques |
| :--- | :--- | :--- |
| Génération de base (plan / PPT HTML) | Au moins une clé de fournisseur IA | Inférence locale hors ligne possible via Ollama |
| Recherche approfondie | `TAVILY_API_KEY` ou SearXNG | Optionnel |
| Images web / IA | `ENABLE_IMAGE_SERVICE=true` + clé correspondante | Désactivé par défaut |
| Création de packs de modèles depuis PPTX | LibreOffice `pptx-renderer` + modèle de modèles | Intégré dans Compose ; la réplique visuelle requiert un modèle multimodal avec entrée image |
| Export vidéo explicative (MP4) | `ffmpeg` | TTS ComfyUI / Fish Audio en option |
| Export PPTX standard hérité | `APRYSE_LICENSE_KEY` (licence commerciale) | Désactivé par défaut ; l'export côté client n'en dépend pas |
| Production multi-utilisateurs et tâches asynchrones | PostgreSQL + Valkey + RustFS + Worker | `docker-compose.yml` recommandé |

## MCP et intégration automatisée

Après connexion à LandPPT, créez une clé dans `Profil → API Key` (`/auth/profile#apikeys`) puis copiez la valeur d'en-tête avec le préfixe `Bearer ` dans `Profil → Configuration MCP` (`/auth/profile#mcp`). Renseignez ces paramètres dans tout agent compatible Streamable HTTP :

| Champ | Valeur |
| :--- | :--- |
| Nom du serveur | `LandPPT` |
| Type | Streamable HTTP (connexion à une URL) |
| URL | `http://127.0.0.1:8000/mcp` |
| En-tête | `Authorization: Bearer <API Key>` (ou `X-API-Key: <API Key>`) |

Outils et comportements courants :

- **Flux de génération** : `landppt_create_project` → `landppt_generate` (successivement `outline`, `free_template`, `slides` ; les projets utilisant un pack de modèles ignorent `free_template`) → `landppt_confirm_template` → `landppt_get_task`.
- **Exporter des fichiers** : appelez `landppt_export` avec `project_id` et `format`. `pptx_client` exécute le moteur de conversion de l'éditeur dans Chromium côté serveur pour exporter les diapositives HTML enregistrées en PPTX modifiable sans Apryse ; `html` exporte une archive ZIP HTML. L'utilisation de `pdf` et du format hérité `pptx` reste inchangée.
- **Télécharger des fichiers** : suivez l'avancement via `landppt_get_task(task_id)`. Une fois la tâche terminée, `download_url` est accessible avec la clé API du même compte ou la session navigateur. Pour un téléchargement sans connexion, appelez `landppt_get_download(task_id, confirm=true)` sur les tâches `html` ou `pptx_client`. Le lien est valable 15 minutes pour ce seul fichier ; toute réémission invalide l'ancien lien.
- **Autres opérations** : `landppt_search` / `landppt_describe` / `landppt_call` permettent d'appeler les interfaces d'édition, d'images, de scripts, de narration, etc. (limite MCP de 4 Mio par requête ; utilisez l'interface web ou REST pour les fichiers volumineux).
- **Permissions et sécurité** : les clés héritent des droits du compte (l'export MP4 et les flux autonomes nécessitent les droits administrateur). La suppression de projet, la restauration de version et la création de liens publics exigent `confirm=true`.
- **Accès distant et Helm** : seuls les hôtes locaux sont acceptés par défaut ; pour un déploiement distant, activez HTTPS et définissez `LANDPPT_MCP_HOSTS=ppt.example.com` (domaines séparés par des virgules ; inclure le port s'il n'est pas standard). Définissez `LANDPPT_ENABLE_MCP=false` pour désactiver MCP ; MCP est désactivé par défaut dans Helm.

## Structure du projet

```text
LandPPT/
├── src/
│   ├── landppt/          # FastAPI 主应用（api / web / services / database / core）
│   └── summeryanyfile/   # 文档解析与摘要工作流
├── frontend/             # Ant Design + Vite 前端源码
├── assets/screenshots/   # README 预览截图
├── deploy/               # 部署说明与运维配置
├── helm/                 # Helm Chart
├── docs/                 # 专项配置文档
├── tests/                # 单元与 UI 回归测试
├── docker-compose.yml    # 生产编排（Web + Worker + PG + Valkey + RustFS + Renderer）
└── docker-compose-dev.yaml
```

## Questions fréquentes (FAQ)

**Les liens d'images pointent toujours vers `localhost:8000` derrière un reverse proxy ?**  
Ouvrez `https://your-domain.com/ai-config`, renseignez votre domaine externe dans « Configuration de l'application → URL de base (`BASE_URL`) » et enregistrez. Voir [docs/base_url_configuration.md](docs/base_url_configuration.md).

**Erreur 500 sur la liste des modèles ou l'API des packs de modèles après une mise à niveau ?**  
Vérifiez les journaux de l'application et du Job de migration pour vous assurer que la migration `019` est terminée ; sinon, exécutez-la manuellement selon [Migrations de base de données](#数据库迁移).

**Le mode rapide nécessite-t-il une configuration séparée de Jev ?**  
Non, par défaut les modèles IA existants ou des règles sélectionnent la mise en page. Pour utiliser un modèle de décision dédié, renseignez le protocole, l'URL du point de terminaison, le modèle et la clé dans « Configuration système → Configuration du modèle de décision » puis testez la connexion.

**Comment activer le rendu des packs de modèles PPTX en déploiement depuis les sources ou en conteneur unique ?**  
Lancez séparément [docker-compose-pptx-renderer.yaml](docker-compose-pptx-renderer.yaml), faites pointer `LANDPPT_PPTX_RENDER_SPOOL` de l'application vers le même répertoire partagé que le moteur de rendu et assurez-vous que les permissions de lecture/écriture de l'utilisateur du conteneur concordent. Le moteur de rendu n'a pas besoin d'exposer de port HTTP.

**Comment configurer l'audio de narration Fish Audio ?**  
Renseignez votre clé API dans « Paramètres de génération → Synthèse vocale TTS → Fish Audio », puis sélectionnez Fish Audio dans l'outil de narration de l'éditeur ou les paramètres autonomes (modèle par défaut `s2.1-pro-free`, l'ID de voix peut rester vide).

## Contribution et sponsoring

Vos retours et Pull Requests sont les bienvenus via [Issues](https://github.com/sligter/LandPPT/issues) (merci de suivre Conventional Commits, ex. `feat(outline): ...` / `fix(web): ...`) :

1. Forkez le dépôt et créez une branche (`git checkout -b feat/your-feature`)
2. Validez vos modifications et exécutez les tests pytest concernés
3. Ouvrez une Pull Request avec les commandes de vérification ; joignez des captures d'écran en cas de modification UI ou de modèles

Pour toute demande de sponsoring, contactez [ai@yydsapp.com](mailto:ai@yydsapp.com) ou échangez dans [Discussions](https://github.com/sligter/LandPPT/discussions).

[Linux Do](https://linux.do/) — Une communauté faite par des développeurs, pour les développeurs.

## Licence

Ce projet est publié sous licence [Apache License 2.0](LICENSE). L'export PPTX standard optionnel via Apryse est soumis à sa propre licence commerciale ; veuillez vérifier votre conformité avant de l'activer.

<details>
<summary>Star History</summary>

[![Star History Chart](https://api.star-history.com/svg?repos=sligter/LandPPT&type=Date)](https://www.star-history.com/#sligter/LandPPT&Date)

</details>
