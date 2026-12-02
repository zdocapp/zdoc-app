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

Gestiona las APIs de dependencias externas y sus APIKey.
Los datos se almacenan cifrados, evitando guardar APIKey en texto plano en archivos de configuración o variables de entorno.
Tras usar `aimux`, lo que se almacena en `openclaw.json` o variables de entorno es el APIKey asignado por `aimux`; aunque se filtre, no hay impacto.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Características
 
- **Fácil**: página de gestión con formulario web
- **Multiplataforma**: escrito en Go, soporta Windows, Linux, macOS, etc.
- **Seguro**: datos cifrados
- **Almacenamiento**: sistema de archivos local o Redis
- **Práctico**: una API con equilibrio por peso entre varios downstream y modelos
- **Observable**: RPC Dump guarda datos de petición y respuesta (anonimizados) en el directorio de logs


## 2. Instalación

### 2.1 Usar docker-compose
Descargue [docker-compose.yml](./docker-compose.yml), modifique cuenta y contraseña, cree los directorios `data` y `log` en el mismo directorio y use
```
docker compose up
```
para arrancar. Acceda al panel de gestión en `http://127.0.0.1:8201/admin/`. El prefijo de la API es `http://127.0.0.1:8200/`.

### 2.2 Usar go install
```
go install github.com/xanygo/aimux@master
```
Coloque [app.yml](./conf/app.yml) en el directorio `/home/work/aimux/conf` y modifique cuenta y contraseña.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Descargar binario
Descargue el binario compilado desde la [página de releases](https://github.com/xanygo/aimux/releases). Configure y ejecute como arriba.
