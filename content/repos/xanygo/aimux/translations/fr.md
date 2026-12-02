# aimux API Gateway

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://github.com/xanygo/aimux) |
[Deutsch](https://zdoc.app/de/xanygo/aimux) |
[English](https://zdoc.app/en/xanygo/aimux) |
[Español](https://zdoc.app/es/xanygo/aimux) |
[français](https://zdoc.app/fr/xanygo/aimux) |
[日本語](https://zdoc.app/ja/xanygo/aimux) |
[한국어](https://zdoc.app/ko/xanygo/aimux) |
[Português](https://zdoc.app/pt/xanygo/aimux) |
[Русский](https://zdoc.app/ru/xanygo/aimux) 

Gère les APIs des dépendances externes et leurs APIKey.
Les données sont stockées chiffrées, évitant de conserver des APIKey en clair dans des fichiers de configuration ou variables d'environnement.
Après l'utilisation d'`aimux`, l'APIKey stocké dans `openclaw.json` ou les variables d'environnement est celui attribué par `aimux` ; en cas de fuite, aucun impact.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Fonctionnalités
 
- **Simple** : page de gestion via formulaire web
- **Multiplateforme** : écrit en Go, supporte Windows, Linux, macOS, etc.
- **Sécurisé** : données chiffrées
- **Stockage** : système de fichiers local ou Redis
- **Pratique** : une API avec répartition pondérée entre plusieurs services en aval et modèles
- **Observabilité** : RPC Dump enregistre les données de requête et réponse (anonymisées) dans le répertoire de logs


## 2. Installation

### 2.1 Avec docker-compose
Téléchargez [docker-compose.yml](./docker-compose.yml), modifiez compte et mot de passe, créez les répertoires `data` et `log`, puis utilisez
```
docker compose up
```
pour démarrer. Accédez à l'interface d'administration sur `http://127.0.0.1:8201/admin/`. Le préfixe de l'API est `http://127.0.0.1:8200/`.

### 2.2 Avec go install
```
go install github.com/xanygo/aimux@master
```
Placez [app.yml](./conf/app.yml) dans le répertoire `/home/work/aimux/conf` et modifiez compte et mot de passe.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Télécharger le binaire
Téléchargez le binaire compilé depuis la [page des releases](https://github.com/xanygo/aimux/releases). Configurez et lancez comme ci-dessus.
