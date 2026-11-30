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


## Обзор
1.  Единое управление прокси http, https, socks4, socks4a, socks5 и shadowsocks
2.  Автоматическая проверка доступности прокси
3.  Единый сервис HTTP/HTTPS-прокси для внешнего доступа
4.  Поддержка HTTP Basic-аутентификации для прокси-сервиса
5.  Поддержка добавления адресов прокси и получения доступных прокси через API

## Установка
Установка из исходников:
```
go install github.com/hidu/proxy-manager@master
```

Либо скачайте готовые бинарные файлы на [странице релизов](https://github.com/hidu/proxy-manager/releases).

## Настройка
### Файлы конфигурации
 См. конфигурацию в каталоге [conf](./conf) проекта.

## Запуск
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Использование
 1. Добавьте постоянные настройки прокси в файл `conf/proxies.yml` (загружается при каждом перезапуске)
 2. Настройте пользователей в `conf/users.yml` (используется для входа на страницу управления и работы с прокси) 
 3. Запустите сервис; адрес прослушивания по умолчанию: `127.0.0.1:8128`
 4. Откройте в браузере `http://127.0.0.1:8128`, чтобы перейти на страницу управления 

`http://127.0.0.1:8128` предоставляет как страницу управления, так и функциональность HTTP / HTTPS-прокси.

### Использование в качестве HTTP / HTTPS-прокси
Например:
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
или
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: Перенаправление запросов как обычный сервис

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: Возвращает один доступный прокси-сервер
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: Добавить прокси
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: Эндпоинт статуса сервиса
```bash
curl http://127.0.0.1:8128/status
```
