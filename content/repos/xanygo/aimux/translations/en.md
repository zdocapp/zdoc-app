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

Manage the APIs of external dependencies and their APIKeys.
Data is stored encrypted, avoiding storing plaintext APIKeys in configuration files or environment variables.
After using `aimux`, what is stored in `openclaw.json` or environment variables is the APIKey assigned by `aimux`; even if leaked, there is no impact.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Features
 
- **Easy to use**: provides a web form management page
- **Cross-platform**: written in Go, supports Windows, Linux, macOS and other systems
- **Secure**: data stored encrypted
- **Storage**: data can be stored on the local filesystem or Redis
- **Practical**: one API supports multiple downstream services polled by weight, and multiple models polled by weight
- **Observable**: supports RPC Dump; request and response data can be stored in the log directory (redacted) for analysis


## 2. Installation

### 2.1 Using docker-compose
Download [docker-compose.yml](./docker-compose.yml), modify the account and password in it, create the `data` and `log` directories in the same directory, then run
```
docker compose up
```
to start. Afterwards, access the management page at `http://127.0.0.1:8201/admin/`. The API address prefix is `http://127.0.0.1:8200/`.

### 2.2 Using go install
```
go install github.com/xanygo/aimux@master
```
Place [app.yml](./conf/app.yml) in the `/home/work/aimux/conf` directory and modify the account and password.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Download binary
Download the compiled binary from the [releases page](https://github.com/xanygo/aimux/releases). Configure and run as above.
