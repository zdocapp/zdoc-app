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

Легковесный веб-интерфейс без базы данных для управления маршрутами Traefik File Provider. Можно рассматривать его как минималистичный Nginx Proxy Manager для Traefik.

> 🌟 **Рекомендуется**: [OllaMan](https://ollaman.com/) — мощный менеджер ИИ-моделей Ollama.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## Зачем это нужно

Файловый провайдер (file provider) Traefik очень мощен, но редактировать YAML-файлы вручную утомительно. Существующие решения вроде Nginx Proxy Manager отличные, но требуют базу данных и созданы для Nginx.

**Traefik Route Manager** закрывает этот пробел:
- **Ноль зависимостей** — без базы данных, без Redis, без внешних сервисов
- **Файловая основа** — каждый маршрут представляет собой отдельный YAML-файл, удобный для чтения и контроля версий
- **Нативность для Traefik** — формирует стандартную динамическую конфигурацию Traefik

## Возможности

- 🗂️ **Один домен — один файл** — маршруты сохраняются как `trm-{domain}.yml` в вашем каталоге конфигурации
- 🔐 **HTTPS и редиректы** — переключение HTTPS и перенаправлений HTTP→HTTPS для каждого маршрута
- 🤖 **Готовность к ИИ-агентам** — встроенный навык (skill) для управления маршрутами с помощью ИИ-ассистентов на естественном языке
- 🪶 **Единый бинарный файл** — бэкенд на Go + встроенный фронтенд на React, образ около 15 МБ
- 🔑 **Аутентификация по токену** — простая аутентификация по общему токену
- 📱 **Удобство на мобильных устройствах** — адаптивный интерфейс, отлично работающий на смартфонах

## Интеграция с ИИ-агентами

Позвольте ИИ-ассистентам управлять вашими маршрутами командами на естественном языке, например: «Add a route for my Plex server».

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

Полную документацию API см. в [SKILL.md](SKILL.md).

## Быстрый старт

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

### Вместе с Traefik

Настройте Traefik на отслеживание того же каталога:

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

Смонтируйте один и тот же том в оба контейнера:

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

## Конфигурация

| Переменная | Обязательна | По умолчанию | Описание |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | Да | - | Токен для входа и аутентификации API |
| `CONFIG_DIR` | Да | - | Каталог для хранения YAML-файлов маршрутов |
| `ADDR` | Нет | `:8892` | Адрес прослушивания сервера |

## Генерируемый YAML

Для каждого маршрута создается файл вида `trm-plex.example.com.yml`:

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

## Локальная разработка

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

## Стек технологий

- **Бэкенд**: Go, API совместимый с Gin
- **Фронтенд**: React 18, TypeScript, Vite, Tailwind CSS
- **Развертывание**: многоэтапная сборка Docker

## Лицензия

MIT
