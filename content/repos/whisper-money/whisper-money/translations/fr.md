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

## Fonctionnalités

- 🔐 **Confidentialité d'abord** — Vos données vous appartiennent et nous ne les vendons jamais. Hébergez-la vous-même et dirigez l'IA vers un [modèle local](#ai-provider) pour tout conserver entièrement sur votre propre infrastructure
- 🏦 **Gestion des comptes bancaires** — Suivez plusieurs comptes au même endroit, manuellement, à partir d'un import ou synchronisés directement depuis votre banque via l'[open banking](#bank-connections-open-banking)
- 📊 **Catégorisation des transactions** — Catégorisation automatique et manuelle
- 🤖 **Règles d'automatisation** — Configurez des règles pour catégoriser automatiquement les transactions
- 📈 **Informations financières** — Comprenez vos habitudes de dépense

## Stack technique

- **Backend :** Laravel 13, PHP 8.5
- **Frontend :** React 19, Inertia.js v3, TypeScript
- **Style :** Tailwind CSS v4
- **Base de données :** MySQL
- **Cache/File d'attente :** Redis
- **Tests :** Pest v4

## Système de design

L'interface suit un petit système de design construit sur shadcn/ui et les tokens Tailwind :

- [`docs/design-system.md`](docs/design-system.md) : les règles (tokens, composants, montants, graphiques, modèles de pages) et le catalogue des lacunes connues.
- [whisper.money/design-system](https://whisper.money/design-system) : aperçus en direct des vrais composants, avec bascules thème clair/sombre, mode confidentialité et thème de graphique.

## Exécution locale

### Démarrage rapide (recommandé)

Le moyen le plus simple de commencer est d'utiliser notre script d'installation automatisé :

```bash
bash <(curl -fsSL https://whisper.money/setup.sh)
```

Après l'installation, visitez simplement **<https://whisper.money.localhost>** dans votre navigateur.

### Configuration manuelle

Si vous préférez configurer manuellement :

1. **Clonez le dépôt :**

```bash
git clone https://github.com/whisper-money/whisper-money.git
cd whisper-money
```

1. **Exécutez le script d'installation :**

```bash
whispermoney install
```

### Commandes disponibles

> **Important :** Vous devez exécuter `whispermoney install` avant d'utiliser toute autre commande. Si vous ignorez l'étape d'installation, les commandes comme `start` ne fonctionneront pas.

Une fois installé, vous pouvez utiliser la commande `whispermoney` pour les tâches courantes :

```bash
# Start all services
whispermoney start

# Stop all services
whispermoney stop

# Upgrade to latest version
whispermoney upgrade

# Interactive menu
whispermoney
```

### Serveur de développement

Pour un développement actif avec rechargement à chaud :

```bash
composer run dev
```

Cela démarrera simultanément :

- Serveur de développement PHP (via le proxy HTTPS [Portless](https://portless.sh))
- Worker de file d'attente
- Visualiseur de journaux (Pail)
- Serveur de développement Vite

L'application sera disponible à l'adresse **<https://dev.whisper.money.localhost>**. Dans les worktrees git, le nom de la branche est automatiquement préfixé (par ex. `https://fix-ui.dev.whisper.money.localhost`).

## Exécution avec Docker (image de production)

Pour tester localement l'image Docker de production :

1. **Copiez le fichier d'environnement de production :**

```bash
cp .env.production.example .env
```

1. **Démarrez les services :**

```bash
docker compose -f docker-compose.production.yml up -d
```

L'application sera disponible à l'adresse `http://localhost:8080`.

Pour utiliser un autre port, définissez `APP_PORT` :

```bash
APP_PORT=3000 docker compose -f docker-compose.production.yml up -d
```

## Déploiement sur Coolify

Whisper Money peut être facilement déployé sur [Coolify](https://coolify.io) à l'aide de notre modèle Docker Compose.

### Déploiement rapide

1. Dans Coolify, créez une nouvelle ressource et sélectionnez **Docker Compose**
2. Choisissez **Empty Compose File** comme source
3. Collez le contenu de notre modèle :
   👉 **[whisper-money.yaml](https://raw.githubusercontent.com/whisper-money/whisper-money/main/templates/coolify/whisper-money.yaml)**
4. Déployez !

Le modèle inclut :

- Le conteneur d'application Whisper Money
- Une base de données MySQL 8.0 avec vérifications de santé
- Des volumes persistants pour les données et le stockage
- Des identifiants de base de données générés automatiquement

### Variables d'environnement requises

| Variable         | Description                                                  |
| ---------------- | ------------------------------------------------------------ |
| `RESEND_API_KEY` | Clé API du service e-mail (pour les réinitialisations de mot de passe, les notifications) |

> **Remarque** : `APP_KEY` et `APP_URL` sont configurés automatiquement. Le conteneur génère un `APP_KEY` au premier démarrage s'il n'est pas fourni.

### Variables d'environnement optionnelles

| Variable                | Valeur par défaut | Description                                                                                                                              |
| ----------------------- | ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `DRIP_EMAILS_ENABLED`   | `true`            | Activer les e-mails automatiques (bienvenue, intégration, retours)                                                                       |
| `REGISTRATION_ENABLED`  | `true`            | Mettez à `false` pour fermer les inscriptions publiques (les routes `/register` renvoient un 403 et tous les CTA d'inscription sont masqués) tout en gardant `/login` ouvert |
| `SUBSCRIPTIONS_ENABLED` | `false`           | Activer les abonnements Stripe                                                                                                           |
| `STRIPE_KEY`            | -                 | Clé publique Stripe                                                                                                                       |
| `STRIPE_SECRET`         | -                 | Clé secrète Stripe                                                                                                                       |
| `STRIPE_WEBHOOK_SECRET` | -                 | Secret de signature de webhook Stripe                                                                                                    |
| `AI_PROVIDER`           | `gemini`          | Fournisseur d'IA pour toutes les fonctionnalités d'IA (`gemini`, `ollama`, `openai`, ...)                                                |
| `ENABLEBANKING_APP_ID`  | -                 | Active les [connexions bancaires](#bank-connections-open-banking) ; vide les laisse désactivées                                         |
| `RUN_SCHEDULER`         | `true`            | Mettez à `false` pour garder le planificateur arrêté dans ce conteneur (les workers de file d'attente continuent de s'exécuter). `true` ou `false` uniquement |
| `PASSPORT_PRIVATE_KEY` / `PASSPORT_PUBLIC_KEY` | - | Clés de signature OAuth. Vide : le conteneur conserve une paire générée dans `storage/keys/oauth-*.key` et la réutilise à chaque déploiement. Pour la renouveler, supprimez `storage/keys/oauth-*.key` et `storage/oauth-*.key`, puis redémarrez |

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
| `ENABLEBANKING_PRIVATE_KEY_PATH` | -                 | Chemin vers la clé privée RSA, relatif à la racine du projet (par ex. `storage/keys/enablebanking.pem`) |
| `ENABLEBANKING_REDIRECT_URL`     | -                 | `${APP_URL}/open-banking/callback`                                                                    |

Les trois sont requis ensemble. S'il en manque un, l'open banking reste
désactivé et rien d'autre n'est affecté.

## Fournisseur d'IA

Les fonctionnalités d'IA de Whisper Money (catégorisation des transactions et
suggestions de règles d'automatisation) s'exécutent sur
[`laravel/ai`](https://github.com/laravel/ai) et utilisent par défaut Google
**Gemini**. Le fournisseur est configurable indépendamment du modèle, vous
pouvez donc diriger l'application vers **n'importe quel fournisseur de texte
pris en charge par `laravel/ai`** — `gemini`, `openai`, `anthropic`, `azure`,
`groq`, `xai`, `deepseek`, `mistral`, un serveur **[Ollama](https://ollama.com)**
auto-hébergé, ou `openai-compatible` pour tout endpoint parlant l'API OpenAI.
Ollama est le cas phare car il maintient le traitement de l'IA entièrement
local et privé — les données ne quittent jamais votre infrastructure — mais
l'interrupteur est générique.

Chaque fournisseur nécessite ses propres identifiants configurés pour
`laravel/ai` (par ex. `GEMINI_API_KEY`, `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`
ou `OLLAMA_URL`). Un fournisseur inconnu ou non textuel échoue rapidement
lorsque la fonctionnalité d'IA s'exécute.

| Variable                     | Valeur par défaut               | Description                                                                 |
| ---------------------------- | ------------------------------- | --------------------------------------------------------------------------- |
| `AI_PROVIDER`                | `gemini`                        | Fournisseur pour toutes les fonctionnalités d'IA. Définissez-le une fois pour tout changer. |
| `AI_SUGGESTIONS_PROVIDER`    | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour les suggestions de règles.          |
| `AI_CATEGORIZATION_PROVIDER` | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour la catégorisation des transactions. |
| `AI_REPORTS_PROVIDER`        | `AI_PROVIDER`                   | Remplace le fournisseur uniquement pour les résumés de rapports statistiques. |
| `AI_SUGGESTIONS_MODEL`       | `gemini-flash-latest`           | Modèle utilisé pour les suggestions de règles.                              |
| `AI_CATEGORIZATION_MODEL`    | `gemini-flash-latest`           | Modèle utilisé pour la catégorisation des transactions.                    |
| `AI_REPORTS_MODEL`           | `gemini-flash-latest`           | Modèle utilisé pour les résumés de rapports statistiques.                  |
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
```

Assurez-vous que le modèle est d'abord tiré sur le serveur Ollama
(`ollama pull gemma3:12b`). Tout autre fournisseur suit le même schéma :
définissez `AI_PROVIDER`, les identifiants de ce fournisseur et les variables
`*_MODEL` vers l'un de ses modèles. Gemini reste la valeur par défaut, les
déploiements existants ne sont donc pas affectés.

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
