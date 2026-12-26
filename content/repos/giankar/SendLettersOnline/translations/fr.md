# Send Letters Online : API et MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**Site officiel : [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

Documentation développeur et exemples pour envoyer des courriers physiques via [Send Letters Online](https://sendlettersonline.co.uk).

Ce dépôt documente le service hébergé. Il ne contient ni l'application privée, ni un serveur auto-hébergeable, ni un SDK officiel.

## Choisir votre intégration

| Intégration | Point de terminaison | Cas d'usage |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | Intégration HTTP directe |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | Assistants IA compatibles |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | Plateformes d'agents compatibles |

Les trois utilisent le même compte client activé, le même Account Credit et le même historique de commandes. L'ajout de crédit n'active pas à lui seul l'accès à l'API.

## Démarrer en toute sécurité

1. Créez un compte sur [Send Letters Online](https://sendlettersonline.co.uk).
2. Ouvrez [Accès API](https://sendlettersonline.co.uk/app/api-access) et demandez l'activation de l'accès. Récupérez votre clé API de manière privée.
3. Fournissez la clé via le gestionnaire sécurisé de variables d'environnement ou de secrets de votre shell sous le nom `SLO_API_KEY`. Ne la placez jamais dans un dépôt, une capture d'écran, un chat ou une issue.
4. Testez la requête de consultation du solde en lecture seule :

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

La réponse contient `balanceCents` (pence en nombre entier) et `currency: "GBP"`.

Autrement, avec Node.js 20 ou version ultérieure :

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

Les exemples exécutables ne font que lire des données. Ils ne passent jamais de commande.

## Documentation

- [Requêtes REST, téléversements et erreurs](docs/rest-api.md)
- [Configuration MCP pour Claude et Cursor](docs/mcp.md)
- [Entrées partagées des outils d'agent et confirmation](docs/agent-tools.md)
- [Messagerie A2A](docs/a2a.md)
- [Sécurité et intégration sûre](SECURITY.md)

## Mesures importantes de protection des dépenses

- REST `POST /orders` crée et paie immédiatement une commande. Il n'existe pas de phase préalable de confirmation de devis.
- MCP et A2A proposent `preview_letter_price`. Appeler `create_letter_order` sans `confirmed: true` renvoie un devis sans rien créer.
- Une commande confirmée par un agent exige également que `expectedTotalPence` corresponde au devis en cours. Votre client doit obtenir une approbation humaine pour ce courrier, cette adresse et ce montant précis.
- Les opérations de l'API sont réelles (en production). Ne présumez pas l'existence d'un bac à sable ou d'identifiants de test.
- Ne relancez pas automatiquement une requête de création de commande incertaine. Vérifiez d'abord l'historique des commandes afin d'éviter les courriers et frais en double.

Les services au Royaume-Uni incluent Second Class, First Class, Signed For, Tracked et Special Delivery. La disponibilité dépend de la destination et des règles de service en vigueur. Les délais postaux indicatifs ne constituent pas des garanties inconditionnelles de livraison.

## Liens utiles

- [Site développeur](https://sendlettersonline.co.uk/developers)
- [Site MCP](https://sendlettersonline.co.uk/mcp)
- [Tarifs](https://sendlettersonline.co.uk/pricing)
- [Conditions d'utilisation](https://sendlettersonline.co.uk/terms)
- [Support](mailto:hello@sendlettersonline.co.uk)

Documentation vérifiée par rapport à l'implémentation le 24 novembre 2026.
Pour les tarifs, demandez un devis actualisé à l'agent plutôt que de coder des montants en dur.
