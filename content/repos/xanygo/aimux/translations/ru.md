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

Управляет API внешних зависимостей и их APIKey.
Данные хранятся в зашифрованном виде, открытые APIKey не сохраняются в конфигурационных файлах или переменных окружения.
После использования `aimux` в `openclaw.json` или переменных окружения хранится выданный `aimux` APIKey; даже при утечке это не создаёт проблем.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Возможности
 
- **Простой**: веб-форма для управления
- **Кроссплатформенный**: на Go, поддерживает Windows, Linux, macOS и др.
- **Безопасный**: шифрованное хранение
- **Хранилище**: локальная файловая система или Redis
- **Практичный**: один API с взвешенным round-robin между несколькими downstream и моделями
- **Наблюдаемый**: RPC Dump сохраняет данные запроса и ответа (обезличенные) в каталоге логов


## 2. Установка

### 2.1 Через docker-compose
Скачайте [docker-compose.yml](./docker-compose.yml), измените логин и пароль, создайте каталоги `data` и `log` в том же каталоге и используйте
```
docker compose up
```
для запуска. Панель управления доступна по `http://127.0.0.1:8201/admin/`. Префикс адреса API — `http://127.0.0.1:8200/`.

### 2.2 Через go install
```
go install github.com/xanygo/aimux@master
```
Поместите [app.yml](./conf/app.yml) в каталог `/home/work/aimux/conf` и измените логин и пароль.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Скачать бинарник
Скачайте скомпилированный бинарник со [страницы releases](https://github.com/xanygo/aimux/releases). Настройка и запуск — как выше.
