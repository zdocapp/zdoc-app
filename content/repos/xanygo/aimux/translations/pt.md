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

Gerencia as APIs de dependências externas e seus APIKey.
Os dados são armazenados criptografados, evitando guardar APIKey em texto plano em arquivos de configuração ou variáveis de ambiente.
Após usar o `aimux`, o armazenado em `openclaw.json` ou variáveis de ambiente é o APIKey atribuído pelo `aimux`; mesmo se vazado, não há impacto.

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. Recursos
 
- **Fácil**: página de gestão com formulário web
- **Multiplataforma**: escrito em Go, suporta Windows, Linux, macOS etc.
- **Seguro**: dados criptografados
- **Armazenamento**: sistema de arquivos local ou Redis
- **Prático**: uma API com balanceamento ponderado entre vários downstream e modelos
- **Observável**: RPC Dump guarda dados de requisição e resposta (anonimizados) no diretório de logs


## 2. Instalação

### 2.1 Usar docker-compose
Baixe [docker-compose.yml](./docker-compose.yml), altere conta e senha, crie os diretórios `data` e `log` no mesmo diretório e use
```
docker compose up
```
para iniciar. Acesse o painel de gestão em `http://127.0.0.1:8201/admin/`. O prefixo da API é `http://127.0.0.1:8200/`.

### 2.2 Usar go install
```
go install github.com/xanygo/aimux@master
```
Coloque [app.yml](./conf/app.yml) no diretório `/home/work/aimux/conf` e altere conta e senha.
```bash
cd /home/work/aimux
aimux
```


### 2.2 Baixar binário
Baixe o binário compilado da [página de releases](https://github.com/xanygo/aimux/releases). Configure e execute como acima.
