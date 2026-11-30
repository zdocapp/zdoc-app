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


## Descripción general
1.  Gestión unificada de proxies http, https, socks4, socks4a, socks5 y shadowsocks
2.  Comprobación automática de disponibilidad de proxies
3.  Provisión unificada de servicio proxy HTTP/HTTPS
4.  Soporte de autenticación HTTP Basic para el servicio proxy
5.  Soporte mediante API para añadir direcciones de proxy y obtener proxies disponibles

## Instalación
Instalar desde el código fuente:
```
go install github.com/hidu/proxy-manager@master
```

O descarga los binarios compilados desde la [página de releases](https://github.com/hidu/proxy-manager/releases).

## Configuración
### Archivos de configuración
 Consulta la configuración en el directorio [conf](./conf) del proyecto.

## Ejecución
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Uso
 1. Añade las configuraciones de proxy fijas al archivo `conf/proxies.yml` (se carga tras cada reinicio)
 2. Configura los usuarios en `conf/users.yml` (se utiliza para iniciar sesión en la página de gestión y usar el proxy) 
 3. Inicia el servicio; la dirección de escucha predeterminada es `127.0.0.1:8128`
 4. Accede a `http://127.0.0.1:8128` en el navegador para entrar en la página de gestión 

`http://127.0.0.1:8128` proporciona tanto la página de gestión como la funcionalidad de proxy HTTP / HTTPS.

### Como proxy HTTP / HTTPS
Por ejemplo:
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
o
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: Reenviar peticiones como un servicio normal

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: Devolver un servidor proxy disponible
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: Añadir proxy
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: Endpoint de estado del servicio
```bash
curl http://127.0.0.1:8128/status
```
