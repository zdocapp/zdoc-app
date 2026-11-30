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


## Überblick
1.  Einheitliche Verwaltung von http-, https-, socks4-, socks4a-, socks5- und shadowsocks-Proxys
2.  Automatische Überprüfung, ob ein Proxy verfügbar ist
3.  Einheitliche Bereitstellung eines HTTP/HTTPS-Proxy-Dienstes nach außen
4.  Unterstützung von HTTP-Basic-Authentifizierung für den externen Proxy-Dienst
5.  Unterstützung für das Hinzufügen von Proxy-Adressen und das Abrufen verfügbarer Proxys über API-Schnittstellen

## Installation
Aus dem Quellcode installieren:
```
go install github.com/hidu/proxy-manager@master
```

Oder laden Sie die vorkompilierten Binärdateien auf der [Releases-Seite](https://github.com/hidu/proxy-manager/releases) herunter.

## Konfiguration
### Konfigurationsdateien
 Siehe die Konfiguration im Verzeichnis [conf](./conf) des Projekts.

## Ausführen
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Verwendung
 1. Fügen Sie feste Proxy-Konfigurationen zur Datei `conf/proxies.yml` hinzu (wird bei jedem Neustart geladen)
 2. Konfigurieren Sie Benutzer in `conf/users.yml` (wird für die Anmeldung an der Verwaltungsseite und die Proxy-Nutzung verwendet) 
 3. Starten Sie den Dienst; die Standard-Listen-Adresse lautet: `127.0.0.1:8128`
 4. Rufen Sie `http://127.0.0.1:8128` im Browser auf, um die Verwaltungsseite zu öffnen 

`http://127.0.0.1:8128` stellt sowohl die Verwaltungsseite als auch die HTTP-/HTTPS-Proxy-Funktion bereit.

### Als HTTP-/HTTPS-Proxy
Zum Beispiel:
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
oder
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: Als normaler Dienst Anfragen weiterleiten

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: Einen verfügbaren Proxy-Server zurückgeben
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: Proxy hinzufügen
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: Dienststatus-Endpunkt
```bash
curl http://127.0.0.1:8128/status
```
