<p align="center">
  <img src="https://whisper.money/images/og_whisper_money.png?20260215075346" alt="Whisper Money" width="100%">
</p>
<p align="center">
<a href="https://zdoc.app/de/whisper-money/whisper-money">Deutsch</a> |
<a href="https://zdoc.app/es/whisper-money/whisper-money">Español</a> |
<a href="https://zdoc.app/fr/whisper-money/whisper-money">français</a> |
<a href="https://zdoc.app/ja/whisper-money/whisper-money">日本語</a> |
<a href="https://zdoc.app/ko/whisper-money/whisper-money">한국어</a> |
<a href="https://zdoc.app/pt/whisper-money/whisper-money">Português</a> |
<a href="https://zdoc.app/ru/whisper-money/whisper-money">Русский</a> |
<a href="https://zdoc.app/zh/whisper-money/whisper-money">中文</a>
</p>

# Whisper Money

<img src="https://github.com/whisper-money/whisper-money/actions/workflows/ci.yml/badge.svg" /> [![CC BY-NC 4.0][cc-by-nc-shield]][cc-by-nc]

**La façon la plus sûre de comprendre vos finances.**

Whisper Money est une application de finances personnelles axée sur la confidentialité qui vous aide à suivre, catégoriser et comprendre vos dépenses. Nous ne vendons pas vos données et ne créons pas de profils publicitaires. L'ensemble du code source est public, vous pouvez donc vérifier exactement où vont vos données.

> 💬 **Rejoignez notre communauté :** Que vous soyez un utilisateur en quête d'aide ou un développeur souhaitant contribuer, nous serions ravis de vous accueillir sur notre [serveur Discord](https://discord.gg/m8hUhx6D9D) ! Partagez vos retours, posez des questions, discutez de nouvelles fonctionnalités ou passez simplement du temps avec d'autres passionnés de confidentialité.

## Désormais en Rust

