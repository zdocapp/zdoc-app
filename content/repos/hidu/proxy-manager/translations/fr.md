# proxy-manager

[中文](https://github.com/hidu/proxy-manager)   |
[Deutsch](https://zdoc.app/de/hidu/proxy-manager) |
[English](https://zdoc.app/en/hidu/proxy-manager) |
[Español](https://zdoc.app/es/hidu/proxy-manager) |
[français](https://zdoc.app/fr/hidu/proxy-manager) |
[日本語](https://zdoc.app/ja/hidu/proxy-manager) |
[한국어](https://zdoc.app/ko/hidu/proxy-manager) |
[Português](https://zdoc.app/pt/hidu/proxy-manager) |
[Русский](https://zdoc.app/ru/hidu/proxy-manager) 


## Aperçu
1.  Gestion unifiée des proxys http, https, socks4, socks4a, socks5 et shadowsocks
2.  Vérification automatique de la disponibilité des proxys
3.  Fourniture unifiée d'un service proxy HTTP/HTTPS
4.  Prise en charge de l'authentification HTTP Basic pour le service proxy
5.  Prise en charge via API de l'ajout d'adresses proxy et de la récupération des proxys disponibles

## Installation
Installer depuis les sources :
```
go install github.com/hidu/proxy-manager@master
```

Ou téléchargez les binaires compilés sur la [page releases](https://github.com/hidu/proxy-manager/releases).

## Configuration
### Fichiers de configuration
 Consultez la configuration dans le répertoire [conf](./conf) du projet.

## Exécution
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Utilisation
 1. Ajoutez les configurations proxy fixes dans le fichier `conf/proxies.yml` (chargé à chaque redémarrage)
 2. Configurez les utilisateurs dans `conf/users.yml` (utilisé pour la connexion à la page d'administration et l'utilisation du proxy) 
 3. Démarrez le service ; l'adresse d'écoute par défaut est : `127.0.0.1:8128`
 4. Ouvrez `http://127.0.0.1:8128` dans votre navigateur pour accéder à la page d'administration 

`http://127.0.0.1:8128` fournit à la fois la page d'administration et la fonction de proxy HTTP / HTTPS.

### En tant que proxy HTTP / HTTPS
Par exemple :
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
ou
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query : Transférer les requêtes comme un service normal

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch : Renvoyer un serveur proxy disponible
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add : Ajouter un proxy
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status : Interface d'état du service
```bash
curl http://127.0.0.1:8128/status
```
