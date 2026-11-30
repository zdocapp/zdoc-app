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


## Overview
1.  Unified management for http, https, socks4, socks4a, socks5, and shadowsocks proxies
2.  Automatic proxy availability checking
3.  Unified outbound HTTP/HTTPS proxy service
4.  HTTP Basic authentication support for the proxy service
5.  API support for adding proxy addresses and fetching available proxies

## Installation
Install from source:
```
go install github.com/hidu/proxy-manager@master
```

Or download pre-built binaries from the [releases page](https://github.com/hidu/proxy-manager/releases).

## Configuration
### Configuration Files
 Refer to the configuration in the project's [conf](./conf) directory.

## Running
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Usage
 1. Add static proxy configurations to the `conf/proxies.yml` file (loaded on every restart)
 2. Configure users in `conf/users.yml` (used for logging into the management page and using the proxy) 
 3. Start the service; the default listening address is `127.0.0.1:8128`
 4. Visit `http://127.0.0.1:8128` in your browser to open the management page 

`http://127.0.0.1:8128` provides both the management page and HTTP / HTTPS proxy functionality.

### As an HTTP / HTTPS Proxy
For example:
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
or
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: Forward requests as a regular service

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: Return an available proxy server
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: Add a proxy
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: Service status endpoint
```bash
curl http://127.0.0.1:8128/status
```
