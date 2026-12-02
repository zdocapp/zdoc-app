<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/wlt) | 
[English](https://zdoc.app/en/gaoyifan/wlt) | 
[Español](https://zdoc.app/es/gaoyifan/wlt) | 
[français](https://zdoc.app/fr/gaoyifan/wlt) | 
[日本語](https://zdoc.app/ja/gaoyifan/wlt) | 
[한국어](https://zdoc.app/ko/gaoyifan/wlt) | 
[Português](https://zdoc.app/pt/gaoyifan/wlt) | 
[Русский](https://zdoc.app/ru/gaoyifan/wlt) | 
[中文](https://zdoc.app/zh/gaoyifan/wlt)

# wlt (Gestionnaire de sortie réseau)

wlt est un gestionnaire léger de sorties réseau basé sur Rust et Nftables, reproduit d'après [wlt.ustc.edu.cn](http://wlt.ustc.edu.cn).

Il permet aux utilisateurs de sélectionner une sortie réseau spécifique (telle que China Telecom, China Unicom, CN2, etc.) pour leurs appareils (selon l'adresse IP) via une interface Web ou un terminal SSH, avec prise en charge d'une durée d'accès (expiration automatique).

## Fonctionnalités

*   **Séparation du plan de contrôle et du plan de données DNS** : `wlt` porte le plan de contrôle Web/SSH/persist ; le processus optionnel `wlt-dns` est indépendant et partage la version ainsi que la sémantique des marques de sortie.
*   **Intégration poussée avec Nftables** : Manipule directement les Nftables Maps via l'API JSON de nftables comme source de vérité unique, sans dépendre d'aucune base de données externe, garantissant une cohérence d'état absolue.
*   **Gestion via interface Web** : Interface Web épurée affichant l'IP actuelle, le nom d'hôte et l'état de la sortie connectée ; prend en charge la gestion en colonnes séparées pour la double pile (IPv4/IPv6).
*   **Gestion via terminal SSH** : `ssh -p 2222 <host>` ouvre sans authentification un menu interactif, idéal pour les environnements sans navigateur.
*   **Commutation multi-sorties** : Prend en charge la configuration de plusieurs sorties réseau, en acheminant le trafic via `fwmark` combiné au routage par politique.
*   **Expiration automatique** : Exploite la fonctionnalité native de timeout de Nftables pour définir des durées d'accès (1 heure, 4 heures, permanent, etc.), avec retour automatique à la sortie par défaut à l'expiration.

![Screenshot](assets/screenshot.png)

## 📖 Principe de fonctionnement : Routeur Linux et ce projet

Ce projet s'exécute généralement sur un serveur Linux faisant office de routeur. Son principe de fonctionnement est le suivant :

1.  **fwmark (Firewall Mark)** : Le noyau Linux permet d'attacher un marqueur entier (Mark) aux paquets réseau.
2.  **Nftables Map** : Ce programme maintient une Nftables Map (`src_ip : mark`). Lorsqu'un paquet traverse le routeur, Nftables recherche automatiquement dans cette Map selon l'IP source et, si une entrée existe, applique le Mark correspondant au paquet.
3.  **Routage par politique (Policy Routing)** : Le système d'exploitation sélectionne différentes tables de routage selon le Mark du paquet.
    *   Par exemple : les paquets marqués `0x1` passent par la passerelle China Telecom, ceux marqués `0x2` par la passerelle China Mobile.
4.  **Expiration automatique** : Nftables Map permet de définir un délai d'expiration sur les éléments. À l'échéance, le noyau supprime automatiquement l'entrée ; le trafic de cette IP ne reçoit plus de Mark spécifique et revient à la route par défaut.

**Le rôle de ce projet se limite strictement à l'étape 2** : fournir une interface Web/SSH permettant aux utilisateurs de modifier les entrées dans la Nftables Map. Vous devez configurer vous-même le routage par politique de l'étape 3.

## Guide de déploiement (Docker)

Il est recommandé de déployer ce projet avec Docker Compose.

### 1. Préparer les règles Nftables

Vous devez précharger des règles Nftables de base sur l'hôte afin de garantir l'existence de la Map destinée à stocker les correspondances.

Voir `nft/demo.nft` :
```nft
table inet wlt {
    map src2mark {
        type ipv4_addr : mark
        flags interval, timeout
    }
    
    chain prerouting {
        type filter hook prerouting priority mangle - 1; policy accept;
        # 核心逻辑：查询 Map 并设置 fwmark
        meta mark set ip saddr map @src2mark
    }
}
```

Charger les règles :
```bash
nft -f nft/demo.nft
```

### 2. Fichier de configuration

Copiez la configuration d'exemple et modifiez-la :

```bash
cp config.example.toml config.toml
```

Les services sont activés par section de configuration : `[web]` active le portail Web, `[ssh]` active la TUI SSH et `[persist]` active la persistance, le tout porté par le même processus :

```toml
time_limits = [1, 4, 8, 24, 0] # 0 代表永久

[web]
listen = "[::]:80"
# 可选 HTTPS（与 HTTP 提供相同路由）：
# [web.https]
# listen = "[::]:443"
# cert = "/etc/ssl/private/example/fullchain.pem"
# key = "/etc/ssl/private/example/privkey.pem"

[ssh]
listen = "[::]:2222"
host_key = "/data/ssh_host_key"   # 缺失时自动生成

[persist]
path = "/etc/nftables/wlt_src2mark.conf"
interval = 300

[[outlet_groups]]
title = "选择出口"
mask = 0xFF
[outlet_groups.outlets]
电信出口 = 0x1
移动出口 = 0x2

[[outlet_groups]]
title = "路由策略"
mask = 0xF00
[outlet_groups.outlets]
默认 = 0x0
覆盖CN路由 = 0x100
```

#### Répertoire de configuration complémentaire

Vous pouvez placer autant de fichiers complémentaires `*.toml` que souhaité dans `config.d/`. Le programme lit d'abord `config.toml`, puis fusionne en profondeur les fichiers suivants dans l'ordre lexicographique des noms de fichiers, par exemple :

```toml
# config.d/10-extra-outlets.toml
[[outlet_groups]]
title = "国内出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd00
"测试出口2" = 0xfe00

[[outlet_groups]]
title = "海外出口"
[outlet_groups.outlets]
"测试出口1" = 0xfd
"测试出口2" = 0xfe
```

Les `outlet_groups` sont fusionnés par `title`, et les `outlets` d'un groupe par nom de sortie ; les valeurs homonymes sont écrasées par le fichier arrivant plus tard dans l'ordre alphabétique. Les autres dictionnaires sont fusionnés récursivement, et les listes simples (comme `time_limits`) sont remplacées dans leur ensemble. Les fichiers non `*.toml` et les sous-répertoires sont ignorés.

#### Désactiver le transfert IPv6

Si `0xff00` et `0xff` sont réservés comme « Désactiver IPv6 » dans la configuration des sorties IPv6, l'hôte doit diriger le `fwmark 0xff` final vers une table de routage de rejet. Par exemple, ajoutez dans le script de routage par politique IPv6 :

```iproute2
rule add pref 10 lookup 5255 fwmark 0xff/0xff
route replace unreachable default table 5255
```

La logique actuelle de marquage IPv6 de nftables utilise l'octet de poids fort du mark (`>> 8`) pour les destinations domestiques et l'octet de poids faible (`& 0xff`) pour les destinations étrangères. Les utilisateurs peuvent ainsi désactiver uniquement l'IPv6 domestique, uniquement l'IPv6 étranger, ou choisir « Désactiver IPv6 » dans les deux groupes.

#### Persistance des réglages de sortie

Lorsque `[persist]` est activé, le programme enregistre `src2mark` dans `path` (par défaut `/etc/nftables/wlt_src2mark.conf`) toutes les `interval` secondes (par défaut 5 minutes), avec écriture atomique uniquement en cas de modification. Compose monte déjà `/etc/nftables/` de l'hôte dans le conteneur.

Dans le fichier `/etc/nftables.conf` de l'hôte, l'instantané doit être inclus après la création de la table `inet wlt` et de la map `src2mark` :

```nft
include "/etc/nftables/wlt_src2mark.conf"
```

Les éléments limités dans le temps conservent leur `timeout` d'origine et le `expires` restant actuel. Après un redémarrage de nftables ou de l'hôte, le décompte reprend à partir du dernier temps restant sauvegardé ; le décompte est suspendu tant que l'hôte est arrêté. Un arrêt brutal fait perdre au plus les modifications des 5 dernières minutes.

#### Détails de configuration

| Option | Par défaut | Description |
| :--- | :--- | :--- |
| `web.listen` | `0.0.0.0:80` | Adresse d'écoute du service Web (`[::]:80` pour double pile) |
| `web.https.listen` | - | Adresse d'écoute HTTPS (nécessite `cert` et `key`) |
| `ssh.listen` | `[::]:2222` | Adresse d'écoute de la TUI SSH |
| `ssh.host_key` | `ssh_host_key` | Chemin de la clé hôte SSH ; générée automatiquement si absente (Ed25519) |
| `persist.path` | `/etc/nftables/wlt_src2mark.conf` | Chemin du fichier d'instantané |
| `persist.interval` | `300` | Intervalle d'instantané (secondes) |
| `nftables.family` | `inet` | Famille de protocoles Nftables (`inet`/`ip`/`ip6`) |
| `nftables.table` | `wlt` | Nom de la table Nftables |
| `nftables.map` | `src2mark` | Nom de la Map stockant les correspondances IPv4 |
| `nftables.map_v6` | `None` | Nom de la Map stockant les correspondances IPv6 ; une fois configurée, permet de choisir une sortie IPv6 ou « Désactiver IPv6 » |
| `portal.v4_host` / `portal.v6_host` | `None` | Noms d'hôtes split-horizon pour le SPA double pile |
| `portal.hosts."<host>".v4_host` / `v6_host` | `None` | Remplace les hôtes API split-horizon selon le nom d'hôte d'accès au SPA ; revient à `portal.v4_host` / `portal.v6_host` si non trouvé |
| `portal.cors_domain` / `portal.cors_domains` | `None` / `[]` | Domaines autorisés pour l'accès CORS à l'API (sous-domaines inclus) ; CORS désactivé par défaut |
| `outlet_groups` | **(Obligatoire)** | Liste des groupes de sortie contenant `title`, `mask` et `outlets` |
| `outlet_groups[].cn_last` | `false` | À `true`, place les sorties dont le nom commence par `CN ` à la fin de la liste du groupe (affecte uniquement l'ordre d'affichage, pas le mark) |
| `time_limits` | **(Obligatoire)** | Liste des durées sélectionnables (heures), `0` signifie permanent |

### 3. Démarrer le service

```bash
docker compose up -d
```

⚠️ **Attention** :
*   `network_mode: host` est obligatoire, sinon le programme ne peut ni obtenir la véritable IP de l'utilisateur ni manipuler Nftables sur l'hôte.
*   Le conteneur nécessite la capacité `NET_ADMIN`.

## Développement local

```bash
cargo test          # 单元测试
cargo run -- --config config.toml
```

### wlt-dns

`wlt-dns` est un plan de données DNS split-forwarding destiné aux routeurs Linux. Il se lie directement à chaque adresse LAN/WG/Nylon de la configuration (sans utiliser de DNAT), lit en temps réel la map nftables WLT selon l'adresse client et positionne le `SO_MARK` correspondant avant de se connecter au DNS public. Les domaines locaux sont acheminés en priorité vers dnsmasq ou d'autres backends à IP littérale ; en cas d'échec de la résolution locale, la résolution publique prend le relais. Les requêtes publiques A et AAAA interrogent simultanément les serveurs amont IPv4 et IPv6 ; A privilégie le résultat du transport IPv4, AAAA celui du transport IPv6, et si le transport préféré échoue, la requête parallèle de l'autre famille d'adresses est utilisée. Les autres types de requêtes suivent la famille d'adresses de la connexion client. À cache froid, lorsqu'une requête HTTPS/SVCB ou AAAA ne touche pas un groupe de sortie non par défaut, une requête A complémentaire du même nom est effectuée pour sélectionner la sortie, évitant que des CNAME étrangers ne polluent le cache d'adresses en aval. Les requêtes A n'interrogent pas AAAA en retour ; la requête complémentaire sert uniquement à sélectionner la sortie et n'est jamais mélangée dans la réponse initiale.
Les groupes de sortie non par défaut atteints par A/AAAA sont mis en cache par domaine, famille d'adresses client et sélection WLT ; tant que le cache est valide, tous les types de requêtes suivent ce groupe. La durée de cache est d'au moins `cache.learned_view_min_ttl_seconds` (600 secondes par défaut), les TTL DNS plus longs restant conservés. Le groupe par défaut n'est pas écrit dans ce cache et les requêtes non trouvées continuent d'être résolues via le groupe par défaut. Comme pour WLT, le routage DNS séparé est décrit par `outlet_groups` ; chaque groupe hérite de `title`, `mask`, `outlets` et `outlets_v6`, et choisit un `dns_server` nommé. `[policy].family` utilise les mêmes valeurs `inet`, `ip`, `ip6` que `[nftables].family` de WLT ; les tables à famille unique ne configurent que la client map de la famille correspondante, avec `inet` par défaut. Les marques de routage sont normalisées selon le bit de poids faible du masque du groupe. `wlt-dns --config-dir` peut lire directement le répertoire de configuration complémentaire de WLT, mais n'en importe que `outlet_groups`, évitant aux sorties dynamiques comme Nylon de maintenir une seconde liste de noms et de marques.

Dans un groupe, `overrides` permet de changer de serveur DNS selon une expression régulière sur le nom de sortie sélectionné ; les règles sont évaluées dans l'ordre de configuration et la première correspondance s'applique. Par exemple, pour que les sorties du groupe « 海外出口 » commençant par `CN ` utilisent Aliyun :

```toml
[[outlet_groups.overrides]]
outlet_regex = "^CN "
dns_server = "aliyun"
```

Un override remplace uniquement le serveur DNS utilisé par ce groupe de sortie et ne modifie ni le masque du groupe, ni la classification des adresses, ni la sémantique du groupe par défaut. `server.max_response_ttl` limite uniquement le TTL renvoyé au client ; le cache interne continue d'expirer selon le TTL d'origine de l'amont, évitant que les clients ne conservent longtemps les résultats de l'ancienne sortie après un changement.

Voir un exemple de configuration dans [`wlt-dns.example.toml`](wlt-dns.example.toml) :

```bash
cargo run --bin wlt-dns -- --config wlt-dns.example.toml --config-dir config.d
```

`nixosModules.default` du Flake fournit les services indépendants `services.wlt` et `services.wltDns`. Lorsque les deux processus doivent partager le même paquet et le même répertoire de configuration complémentaire, configurez-les explicitement à partir de la même source :

```nix
{config, inputs, ...}: {
  imports = [inputs.wlt.nixosModules.default];

  services.wlt.configDirectory = "/var/lib/wlt/config.d";
  services.wltDns = {
    enable = true;
    package = config.services.wlt.package;
    configFile = ./wlt-dns.toml;
    configDirectory = config.services.wlt.configDirectory;
    # 仅在 nftables/RPDB 规则需要匹配固定 UID 时设置。
    uid = 398;
  };
}
```

La production nécessite `CAP_NET_BIND_SERVICE` (écoute sur le port 53) et `CAP_NET_ADMIN` (lecture netfilter netlink et définition de `SO_MARK`). La portée d'exposition des adresses d'écoute, des points d'entrée clients et du backend 1053 doit être gérée par le pare-feu de bordure ; `wlt-dns` ne réimplémente pas d'ACL.

## Persistance et remarques

1.  **Perte au redémarrage** : Les données de la Map Nftables (c'est-à-dire l'état de choix de sortie des utilisateurs) sont stockées en mémoire noyau. **Après un redémarrage du serveur, ces états sont réinitialisés et tous les utilisateurs reviennent à la sortie par défaut**.
    *   Activez `[persist]` et incluez le fichier d'instantané dans la configuration de démarrage de nftables pour restaurer l'état après redémarrage (voir ci-dessus).
2.  **Configuration du routage** : Assurez-vous que votre système Linux dispose bien des `ip rule` et `ip route` correspondants.
    *   Exemple : `ip rule add fwmark 0x1 table 100` (la table 100 contient la route par défaut passant par China Telecom)

## Licence

MIT