Depuis la v1.0.0, le backend tourne sur [Laravel Rust](https://laravel.com/rust/docs/0.x), un remplacement 1:1 de l'application Laravel (PHP) dont il est issu. Mesuré en production sur le même serveur, la même base de données et le même compte, les pages principales répondent 31 % plus vite et finissent de charger 32 % plus tôt : [les chiffres, page par page](rust/README.md#performance-php-vs-rust).

Vous auto-hébergez déjà une version 0.x ? Consultez [Mise à niveau depuis 0.x](#upgrading-from-0x) avant de récupérer la nouvelle image.

## Fonctionnalités

- 🔐 **Confidentialité d'abord** — Vos données vous appartiennent et nous ne les vendons jamais. Hébergez-la vous-même, dirigez l'IA vers un [modèle local](#ai-provider) et [désactivez la télémétrie](#telemetry) pour tout conserver entièrement sur votre propre infrastructure
- 🏦 **Gestion des comptes bancaires** — Suivez plusieurs comptes au même endroit, manuellement, à partir d'un import ou synchronisés directement depuis votre banque via l'[open banking](#bank-connections-open-banking)
- 📊 **Catégorisation des transactions** — Catégorisation automatique et manuelle
- 🤖 **Règles d'automatisation** — Configurez des règles pour catégoriser automatiquement les transactions
- 📈 **Informations financières** — Comprenez vos habitudes de dépense

## Stack technique

- **Backend :** [Laravel Rust](https://laravel.com/rust/docs/0.x) (Axum et Tokio), dans [`rust/`](rust/README.md)
- **Frontend :** React 19, Inertia.js v3, TypeScript
- **Style :** Tailwind CSS v4
- **Base de données :** MySQL 8, qui contient aussi la file d'attente, le cache et, par défaut, les sessions
- **Redis :** optionnel, pour les sessions
- **Tests :** `cargo test` et Vitest

## Système de design

L'interface suit un petit système de design construit sur shadcn/ui et les tokens Tailwind :

- [`docs/design-system.md`](docs/design-system.md) : les règles (tokens, composants, montants, graphiques, modèles de pages) et le catalogue des lacunes connues.
- [whisper.money/design-system](https://whisper.money/design-system) : aperçus en direct des vrais composants, avec bascules thème clair/sombre, mode confidentialité et thème de graphique.

## Exécution locale

Pour essayer l'application, [exécutez l'image Docker](#running-with-docker-production-image). Pour travailler dessus, il vous faut [Rust](https://rustup.rs) (rustup installe la toolchain épinglée), [Bun](https://bun.sh), Node.js avec npm (un script d'installation l'appelle), Docker pour la base de données, et le client `mysql`, qui charge le schéma.

1. **Clonez le dépôt et démarrez MySQL :**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
docker run -d --name whisper-money-mysql -p 127.0.0.1:3306:3306 \
  -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=whisper_money mysql:8.0
```

2. **Démarrez le backend :**

```bash
cd rust
cp .env.example .env          # then set DB_PASSWORD=secret
cargo run -- key:generate
cargo run -- migrate
cargo run                     # http://localhost:8000
```

3. **Démarrez Vite**, dans un autre terminal à la racine du dépôt, pour le frontend avec rechargement à chaud :

```bash
bun install
export WAYFINDER_COMMAND="env APP_BASE_PATH=. LOG_CHANNEL=stderr rust/target/debug/whisper-money wayfinder:generate"
bun run dev
```

L'application est disponible à l'adresse **<http://localhost:8000>**. Les e-mails, comme celui qui vérifie un nouveau compte, sont écrits dans la sortie du backend. [`rust/README.md`](rust/README.md) contient le reste : tests, workers et planificateur, et le schéma de la base de données.

## Exécution avec Docker (image de production)

`ghcr.io/whisper-money/whisper-money` contient tout dans un seul conteneur : le serveur web, les workers de file d'attente et le planificateur. `latest` est la build la plus récente ; pour rester sur une version, utilisez son tag (`1.0.0`, `1.0` ou `1`).

1. **Récupérez le dépôt**, pour son fichier Compose, et copiez le fichier d'environnement de production :

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
cp .env.production.example .env
```

2. **Générez la clé de chiffrement** et définissez-la comme `APP_KEY` dans `.env`. Conservez-la : les identifiants bancaires et les secrets de double authentification ne peuvent pas être lus sans elle.

```bash
docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show
```

3. **Définissez `DB_PASSWORD`** dans `.env`, et `APP_URL` sur l'adresse à laquelle vous ouvrirez l'application. Toute autre adresse, même `127.0.0.1` au lieu de `localhost`, affiche un `400 Bad request`.

4. **Démarrez les services :**

```bash
docker compose -f docker-compose.production.yml up -d
```

L'application sera disponible à l'adresse `http://localhost:8080`. Tant que vous n'avez pas configuré de fournisseur d'e-mail, les e-mails vont dans les journaux du conteneur. Y compris le lien qui vérifie un nouveau compte :

```bash
docker compose -f docker-compose.production.yml logs app | grep verify-email
```

Pour utiliser un autre port, définissez-le dans `.env` comme `APP_PORT` (`APP_PORT=3000`) et dans `APP_URL`, puis relancez `up -d`.

Pour conserver les sessions dans Redis plutôt que dans MySQL, définissez `SESSION_DRIVER=redis` et `REDIS_HOST=redis` dans `.env`, et démarrez aussi le service optionnel :

```bash
docker compose -f docker-compose.production.yml --profile redis up -d
```

## Déploiement sur Coolify

Whisper Money peut être facilement déployé sur [Coolify](https://coolify.io) à l'aide de notre modèle Docker Compose.

### Déploiement rapide

1. Dans Coolify, créez une nouvelle ressource et sélectionnez **Docker Compose**
2. Choisissez **Empty Compose File** comme source
3. Collez le contenu de notre modèle :
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Exécutez `docker run --rm ghcr.io/whisper-money/whisper-money:latest whisper-money key:generate --show` sur n'importe quelle machine disposant de Docker, enregistrez ce qu'il affiche comme `APP_KEY` dans les **Environment Variables** de Coolify, puis déployez !
5. Ouvrez l'application et inscrivez-vous. Tant que vous n'avez pas défini `MAIL_MAILER` et ses identifiants, aucun e-mail n'est envoyé : le lien qui vérifie votre compte se trouve dans les journaux du conteneur `whisper-money` (recherchez `verify-email`)

Le modèle inclut :

- Le conteneur d'application Whisper Money
- Une base de données MySQL 8.0 avec vérifications de santé
- Des volumes persistants pour les données et le stockage
- Des identifiants de base de données générés automatiquement

## Configuration

### Variables d'environnement requises

Le modèle Coolify et `.env.production.example` définissent déjà celles marquées d'un ✓.

| Variable           | Valeur | |
| ------------------ | ----- | - |
| `APP_KEY`          | Ce qu'affiche `whisper-money key:generate --show`, exécuté comme dans les étapes ci-dessus. Laissée vide, chaque démarrage en crée une nouvelle, et ce que la précédente a chiffré est perdu | |
| `APP_URL`          | L'adresse à laquelle l'application est servie. Les autres hôtes reçoivent un `400`, à l'exception de ses sous-domaines | ✓ |
| `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` | La base de données MySQL | ✓ |
| `CACHE_STORE`      | `database` : le conteneur ne démarre pas avec une autre valeur | ✓ |
| `QUEUE_CONNECTION` | `database` : le conteneur ne démarre pas avec une autre valeur | ✓ |
| `MAIL_MAILER`      | `resend` (avec `RESEND_API_KEY`), `smtp` (avec `MAIL_HOST`, `MAIL_PORT`, `MAIL_USERNAME` et `MAIL_PASSWORD`), `ses` (avec `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY` et `AWS_DEFAULT_REGION`), ou `log`, qui les écrit seulement dans les journaux du conteneur | ✓ |

### Variables d'environnement optionnelles

| Variable                | Valeur par défaut | Description                                                                                                                              |
| ----------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`            | Activer les e-mails automatiques (bienvenue, intégration, retours)                                                                       |
| `REGISTRATION_ENABLED`  | `true`            | Mettez à `false` pour fermer les inscriptions publiques (les routes `/register` renvoient un 403 et tous les CTA d'inscription sont masqués) tout en gardant `/login` ouvert |
| `SUBSCRIPTIONS_ENABLED` | `false`           | Activer les abonnements Stripe                                                                                                           |
| `STRIPE_KEY`            | -                 | Clé publique Stripe                                                                                                                       |
| `STRIPE_SECRET`         | -                 | Clé secrète Stripe                                                                                                                       |
| `STRIPE_WEBHOOK_SECRET` | -                 | Secret de signature de webhook Stripe                                                                                                    |
| `AI_PROVIDER`           | `gemini`          | Fournisseur d'IA pour toutes les fonctionnalités d'IA (`gemini`, `ollama` ou `openai-compatible`)                                        |
| `ENABLEBANKING_APP_ID`  | -                 | Active les [connexions bancaires](#bank-connections-open-banking) ; vide les laisse désactivées                                         |
| `TELEMETRY_ENABLED`     | `true`            | Mettez à `false` pour n'envoyer aucun événement d'utilisation à Whisper Money ([Télémétrie](#telemetry))                                 |
| `EMAIL_VERIFICATION_ENABLED` | `true`       | Mettez à `false` pour laisser entrer les nouveaux utilisateurs sans vérifier leur e-mail                                                |
| `SESSION_DRIVER`        | `database`        | Où sont stockées les sessions : `database`, `redis`, `file` ou `cookie`                                                                  |
| `REDIS_HOST`, `REDIS_PORT`, `REDIS_USERNAME`, `REDIS_PASSWORD`, `REDIS_DB` | `127.0.0.1`, `6379`, -, -, `0` | Le Redis de `SESSION_DRIVER=redis` ; l'image n'en exécute aucun. `REDIS_URL` les remplace tous |
| `LOG_CHANNEL`           | `stderr`          | `stderr` (`docker logs`) ou `daily` (fichiers dans `storage/logs`)                                                                       |
| `TRUSTED_PROXIES`       | tous              | IP ou CIDR séparés par des virgules des proxys dont les en-têtes `X-Forwarded-*` sont approuvés. À définir sur un serveur public          |
| `RUN_MIGRATIONS`        | `true`            | Mettez à `false` pour seulement vérifier le schéma au démarrage, sans migrer                                                             |
| `RUN_WORKERS`           | `true`            | Mettez à `false` pour n'exécuter aucun worker de file d'attente dans ce conteneur                                                        |
| `RUN_SCHEDULER`         | `true`            | Mettez à `false` pour n'exécuter aucun planificateur dans ce conteneur. Un seul conteneur peut l'exécuter                                |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Clés de signature OAuth. Vide : le conteneur utilise la paire dans `storage/keys/oauth-*.key`, ou sinon en génère une dans `storage/oauth-*.key`, et la réutilise à chaque déploiement. Pour la renouveler, supprimez les deux, puis redémarrez |

[`docker/rust/README.md`](docker/rust/README.md) explique l'image plus en détail.

### Télémétrie

La télémétrie est activée par défaut. L'image publiée envoie des événements d'utilisation (vues de pages, clics sans le texte cliqué, et ce qui est fait dans l'application), marqués avec votre domaine, au PostHog de Whisper Money, et les associe à l'e-mail et au nom de la personne connectée. Pour la désactiver, définissez ceci et relancez `up -d` (sur Coolify, redéployez). PostHog n'est alors jamais démarré. Un navigateur qui a déjà utilisé l'application peut rouvrir une page en cache une dernière fois avec la télémétrie active, jusqu'à sa prochaine requête au serveur :

```dotenv
TELEMETRY_ENABLED=false
```

### Mise à niveau depuis 0.x

Ces étapes concernent l'image Docker et Coolify. Une installation faite avec `setup.sh` exécute le code PHP du dépôt, que la 1.0.1 a supprimé avec le script, et n'a pas encore de chemin de mise à niveau : ne lancez pas `whispermoney upgrade` dessus, ce qui récupérerait la suppression et s'arrêterait à mi-chemin. Épinglez-la plutôt sur la dernière version 0.x, ce qui l'empêche aussi de proposer une mise à niveau (si vous avez déjà récupéré, la même commande restaure le code ; le volume de la base de données est intact) :

```bash
git checkout v0.2.16
```

La base de données, le volume de stockage et `APP_KEY` sont conservés : gardez les trois. Nouveau dans cette image : la [télémétrie](#telemetry), active sauf si vous la désactivez. L'image 0.x exécutait PHP avec un Redis intégré, et la nouvelle refuse de démarrer avec certains de ses réglages :

1. Enregistrez votre `APP_KEY`. Si vous n'en avez jamais défini, la 0.x affichait celle utilisée dans ses journaux au démarrage : copiez-la avant de recréer le conteneur, puis définissez-la.
2. Sauvegardez la base de données.
3. Démarrez la dernière image 0.x, `ghcr.io/whisper-money/whisper-money:v0.2.16-production`, une fois, même si vous exécutez déjà la 0.2.16 : avec Compose, définissez `WHISPER_IMAGE` sur celle-ci dans `.env` et lancez `up -d` ; sur Coolify, modifiez la ligne `image:` et redéployez. Elle applique les dernières migrations PHP, que la nouvelle image ne peut pas appliquer : elle refuse de démarrer sans elles.
4. Laissez-la tourner jusqu'à ce que ce compteur cesse de diminuer. La nouvelle image ne peut pas exécuter ce que la 0.x a mis en file d'attente : elle le déplace vers `failed_jobs`.

```bash
docker compose -f docker-compose.production.yml exec mysql \
  sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" "$MYSQL_DATABASE" -e "SELECT COUNT(*) FROM jobs"'
```

5. Modifiez ces variables dans votre `.env`. Sur Coolify, collez à nouveau le modèle, ou modifiez ces lignes dans votre fichier compose :

| Variable                   | 0.x             | Maintenant                                   |
| -------------------------- | --------------- | -------------------------------------------- |
| `LOG_CHANNEL`              | `stack`         | `stderr`, ou supprimez-la                    |
| `LOG_LEVEL`                | `error`         | `info`, si `MAIL_MAILER=log`, sinon les e-mails n'apparaissent pas |
| `CACHE_STORE`              | `redis`         | `database`                                   |
| `SESSION_DRIVER`           | `redis`         | `database`, ou `redis` avec un Redis à vous  |
| `REDIS_HOST`, `REDIS_PORT` | `127.0.0.1`     | Supprimez-les, sauf si vous exécutez un Redis |
| `APP_URL`                  | N'importe quelle valeur fonctionnait | L'adresse à laquelle vous ouvrez l'application. Tout autre hôte reçoit un `400` |
| `APP_KEY`                  | Pouvait être vide | Celle que vous avez enregistrée            |
| `AI_PROVIDER`              | N'importe quel fournisseur `laravel/ai` | `gemini`, `ollama` ou `openai-compatible` ([Fournisseur d'IA](#ai-provider)) |

6. Remettez l'image sur `ghcr.io/whisper-money/whisper-money:latest` (avec Compose, supprimez `WHISPER_IMAGE`), récupérez-la et démarrez-la. Les utilisateurs qui n'ont pas coché « se souvenir de moi » se reconnectent une fois.

Pour rester sur PHP, épinglez la dernière image 0.x : `ghcr.io/whisper-money/whisper-money:v0.2.16-production`.

## Connexions bancaires (Open Banking)

La connexion d'une banque — le flux qui récupère une année de mouvements et les
maintient à jour par lui-même — passe par [EnableBanking](https://enablebanking.com),
un agrégateur d'open banking sous licence. C'est **optionnel** et un service
tiers payant, donc une installation auto-hébergée est livrée avec cette
fonctionnalité désactivée.

Sans elle, l'application fonctionne parfaitement : les comptes sont créés
manuellement ou remplis à partir d'un import CSV, et les courtiers et bourses
(Indexa Capital, Coinbase, Binance, Bitpanda, Wise, Interactive Brokers) se
connectent avec leur propre clé API et ne touchent jamais à EnableBanking. La
connexion bancaire n'est simplement proposée nulle part dans l'interface.

Pour l'activer, vous avez besoin de deux éléments d'EnableBanking : un **ID
d'application** et une **paire de clés RSA** dont la moitié publique est
enregistrée auprès de cette application — chaque appel API est un JWT signé avec
la moitié privée (`RS256`, l'ID d'application comme `kid`). L'URL de
redirection de l'application doit être `<APP_URL>/open-banking/callback`,
là où la banque renvoie l'utilisateur.

| Variable                         | Valeur par défaut | Description                                                                                           |
| -------------------------------- | ----------------- | ----------------------------------------------------------------------------------------------------- |
| `ENABLEBANKING_APP_ID`           | -                 | L'ID d'application                                                                                     |
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -                 | Chemin vers la clé privée RSA, relatif à `/app` dans le conteneur (par ex. `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -                 | `${APP_URL}/open-banking/callback`                                                                    |

Placez la clé dans le volume de stockage, là où l'utilisateur de l'application peut la lire :

```bash
docker compose -f docker-compose.production.yml exec app mkdir -p storage/keys
docker compose -f docker-compose.production.yml cp enablebanking.pem app:/app/storage/keys/
docker compose -f docker-compose.production.yml exec app chown www-data storage/keys/enablebanking.pem
```

Les trois sont requis ensemble. S'il en manque un, l'open banking reste
désactivé et rien d'autre n'est affecté.

## Fournisseur d'IA

Les fonctionnalités d'IA de Whisper Money (catégorisation des transactions,
suggestions de règles d'automatisation et résumés) utilisent par défaut Google
**Gemini**. Le fournisseur est configurable indépendamment du modèle :

- `gemini`, la valeur par défaut ;
- `ollama`, un serveur **[Ollama](https://ollama.com)** auto-hébergé, qui maintient le traitement de l'IA entièrement
  local et privé : les données ne quittent jamais votre infrastructure ;
- `openai-compatible`, pour [tout endpoint parlant l'API OpenAI](#any-openai-compatible-endpoint).

Tout autre nom échoue lorsque la fonctionnalité d'IA s'exécute.

| Variable                     | Valeur par défaut               | Description                                                                 |
| ---------------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`                        | Fournisseur pour toutes les fonctionnalités d'IA. Définissez-le une fois pour tout changer. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour les suggestions de règles.          |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour la catégorisation des transactions. |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour les résumés de rapports statistiques. |
| `AI_MONTHLY_SUMMARY_PROVIDER`| `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour le résumé mensuel.                  |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`           | Modèle utilisé pour les suggestions de règles.                              |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`           | Modèle utilisé pour la catégorisation des transactions.                    |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`           | Modèle utilisé pour les résumés de rapports statistiques.                  |
| `AI_MONTHLY_SUMMARY_MODEL`   | `gemini-flash-latest`           | Modèle utilisé pour le résumé mensuel.                                     |
| `AI_REPORTS_TIMEOUT`         | `30`                            | Secondes avant qu'un rapport soit publié sans son résumé IA.                |
| `GEMINI_API_KEY`             | -                               | Requis lorsque le fournisseur est `gemini`.                                  |
| `OLLAMA_URL`                 | `http://localhost:11434`        | URL du serveur Ollama (utilisée lorsque le fournisseur est `ollama`).       |
| `OLLAMA_API_KEY`             | -                               | Optionnel ; uniquement nécessaire derrière un proxy authentifiant.        |
| `OPENAI_COMPATIBLE_URL`      | -                               | URL de base d'un endpoint compatible OpenAI (requise lorsque le fournisseur est `openai-compatible`). |
| `OPENAI_COMPATIBLE_API_KEY`  | -                               | Optionnel ; envoyé comme jeton bearer lorsqu'il est défini.                 |

### Exemple : IA entièrement locale avec Ollama

```dotenv
AI_PROVIDER=ollama
OLLAMA_URL=http://ollama.example.local:11434
AI_SUGGESTIONS_MODEL=gemma3:12b
AI_CATEGORIZATION_MODEL=gemma3:12b
AI_REPORTS_MODEL=gemma3:12b
AI_MONTHLY_SUMMARY_MODEL=gemma3:12b
```

Assurez-vous que le modèle est d'abord tiré sur le serveur Ollama (`ollama pull gemma3:12b`).
Définissez chaque variable `*_MODEL` sur un modèle que ce serveur possède.

### Tout endpoint compatible OpenAI

De nombreux services et serveurs locaux parlent l'API Chat Completions d'OpenAI
sans être OpenAI : services de routeur/passerelle comme
[OrcaRouter](https://www.orcarouter.ai/), runtimes locaux comme LM Studio ou
vLLM, inférence hébergée comme Together ou Fireworks, une instance LiteLLM, ou
votre propre proxy d'entreprise. Définissez `AI_PROVIDER=openai-compatible` et
dirigez l'application vers l'un d'eux.

- `OPENAI_COMPATIBLE_URL` est **requise** — c'est l'URL de base à laquelle
  l'application ajoute `chat/completions` ; donnez-lui donc la racine versionnée
  (par ex. `.../v1`). Laisser vide provoque un échec à l'exécution de la
  fonctionnalité d'IA.
- `OPENAI_COMPATIBLE_API_KEY` est **optionnelle** — lorsqu'elle est définie,
  elle est envoyée sous forme `Authorization: Bearer <key>`. Laissez-la vide
  pour un serveur local qui ne s'authentifie pas.
- Les variables `*_MODEL` doivent nommer un modèle **que cet endpoint dessert**.
  Il n'y a pas de valeur par défaut, et les valeurs par défaut de Gemini n'ont
  aucun sens pour lui.
- Il existe un **unique** emplacement `openai-compatible`, donc un seul endpoint
  de ce type peut être configuré à la fois. Pour en atteindre deux, placez un
  routeur devant.

Exemple avec OrcaRouter :

```dotenv
AI_PROVIDER=openai-compatible
OPENAI_COMPATIBLE_URL=https://api.orcarouter.ai/v1
OPENAI_COMPATIBLE_API_KEY=sk-orca-...
AI_SUGGESTIONS_MODEL=orcarouter/auto
AI_CATEGORIZATION_MODEL=orcarouter/auto
AI_REPORTS_MODEL=orcarouter/auto
AI_MONTHLY_SUMMARY_MODEL=orcarouter/auto
```

`orcarouter/auto` laisse OrcaRouter choisir le modèle ; nommer un modèle
directement (`provider/model-name`) fonctionne aussi. Tout autre endpoint
compatible OpenAI suit la même forme — seuls l'URL et les noms de modèles
changent.

## Licence

Cette œuvre est sous licence
[Creative Commons Attribution-NonCommercial 4.0 International License][cc-by-nc].

[cc-by-nc]: https://creativecommons.org/licenses/by-nc/4.0/
[cc-by-nc-shield]: https://img.shields.io/badge/License-CC%20BY--NC%204.0-lightgrey.svg
