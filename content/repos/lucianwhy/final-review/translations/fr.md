# Final Review Agent

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-hero-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="docs/assets/readme-hero-light.svg">
  <img alt="Final Review Agent : des supports de cours aux fiches sourcées, examens blancs et révision des points faibles" src="docs/assets/readme-hero-light.svg" width="1200">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=9FDDBD&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91">
  <img alt="Organisez vos supports de cours en fiches de révision sourcées. Générez des examens blancs autour des points clés. Suivez vos erreurs et points faibles pour mieux cibler vos prochaines révisions." src="https://readme-typing-svg.demolab.com/?font=Noto+Sans+SC&amp;size=22&amp;duration=3500&amp;pause=1200&amp;color=286B59&amp;vCenter=true&amp;width=720&amp;height=48&amp;lines=%E6%8A%8A%E8%AF%BE%E7%A8%8B%E8%B5%84%E6%96%99%E6%95%B4%E7%90%86%E6%88%90%E6%9C%89%E6%9D%A5%E6%BA%90%E7%9A%84%E5%A4%8D%E4%B9%A0%E7%AC%94%E8%AE%B0%3B%E5%9B%B4%E7%BB%95%E8%80%83%E8%AF%95%E9%87%8D%E7%82%B9%EF%BC%8C%E7%94%9F%E6%88%90%E6%A8%A1%E6%8B%9F%E6%B5%8B%E9%AA%8C%3B%E8%BF%BD%E8%B8%AA%E9%94%99%E9%A2%98%E4%B8%8E%E8%96%84%E5%BC%B1%E7%82%B9%EF%BC%8C%E8%AE%A9%E4%B8%8B%E4%B8%80%E6%AC%A1%E5%A4%8D%E4%B9%A0%E6%9B%B4%E6%9C%89%E6%96%B9%E5%90%91" width="720" height="48">
</picture>

