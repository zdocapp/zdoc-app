<!--lint disable no-literal-urls-->
<div align="center">
    <img src="./logo.svg" width="200px"/>
</div>
<br/>
<div align="center">
    <strong>Serveur TURN implémenté en ❤️ Rust</strong>
    <p>Le serveur TURN est un serveur et une passerelle de traversée NAT pour le trafic média VoIP.</p>
</div>
<div align="center">
    <img src="https://img.shields.io/github/actions/workflow/status/mycrl/turn-rs/tests.yml?branch=main&style=flat-square"/>
    <img src="https://img.shields.io/crates/v/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/docsrs/turn-server?style=flat-square"/>
    <img src="https://img.shields.io/github/license/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/issues/mycrl/turn-rs?style=flat-square"/>
    <img src="https://img.shields.io/github/stars/mycrl/turn-rs?style=flat-square"/>
</div>
<div align="center">
    <a href="https://zdoc.app/de/mycrl/turn-rs">Deutsch</a> | 
    <a href="https://zdoc.app/es/mycrl/turn-rs">Español</a> | 
    <a href="https://zdoc.app/fr/mycrl/turn-rs">français</a> | 
    <a href="https://zdoc.app/ja/mycrl/turn-rs">日本語</a> | 
    <a href="https://zdoc.app/ko/mycrl/turn-rs">한국어</a> | 
    <a href="https://zdoc.app/pt/mycrl/turn-rs">Português</a> | 
    <a href="https://zdoc.app/ru/mycrl/turn-rs">Русский</a> | 
    <a href="https://zdoc.app/zh/mycrl/turn-rs">中文</a>
</div>

---

Une implémentation purement en Rust d'un serveur de transfert s'appuie sur la sûreté mémoire et de concurrence de Rust pour traiter 40 millions de messages de transfert de données de canal et 600 000 requêtes d'allocation par seconde sur un seul thread (hors surcharge de la pile réseau). La latence de transfert reste inférieure à 35 microsecondes (équivalente à un délai complet d'envoi/réception sur réseau local entre les points A et B). Ce projet privilégie les fonctionnalités essentielles, ne demandant qu'une configuration minimale et offrant une utilisation quasi prête à l'emploi.

Il s'agit d'une implémentation très légère : turn-rs fera transiter vos données rapidement si vous ne démarrez que les fonctionnalités de base, et bien qu'il utilise de la mémoire préallouée à de nombreux endroits pour absorber les pics de performance, il reste globalement très performant (il offre des vitesses de transfert très élevées sur mon Raspberry Pi 4 et conserve de bonnes performances face à un grand nombre de clients).

Si vous avez simplement besoin d'un serveur TURN pur pour des usages WebRTC et exigez d'excellentes performances de transfert, ce projet saura vous satisfaire.

## Différences avec coturn ?

Tout d'abord, je garde un grand respect et une profonde considération pour coturn, qui est une implémentation beaucoup plus mature offrant une prise en charge très complète d'un large éventail de fonctionnalités.

Toutefois, turn-rs n'est pas une simple réimplémentation à l'identique, et ce projet n'est pas un « RIIR » aveugle. Le principal cas d'usage actuel d'un serveur TURN étant WebRTC, de nombreuses fonctionnalités ne sont pas nécessaires dans ce contexte ; le garder simple et rapide est donc le meilleur choix.

## Table des matières

Pour des informations détaillées, veuillez lire directement la documentation : [AGENTS.md](./AGENTS.md)

