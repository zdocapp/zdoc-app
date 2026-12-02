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

Verwaltet die APIs externer Abhängigkeiten und deren APIKeys.
Daten werden verschlüsselt gespeichert; Klartext-APIKeys werden nicht in Konfigurationsdateien oder Umgebungsvariablen abgelegt.
Nach der Nutzung von `aimux` wird in `openclaw.json` oder Umgebungsvariablen der von `aimux` zugewiesene APIKey gespeichert; selbst bei einem Leak entsteht kein Schaden.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Funktionen
 
- **Einfach**: Web-Formular zur Verwaltung
- **Plattformunabhängig**: in Go entwickelt, unterstützt Windows, Linux, macOS usw.
- **Sicher**: verschlüsselte Speicherung
- **Speicher**: lokales Dateisystem oder Redis
- **Praktisch**: eine API mit gewichteter Round-Robin-Verteilung auf mehrere Downstreams und Modelle
- **Beobachtbar**: RPC Dump speichert Anfrage- und Antwortdaten (bereinigt) im Log-Verzeichnis


## 2. Installation

### 2.1 docker-compose
Laden Sie [docker-compose.yml](./docker-compose.yml), ändern Sie Konto und Passwort, legen Sie `data`- und `log`-Verzeichnis an und verwenden Sie
```
docker compose up
```
zum Starten. Das Verwaltungsportal erreichen Sie unter `http://127.0.0.1:8201/admin/`. Der API-Präfix ist `http://127.0.0.1:8200/`.

### 2.2 go install
```
go install github.com/xanygo/aimux@master
```
Legen Sie [app.yml](./conf/app.yml) in `/home/work/aimux/conf` ab und ändern Sie Konto und Passwort.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Binärdatei
Laden Sie das fertige Binärprogramm von der [Releases-Seite](https://github.com/xanygo/aimux/releases). Konfiguration und Start wie oben.