[![Python 3.11+](https://img.shields.io/badge/Python-3.11%2B-3776AB?style=flat-square&logo=python&logoColor=white)](pyproject.toml)
[![LangGraph](https://img.shields.io/badge/LangGraph-%E6%99%BA%E8%83%BD%E5%B7%A5%E4%BD%9C%E6%B5%81-286B59?style=flat-square)](docs/architecture.md)
[![PostgreSQL + pgvector](https://img.shields.io/badge/PostgreSQL-pgvector-4169E1?style=flat-square&logo=postgresql&logoColor=white)](docs/local-postgres.md)
[![FastAPI](https://img.shields.io/badge/FastAPI-%E6%8E%A5%E5%8F%A3%E6%9C%8D%E5%8A%A1-009688?style=flat-square&logo=fastapi&logoColor=white)](src/final_review/api.py)
[![Docker Compose](https://img.shields.io/badge/Docker-%E5%AE%B9%E5%99%A8%E9%83%A8%E7%BD%B2-2496ED?style=flat-square&logo=docker&logoColor=white)](compose.yaml)

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](README.md) |
[English](https://zdoc.app/en/lucianwhy/final-review) |
[Deutsch](https://zdoc.app/de/lucianwhy/final-review) |
[Español](https://zdoc.app/es/lucianwhy/final-review) |
[français](https://zdoc.app/fr/lucianwhy/final-review) |
[日本語](https://zdoc.app/ja/lucianwhy/final-review) |
[한국어](https://zdoc.app/ko/lucianwhy/final-review) |
[Português](https://zdoc.app/pt/lucianwhy/final-review) |
[Русский](https://zdoc.app/ru/lucianwhy/final-review)

<sub>Les autres langues sont traduites automatiquement via zdoc.</sub>

[Démarrage rapide](#快速启动) · [Capacités et implémentation](#能力与实现) · [Exemple d'utilisation](#跑通一次复习) · [Tests](#测试) · [Architecture](docs/architecture.md)

Un backend d'agent de révision pour examens finaux basé sur **LangChain + LangGraph + PostgreSQL/pgvector**. Peut fonctionner de manière autonome ou être intégré comme module Agent dans un système d'apprentissage.

Il ingère les supports de cours, assure l'indexation, les questions-réponses sourcées, la génération d'examens blancs, l'évaluation des réponses et le retour sur les points faibles. Le fichier [SKILL.md](SKILL.md) d'origine est conservé comme spécification métier ; [policy.py](src/final_review/policy.py) et le workflow implémentent les règles clés dans le code.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=dark">
  <img alt="Stack technique : Python, FastAPI, PostgreSQL, Docker, React, TypeScript, Vite, Git" src="https://skillicons.dev/icons?i=python,fastapi,postgres,docker,react,ts,vite,git&amp;theme=light" width="448" height="48">
</picture>

## Capacités et implémentation

| Capacité | Implémentation |
| --- | --- |
| Traitement des supports | PDF/DOCX via MarkItDown ; PPT/PPTX conservent le texte natif et sont convertis page par page en PDF et rendus en images pour un OCR complémentaire chinois/anglais ; anciens DOC via LibreOffice ; PNG/JPG/WebP via OCR ; puis nettoyage, découpage (chunking), Embedding et ingestion transactionnelle |
| RAG | Filtrage par cours/chapitre → rappel PostgreSQL/pgvector → seuil de pertinence → réordonnancement pondéré par source |
| Authentification et isolation | Mots de passe Argon2id gérés par FastAPI, cookies de session HttpOnly ; toutes les requêtes métier liées au `user_id` de la session |
| Tool Calling | Le modèle appelle `search_course_material`, exécute réellement le Retriever LangChain et reçoit `ToolMessage` ; jusqu'à deux tours |
| Sortie structurée | ChatModel + PromptTemplate + Pydantic, avec réessais bornés en cas d'erreur de structure |
| Workflow | LangGraph `StateGraph`, routage conditionnel, boucle de vérification des preuves, interruption pour saisie humaine |
| Stratégie de révision | Priorité aux annales ; allocation de 1 à 6 questions par point de connaissance ; validation des types et du nombre de questions ; conservation des explications de notation |
| Boucle de rétroaction | Génération de questions → réponse utilisateur → notation → mise à jour des points faibles de la session → priorité au tour suivant |
| Reprise | Checkpointer PostgreSQL personnalisé stockant l'état du graphe, le checkpoint parent et les écritures en attente (`pending writes`) |
| Révision des fiches | Retrouver les brouillons dans « Mes fiches », éditer le Markdown et les citations par point d'examen, aperçu des différences, confirmation pour archivage et historique immuable des versions officielles ; voir [Édition et confirmation des fiches](docs/note-review.md) |
| Brouillons officiels d'examen | Génération en arrière-plan après confirmation de la configuration, validation des types/barèmes/citations et revue question par question ; persistance des révisions Quiz/Question, récupération et aperçu des réponses et sources dans la conversation d'origine et sous « Examens blancs » ; voir [Génération de brouillons d'examen](docs/quiz-draft-generation.md) |
| Édition et passage officiel | Édition des brouillons, revue sémantique, confirmation et deux versions imprimables ; passage en ligne depuis la version confirmée, notation, vue question par question et questions de suivi. Validation d'ingénierie locale : 350 tests backend réussis, 12 tests PostgreSQL isolés réussis, 43 tests navigateur réussis ; voir [Rapport de développement M3](docs/m3-development-report-2026-10-12.md) |
| Gestion des erreurs (M4 Tour 1) | La notation officielle génère automatiquement des erreurs traçables ; filtrage combiné par cours, examen, chapitre, point de connaissance, type de question et état de maîtrise, marquage manuel et création d'exercices enregistrés sur une seule question ; voir [Rapport de développement et liste de recette manuelle](docs/m4-round1-development-report-2026-10-21.md). Le rapport et le plan restent en attente de développements ultérieurs. |
| Livraison | FastAPI `/docs`, réponses JSON, export Markdown séparant questions et réponses, Docker Compose |

Les résultats réels de vérification de M3 figurent dans le [Compte-rendu complet de recette](docs/m3-acceptance-2026-10-12.md) ; le démarrage local et les vérifications de bout en bout sont dans le [Manuel d'exploitation M3](docs/m3-local-runbook.md), et l'ordre d'auto-formation du code source dans le [Parcours d'apprentissage du code M3](docs/m3-source-learning-route.md).

```mermaid
flowchart TD
    A[Téléversement de support] --> B[MarkItDown / Nettoyage / Découpage]
    B --> C[Embedding → PostgreSQL / pgvector]
    D[Requête utilisateur] --> E[Routage d'intention]
    E -->|Génération d'examen| F[Confirmation des infos d'examen / interrupt]
    E -->|Q&A| G[Le modèle appelle l'outil de recherche de supports]
    F --> G
    C --> G
    G --> H[Q&A / Points clés et génération de questions]
    H --> I[Vérification des citations et du contenu]
    I -->|Échec avec budget de réessai| G
    I -->|Q&A validé| J[Retourner la réponse avec sources]
    I -->|Examen validé| K[Attente des réponses / interrupt]
    K --> L[Notation → Mise à jour des points faibles]
    L --> M[Retourner explications et conseils de révision]
    L -.Lire l'état au tour suivant.-> H
```

Il n'existe qu'un seul `FinalReviewAgent` ; les autres étapes du schéma sont des nœuds déterministes ou des appels au modèle. Voir [Architecture](docs/architecture.md) pour les choix techniques.

## Démarrage rapide

L'espace de travail cours et examens nécessite Python 3.11+, [uv](https://docs.astral.sh/uv/) et Docker (ou PostgreSQL + pgvector en local). Les Q&A et la génération par IA nécessitent en plus un modèle de chat prenant en charge le Tool Calling et un modèle d'Embedding ; les deux modèles peuvent provenir de fournisseurs différents compatibles OpenAI.

Le traitement local des fichiers PPT/PPTX/DOC requiert LibreOffice ; le rendu des pages PPT requiert `pdftoppm` de Poppler ; l'OCR d'images requiert Tesseract avec les packs de langue `chi_sim` et `eng`. Lors du lancement via Docker Compose, ces dépendances sont installées dans l'image. Si des outils ou packs de langue manquent, le téléversement affiche clairement la cause de l'échec. Les PPT sont traités jusqu'à 80 pages et les résultats de recherche conservent la position de la diapositive.

La compréhension visuelle des PPT/PPTX s'active via `MATERIAL_VISION_ENABLED=true`. `MATERIAL_VISION_MODEL_ID` sélectionne un ID de fournisseur existant dans `CHAT_MODELS` ; `MATERIAL_VISION_MODEL` désigne le modèle visuel disponible sur ce compte, par exemple [Qwen3-VL](https://help.aliyun.com/zh/model-studio/qwen3-vl-plus). Ce réglage n'affecte que le traitement des supports et ne modifie pas le modèle de chat. Le worker numérote séparément le texte natif, les notes de l'enseignant et les images originales des pages, structure les blocs de connaissances page par page en y liant les extraits sources, puis vérifie chaque bloc par rapport aux preuves ; l'OCR local ne fournit que des indices auxiliaires et ne peut servir de fait brut ni être indexé directement. Seuls les blocs validés sont indexés ; lorsqu'un bloc reste à vérifier, les autres contenus validés de la même page sont conservés, la page est marquée « Partiellement validée » et l'aperçu liste le statut, le type de source et les problèmes de chaque bloc. Les doutes soulevés lors de la structuration doivent être explicitement levés lors de la vérification ; les pages de sommaire passent par une vérification de navigation dédiée et ne participent pas à la recherche. Les fragments finaux sont en texte brut en conservant les symboles de code valides. Désactiver cette option utilise l'ancien pipeline d'extraction et l'aperçu indique clairement l'absence de vérification visuelle.

Le délai d'expiration par requête au modèle est contrôlé par `MATERIAL_VISION_TIMEOUT`, le nombre de réparations par `MATERIAL_VISION_REPAIRS`, et jusqu'à `MATERIAL_VISION_CONCURRENCY` pages (1–4) sont traitées simultanément par document. Le cache par page se trouve dans le répertoire `.analysis` portant le même nom que le fichier téléversé d'origine ; tout changement de modèle, de prompt ou de source invalide le cache. Les pages déjà vérifiées peuvent être réutilisées lors des réessais après échec ; un défaut de crédit ou un canal indisponible échoue explicitement sans basculer vers l'ingestion OCR brute.

Les anciens supports ne sont pas modifiés automatiquement. Utilisez `uv run python scripts/rebuild_materials.py --document-id DOCUMENT_ID --pages 6,7` pour inspecter des pages candidates ; les candidates résident dans `.analysis/candidate.json` et l'inspection partielle ne peut pas être publiée. Une reconstruction complète utilise `--publish`, remplaçant l'index de manière transactionnelle après vérification et Embedding tout en conservant l'ancienne version pendant l'opération ; les blocs en attente de vérification sont exclus de la recherche et les extraits de citations historiques sont conservés séparément. La reconstruction par lot utilise `uv run python scripts/rebuild_course_materials.py --course-id COURSE_ID --workers 2`. Exécutez ces commandes depuis la racine du projet, puis redémarrez le worker de supports et le backend pour activer le nouveau flux et l'endpoint d'aperçu des pages originales.

Si les outils ne sont pas dans le `PATH` du worker, configurez les chemins absolus des exécutables dans le `.env` du projet : `POPPLER_EXECUTABLE` (`pdftoppm`), `LIBREOFFICE_EXECUTABLE` (`soffice`), `TESSERACT_EXECUTABLE`. `TESSDATA_PREFIX` pointe vers le répertoire contenant `chi_sim.traineddata` et `eng.traineddata`. Sous Windows, il est conseillé d'utiliser `/` ; la configuration explicite prévaut sur le `PATH` et une configuration invalide signale l'option correspondante. Après modification, redémarrez le worker de traitement des supports depuis la racine du projet puis cliquez sur « Réessayer » sur les supports en échec. Les téléversements en double avec même nom et même contenu réutilisent le support existant et ne relancent pas automatiquement les tâches échouées.

```powershell
uv sync --frozen
Copy-Item .env.example .env
# 编辑 .env，填入 POSTGRES_PASSWORD 和 DATABASE_URL；使用 AI 功能时再配置模型
docker compose up -d postgres
uv run python -m final_review.migrations
uv run uvicorn final_review.api:create_app --factory --host 127.0.0.1 --port 8080 --workers 1
# 在另一个终端启动资料处理 worker
uv run python -m final_review.material_jobs
# 在第三个终端启动笔记生成 worker
uv run python -m final_review.note_jobs
# 在独立终端启动正式试卷生成 worker（使用用户选择的聊天模型）
uv run python -m final_review.quiz_jobs
# 首次使用 PDF 导出先安装 Chromium
uv run playwright install chromium
# 在第四个终端启动笔记导出 worker（无需模型 Key）
uv run python -m final_review.export_jobs
```

Ouvrez la [documentation de l'API](http://127.0.0.1:8080/docs). La commande de migration lit `DATABASE_URL` depuis `.env`, mettant également à niveau les bases existantes ; avec Compose, l'Agent exécute automatiquement les migrations au démarrage. Voir [Déploiement PostgreSQL local](docs/local-postgres.md).

Démarrage complet via Docker :

```powershell
docker compose up --build -d
```

La base de données écrit dans un volume nommé Compose. Par défaut, seuls les ports locaux sont exposés. L'implémentation actuelle utilise un verrou de session monoprocessus : **conservez `--workers 1` et ne lancez pas plusieurs réplicas du backend**.

Le téléversement `POST /knowledge/upload` enregistre le fichier original et renvoie immédiatement `202`, `job_id` et `document_id`. Un worker indépendant effectue l'analyse/OCR, le nettoyage et l'indexation ; la progression est consultable via `GET /api/courses/{course_id}/material-jobs/{job_id}` et un échec peut être relancé via `POST .../retry`. Les envois identiques peuvent inclure `Idempotency-Key` pour éviter les doublons. L'endpoint d'ingestion directe de Markdown `/knowledge/ingest` reste synchrone.

Lors de la génération de fiches dans le chat IA, l'utilisateur doit sélectionner explicitement au moins un support interrogeable du cours actuel (sélection simple, multiple ou totale) ; les consignes de rédaction peuvent rester vides. Les fiches puisent leurs preuves uniquement dans les supports sélectionnés et conservent l'extrait source de chaque élément. Si un chapitre précis est demandé mais introuvable dans les supports sélectionnés, le système invite à modifier les supports ou la consigne sans compléter avec d'autres chapitres.
Si le modèle de fiches ne répond pas au format structuré, le système réessaie au sein de la tâche en cours ; si la réponse du modèle ou la vérification des sources d'un lot échoue encore, ce lot génère un brouillon à partir d'extraits textuels des supports sélectionnés et l'indique comme « Extrait de support » dans le titre et la réponse du chat. Ce n'est que lorsque les supports sélectionnés ne contiennent aucun fragment textuel exploitable qu'aucune fiche ne peut être générée.
L'entrée du chat est d'abord classée par intention côté backend par le modèle sélectionné ; les demandes de fiches à mémoriser ou de notes d'avant-examen ouvrent la configuration de fiche, les questions ordinaires poursuivent le chat et les demandes ambiguës demandent d'abord une précision. Les fiches en file d'attente ou en cours de génération peuvent être annulées via le bouton « Annuler la génération » près du statut ou par la commande « Annuler la génération » ; un appel au modèle en cours peut se poursuivre jusqu'à la fin du lot actuel, mais aucun brouillon n'est publié après annulation réussie. Si le brouillon est déjà en phase finale d'enregistrement, l'annulation invite à attendre la fin.
Le sélecteur de supports de fiches accepte le glisser-déposer ou le clic pour téléverser. Les nouveaux fichiers y sont marqués par défaut « Téléversement externe », avec le nom du fichier comme titre par défaut et chapitre facultatif ; la sélection d'origine dans « Mes supports » reste inchangée. Une fois traité et indexé, le fichier est automatiquement coché, mais l'utilisateur doit toujours cliquer sur « Générer la fiche ». Pour un même utilisateur et un même cours, un support n'est réutilisé que si le nom de fichier et le contenu original sont identiques ; des noms différents pour un même contenu ou un même nom pour des contenus différents restent des supports distincts. Les fichiers sélectionnés en cours de traitement ou en échec doivent être attendus, relancés ou retirés et ne peuvent être ignorés silencieusement.
La zone de saisie du chat permet de glisser-déposer directement un ou plusieurs fichiers ou d'en sélectionner plusieurs via « + », avec téléversement automatique vers le cours actuel. Elle affiche les noms de fichiers et leur état ; une fois traités, ils peuvent être envoyés avec une question ou servir à générer une fiche ; retirer une pièce jointe annule seulement la sélection courante et conserve le support dans « Mes supports ». Les Q&A ordinaires utilisent le texte nettoyé des pièces jointes courantes, jusqu'à 12 000 caractères par fichier et 60 000 au total, en signalant clairement lorsque seul le début est fourni en cas de dépassement.
La configuration de fiche s'effectue dans une fenêtre modale dédiée sans déplacer la zone de saisie du chat ; le type de fiche reprend le même menu de sélection que la page. La configuration peut être annulée avant génération ; la trace d'annulation reste dans le chat, l'ancienne tâche ne peut plus être reprise et l'utilisateur peut relancer dans la même conversation.

| Configuration | Signification |
| --- | --- |
| LLM_API_KEY / LLM_BASE_URL / LLM_MODEL | Modèle de chat ; doit prendre en charge le Tool Calling |
| NOTE_MODEL_TIMEOUT / NOTE_MODEL_MAX_RETRIES | Délai d'expiration par requête du worker de fiches (120 s par défaut) et réessais bas niveau (1 par défaut) ; indépendant du `MODEL_TIMEOUT` du chat web |
| QUIZ_MAX_OUTPUT_TOKENS / QUIZ_CHOICE_BATCH_SIZE / QUIZ_WRITTEN_BATCH_SIZE | Budget de sortie par appel (16384 tokens par défaut), taille de lot objectif (5 par défaut) et subjectif (2 par défaut) ; examens officiels jusqu'à 100 questions |
| QUIZ_MODEL_TIMEOUT / QUIZ_MAX_REPAIRS | Délai par requête pour examens officiels (120 s par défaut) et budget borné de réparation (2 par défaut) ; génération par lots sauvegardant la progression vérifiée, reprenable après échec |
| EXPORTS_DIR | Répertoire privé d'export (par défaut `exports`) ; le backend et le worker d'export doivent pointer vers le même répertoire, qui ne doit pas être exposé en statique |
| EXPORT_PANDOC_EXECUTABLE / EXPORT_CHROMIUM_EXECUTABLE | Chemins absolus optionnels des convertisseurs ; utilise par défaut Pandoc et Playwright Chromium installés avec les dépendances |
| EMBEDDING_API_KEY / EMBEDDING_BASE_URL / EMBEDDING_MODEL | Fournisseur d'Embedding |
| EMBEDDING_DIMENSIONS | Doit correspondre à la dimension réelle ; l'API du fournisseur doit accepter le paramètre `dimensions` |
| DATABASE_URL | Chaîne de connexion PostgreSQL locale |
| AUTH_COOKIE_SECURE / AUTH_SESSION_DAYS | Option cookie HTTPS / durée de session (30 jours par défaut) |
| API_TOKEN | Bearer Token optionnel ; à configurer en déploiement partagé |
| TOP_K / RETRIEVAL_CANDIDATES | Nombre final de contextes / rappel initial, 5 / 20 par défaut |
| MIN_SIMILARITY / MAX_REPAIRS | Seuil de pertinence / nombre maximal de réparations de vérification, 0.25 / 1 par défaut |

Au démarrage, la configuration d'Embedding est vérifiée en base. En cas de changement de modèle, de dimension ou d'URL du fournisseur, réingérez dans une nouvelle base de données afin d'éviter de mélanger les espaces vectoriels.

## Exécuter un cycle complet de révision

```powershell
uv run python examples/demo.py
```

L'exemple téléverse des [supports pédagogiques](examples/course.md), exécute Q&A et génération de quiz, puis invite à saisir des réponses dans le terminal pour obtenir un retour. Ces supports sont des **exemples complétés par IA** et ne sont pas présentés comme de véritables cours magistraux. Le script utilise le backend et le modèle réels ; si `API_TOKEN` est activé, fournissez-le également à l'environnement du script.

Démonstration manuelle dans `/docs` :

1. `POST /knowledge/ingest` pour envoyer du Markdown ; ou `/knowledge/upload` pour envoyer un fichier.
2. `POST /agent/invoke` pour Q&A ou génération de quiz.
3. Si `needs_input` est renvoyé, soumettre les infos d'examen via `/agent/resume`.
4. Si `awaiting_answers` est renvoyé, soumettre toutes les réponses via `/assessment/evaluate`.
5. `GET /agent/export` exporte le Markdown, avec toutes les questions d'abord puis les réponses et explications regroupées à la fin.

Requête d'ingestion de support :

```json
{
  "course_id": "network",
  "title": "TCP 教学示例",
  "source_type": "ai_supplement",
  "chapter": "TCP",
  "markdown": "TCP 三次握手用于同步双方初始序列号。"
}
```

Requête de génération de quiz :

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "intent": "quiz",
  "message": "围绕 TCP 三次握手出题，重点练习原因分析",
  "chapter": "TCP",
  "exam_profile": {
    "question_types": ["short_answer", "fill_blank"],
    "emphasis": ["三次握手"],
    "excluded_topics": []
  }
}
```

`intent` prend en charge `auto` / `ask` / `quiz`. Sans `exam_profile`, le flux se met en pause en attente de confirmation utilisateur. Les tours suivants de la même session réutilisent les informations confirmées ou acceptent de nouvelles informations explicites.

Requête de soumission de réponses :

```json
{
  "course_id": "network",
  "session_id": "review-001",
  "answers": {
    "本轮返回的完整题目ID": "我的答案"
  }
}
```

Les clés de `answers` doivent couvrir tous les ID de questions du tour actuel. Les ID sont indépendants à chaque tour afin d'éviter toute réutilisation erronée d'anciennes réponses. La réponse d'évaluation contient `assessment.score`, le retour par question, les réponses de référence, `weak_points` et `suggestions`. Réessayer avec les mêmes réponses sur le même tour renvoie directement le résultat existant.

| Endpoint | Usage |
| --- | --- |
| GET /health | Vérification de disponibilité du processus ; n'indique pas la disponibilité du modèle |
| POST /knowledge/ingest | Ingestion Markdown |
| POST /knowledge/upload | Conversion et ingestion de fichiers |
| POST /agent/invoke | Démarre un tour de Q&A ou d'évaluation |
| POST /agent/resume | Complète les informations d'examen et reprend l'interruption |
| POST /assessment/evaluate | Soumet les réponses complètes, note et fournit le retour |
| GET /agent/session?course_id=...&session_id=... | Lit l'état public |
| POST /agent/recover?course_id=...&session_id=... | Récupère les nœuds inachevés après incident |
| GET /agent/export?course_id=...&session_id=... | Exporte le résultat en Markdown |

Pendant l'attente des réponses, ni les réponses de référence, ni le barème, ni les extraits contenant la réponse ne sont renvoyés. Une session inconnue renvoie `404`, un ordre d'opération invalide renvoie `409`, une entrée invalide renvoie `422` et une panne modèle/base de données renvoie `502`/`503`.

## Tests

```powershell
uv run pytest -q
uv run ruff check src tests examples eval
uv run ruff format --check src tests examples eval
```

Les tests par défaut utilisent un adaptateur de test explicite et ne nécessitent aucune clé de modèle. Ils couvrent l'encodage/décodage réel des requêtes LangGraph et LangChain, sans constituer une évaluation de précision du modèle.

Pour l'évaluation sur modèle réel, voir [eval/README.md](eval/README.md). Aucun pourcentage de précision ou de gain de rappel n'est pré-rempli.

## Portée et limites

- Backend monoprocessus ; les utilisateurs s'inscrivent par e-mail et mot de passe, et les données sont isolées selon le `user_id` récupéré côté backend depuis une session valide. Les points faibles s'accumulent au sein d'un même `session_id`.
- La recherche repose sur un calcul cosinus exact en base de données, sans HNSW, recherche hybride ni Reranker entraîné. Les poids de source et seuils sont heuristiques et demandent un réglage sur de vraies données de cours.
- La correspondance d'ID de citation et de texte exact est une vérification déterministe ; le soutien sémantique est relu par le modèle. La relecture, la génération de questions et la notation par modèle peuvent encore se tromper et ne valent ni preuve formelle ni note d'examen officielle.
- Les petits corpus utilisent un découpage par caractères, un nettoyage léger et une déduplication des fragments. Les documents scannés passent d'abord par l'OCR ; formules complexes et mises en page doivent être vérifiées par échantillonnage après conversion.
- Les étapes terminées sont récupérables ; les nœuds en échec peuvent rappeler le modèle et engendrer des coûts. Il manque encore des verrous distribués, le nettoyage automatique des checkpoints et une interface d'annulation des tâches.
- Le backend produit du JSON/Markdown ; la spécification complète d'interaction HTML reste dans le Skill et le backend actuel ne comporte pas de générateur de pages HTML.

## Structure du dépôt

```text
src/final_review/
  agent.py          # 图、状态、中断、反馈闭环
  llm.py            # LangChain 模型、工具循环、结构化输出
  rag.py            # 清洗、Embedding、Retriever、题源重排
  postgres.py       # PostgreSQL 事务、向量查询、按用户隔离的业务记录
  auth.py           # Argon2id 密码与服务端 Session
  checkpoints.py    # LangGraph Checkpointer
  schemas.py        # 请求、证据、知识点、题目、评分模型
  policy.py         # Skill 对应的可执行规则
  api.py            # FastAPI
  rendering.py      # 题答分离 Markdown
tests/              # 工作流、接口、模型协议、真实数据库测试
eval/               # 可运行的真实模型评测
examples/           # 教学资料与端到端演示
docs/               # 架构与取舍
SKILL.md            # 完整领域规范，可继续独立作为 Skill 使用
AGENTS.md           # 仓库长期复习规则
```

Références techniques : [Persistance LangGraph](https://docs.langchain.com/oss/python/langgraph/persistence), [Interruptions humaines](https://docs.langchain.com/oss/python/langgraph/interrupts), [Modèles LangChain](https://docs.langchain.com/oss/python/langchain/models).
