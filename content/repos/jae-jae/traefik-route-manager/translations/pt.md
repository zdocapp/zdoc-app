[中文](https://zdoc.app/zh/jae-jae/traefik-route-manager) | 
[Deutsch](https://zdoc.app/de/jae-jae/traefik-route-manager) | 
[English](https://zdoc.app/en/jae-jae/traefik-route-manager) | 
[Español](https://zdoc.app/es/jae-jae/traefik-route-manager) | 
[français](https://zdoc.app/fr/jae-jae/traefik-route-manager) | 
[日本語](https://zdoc.app/ja/jae-jae/traefik-route-manager) | 
[한국어](https://zdoc.app/ko/jae-jae/traefik-route-manager) | 
[Português](https://zdoc.app/pt/jae-jae/traefik-route-manager) | 
[Русский](https://zdoc.app/ru/jae-jae/traefik-route-manager)


# Traefik Route Manager

Uma interface web leve e sem banco de dados para gerenciar rotas do File Provider do Traefik. Pense nele como um Nginx Proxy Manager minimalista para o Traefik.

> 🌟 **Recomendado**: [OllaMan](https://ollaman.com/) - Poderoso gerenciador de modelos de IA do Ollama.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## Por que este projeto existe

O File Provider do Traefik é poderoso, mas editar arquivos YAML manualmente é trabalhoso. Soluções existentes como o Nginx Proxy Manager são ótimas, mas exigem um banco de dados e são projetadas para o Nginx.

**Traefik Route Manager** preenche essa lacuna:
- **Zero dependências** - Sem banco de dados, sem Redis, sem serviços externos
- **Baseado em arquivos** - Cada rota é um único arquivo YAML, legível por humanos e versionável
- **Nativo do Traefik** - Gera configuração dinâmica padrão do Traefik

## Recursos

- 🗂️ **Um domínio, um arquivo** - Rotas armazenadas como `trm-{domain}.yml` no seu diretório de configuração
- 🔐 **HTTPS e redirecionamentos** - Alterne HTTPS e redirecionamentos HTTP→HTTPS por rota
- 🤖 **Pronto para Agentes de IA** - Skill integrada para assistentes de IA gerenciarem rotas via linguagem natural
- 🪶 **Binário único** - Backend em Go + frontend em React incorporado, imagem de ~15 MB
- 🔑 **Autenticação por token** - Autenticação simples com token compartilhado
- 📱 **Amigável para dispositivos móveis** - UI responsiva que funciona muito bem em celulares

## Integração com Agentes de IA

Deixe assistentes de IA gerenciarem suas rotas com comandos em linguagem natural como "Add a route for my Plex server".

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

Consulte [SKILL.md](SKILL.md) para a documentação completa da API.

## Início rápido

### Docker

```bash
docker run -d \
  --name traefik-route-manager \
  -p 8892:8892 \
  -v /path/to/traefik/dynamic:/data \
  -e AUTH_TOKEN=your-secret-token \
  -e CONFIG_DIR=/data \
  ghcr.io/jae-jae/traefik-route-manager:main
```

### Docker Compose

```yaml
services:
  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    ports:
      - "8892:8892"
    volumes:
      - ./data:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

### Com o Traefik

Configure o Traefik para monitorar o mesmo diretório:

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

Monte o mesmo volume em ambos os contêineres:

```yaml
services:
  traefik:
    image: traefik
    volumes:
      - ./dynamic:/etc/traefik/dynamic

  traefik-route-manager:
    image: ghcr.io/jae-jae/traefik-route-manager:main
    volumes:
      - ./dynamic:/data
    environment:
      - AUTH_TOKEN=your-secret-token
      - CONFIG_DIR=/data
```

## Configuração

| Variável | Obrigatória | Padrão | Descrição |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | Sim | - | Token para login e autenticação da API |
| `CONFIG_DIR` | Sim | - | Diretório para armazenar os arquivos YAML de rotas |
| `ADDR` | Não | `:8892` | Endereço de escuta do servidor |

## YAML gerado

Cada rota cria um arquivo como `trm-plex.example.com.yml`:

```yaml
http:
  routers:
    plex-example-com:
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - websecure
      tls: {}
    plex-example-com-redirect:  # If redirectHttps is enabled
      rule: "Host(`plex.example.com`)"
      service: plex-example-com-service
      entryPoints:
        - web
      middlewares:
        - plex-example-com-redirect-https
  services:
    plex-example-com-service:
      loadBalancer:
        servers:
          - url: http://192.168.1.100:32400
  middlewares:  # Only if redirectHttps is enabled
    plex-example-com-redirect-https:
      redirectScheme:
        scheme: https
        permanent: true
```

## Desenvolvimento local

```bash
# Backend
export AUTH_TOKEN=dev-token
export CONFIG_DIR=$(pwd)/data
go run .

# Frontend (in another terminal)
cd web
bun install
bun run dev
```

## Stack de tecnologia

- **Backend**: Go, API compatível com Gin
- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS
- **Implantação**: Build Docker multiestágio

## Licença

MIT
