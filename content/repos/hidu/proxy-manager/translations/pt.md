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


## Visão geral
1.  Gerenciamento unificado de proxies http, https, socks4, socks4a, socks5 e shadowsocks
2.  Verificação automática da disponibilidade dos proxies
3.  Serviço unificado de proxy HTTP/HTTPS para acesso externo
4.  Suporte à autenticação HTTP Basic para o serviço de proxy
5.  Suporte via API para adicionar endereços de proxy e obter proxies disponíveis

## Instalação
Instalar a partir do código-fonte:
```
go install github.com/hidu/proxy-manager@master
```

Ou baixe os binários compilados na [página de releases](https://github.com/hidu/proxy-manager/releases).

## Configuração
### Arquivos de configuração
 Consulte a configuração no diretório [conf](./conf) do projeto.

## Execução
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## Uso
 1. Adicione as configurações fixas de proxy no arquivo `conf/proxies.yml` (carregado a cada reinicialização)
 2. Configure os usuários em `conf/users.yml` (usado para login na página de gerenciamento e uso do proxy) 
 3. Inicie o serviço; o endereço de escuta padrão é `127.0.0.1:8128`
 4. Acesse `http://127.0.0.1:8128` no navegador para entrar na página de gerenciamento 

`http://127.0.0.1:8128` fornece tanto a página de gerenciamento quanto a funcionalidade de proxy HTTP / HTTPS.

### Como proxy HTTP / HTTPS
Por exemplo:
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

#### /query: Encaminhar requisições como um serviço comum

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: Retornar um servidor proxy disponível
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: Adicionar proxy
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: Endpoint de status do serviço
```bash
curl http://127.0.0.1:8128/status
```