-   [fonctionnalités](#features)
-   [utilisation](#usage)
    -   [docker](#docker)
    -   [service linux](#linux-service)
-   [compilation](#building)
-   [documentation](./docs)
    -   [installation](./docs/install.md)
    -   [compilation](./docs/build.md)
    -   [démarrer le serveur](./docs/start-the-server.md)
    -   [configuration](./docs/configure.md)
    -   [api](./sdk/protos/server.proto)

## Fonctionnalités

-   Seuls les mécanismes d'identifiants à long terme sont utilisés.
-   Des listes d'authentification statiques peuvent être utilisées dans les fichiers de configuration.
-   Seuls des ports virtuels sont toujours alloués et aucun port système réel n'est occupé.
-   La couche transport prend en charge les protocoles TCP et UDP, ainsi que la liaison de plusieurs cartes ou interfaces réseau.
-   L'API gRPC permet au serveur TURN de notifier proactivement le service externe des événements, et le service externe peut également contrôler proactivement le serveur TURN et gérer la session.

#### RFC

-   [RFC 3489](https://datatracker.ietf.org/doc/html/rfc3489) - STUN « classique », requêtes Binding uniquement
-   [RFC 8489](https://datatracker.ietf.org/doc/html/rfc8489) - STUN actuel, incluant MESSAGE-INTEGRITY-SHA256 et la négociation d'algorithme de mot de passe
-   [RFC 5389](https://datatracker.ietf.org/doc/html/rfc5389) - spécifications de base du « nouveau » STUN, rendue obsolète par RFC 8489
-   [RFC 5769](https://datatracker.ietf.org/doc/html/rfc5769) - vecteurs de test pour les tests du protocole STUN
-   [RFC 8656](https://datatracker.ietf.org/doc/html/rfc8656) - TURN actuel : permissions par IP de pair, durées de vie des canaux et des permissions, gestion des nonces et des erreurs
-   [RFC 5766](https://datatracker.ietf.org/doc/html/rfc5766) - spécifications de base de TURN, rendue obsolète par RFC 8656
-   [RFC 6156](https://datatracker.ietf.org/doc/html/rfc6156) - extension IPv6 pour TURN
-   [TURN REST API](http://tools.ietf.org/html/draft-uberti-behave-turn-rest-00)

Les allocations de relais TCP ([RFC 6062](https://datatracker.ietf.org/doc/html/rfc6062)) ne sont pas prises en charge : les relais sont virtuels et connectent entre eux les clients TURN de ce serveur. Les clients TURN peuvent toutefois joindre le serveur via TCP ou TLS.

## Utilisation

Tout d'abord, récupérez les binaires compilés depuis [github release](https://github.com/mycrl/turn-rs/releases).

Démarrer avec un fichier de configuration :

```bash
turn-server --config=/etc/turn-server/config.toml
```

Veuillez consulter le fichier de configuration d'exemple pour plus de détails : [turn-server.toml](./turn-server.toml)

#### Docker

```bash
docker pull ghcr.io/mycrl/turn-server
```

Le fichier de configuration personnalisé remplace le chemin `/etc/turn-server/config.toml` à l'intérieur de l'image via `-v`.

#### Service Linux

```
./install-service.sh
```

Cela compilera le projet, puis installera et démarrera le service.

## Compilation

#### Prérequis

Vous devez installer la chaîne d'outils Rust ; si elle est déjà installée, vous pouvez ignorer cette étape : [Installer Rust](https://www.rust-lang.org/tools/install), puis récupérer le code source :

```bash
git clone https://github.com/mycrl/turn-rs
```

#### Compiler le workspace

Compilez l'ensemble du workspace en mode release :

```bash
cd turn-rs
cargo build --release
```

#### Fonctionnalités (Features)

Si vous n'avez pas besoin d'une fonctionnalité particulière, vous pouvez réduire la taille du paquet en n'activant que celles dont vous avez besoin.

-   `udp` - Active la prise en charge de la couche transport UDP.
-   `tcp` - Active la prise en charge de la couche transport TCP.
-   `ssl` - Active la prise en charge du chiffrement TLS.
-   `api` - Active la fonctionnalité de serveur API gRPC.
-   `prometheus` - Active la prise en charge de Prometheus.

> [!NOTE]
> Pour le plan de données, l'activation de `server.interfaces.ssl` sur une interface TCP la convertit en TLS ; le transport UDP ne prend pas en charge ssl.

Toutes les fonctionnalités sont activées par défaut.

```bash
cargo build --release
```

Une fois la compilation terminée, vous trouverez le fichier binaire dans le répertoire `"target/release"`.

## Licence

[MIT](./LICENSE)
Copyright (c) 2022 Mycrl.
