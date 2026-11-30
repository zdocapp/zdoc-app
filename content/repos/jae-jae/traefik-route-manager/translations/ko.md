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

Traefik File Provider 라우트를 관리하기 위한 가볍고 데이터베이스가 필요 없는 웹 UI입니다. Traefik용 미니멀한 Nginx Proxy Manager라고 생각하면 됩니다.

> 🌟 **추천**: [OllaMan](https://ollaman.com/) - 강력한 Ollama AI 모델 관리자.

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## 개발 배경

Traefik의 File Provider는 강력하지만 YAML 파일을 수동으로 편집하는 것은 번거롭습니다. Nginx Proxy Manager 같은 기존 솔루션은 훌륭하지만 데이터베이스가 필요하며 Nginx용으로 설계되었습니다.

**Traefik Route Manager** 는 이 공백을 메웁니다:
- **의존성 제로** - 데이터베이스, Redis, 외부 서비스 불필요
- **파일 기반** - 각 라우트가 사람이 읽고 버전 관리할 수 있는 단일 YAML 파일
- **Traefik 네이티브** - 표준 Traefik 동적 구성 출력

## 주요 기능

- 🗂️ **도메인당 하나의 파일** - 설정 디렉터리에 `trm-{domain}.yml` 형식으로 라우트 저장
- 🔐 **HTTPS 및 리디렉션** - 라우트별로 HTTPS 및 HTTP→HTTPS 리디렉션 전환
- 🤖 **AI 에이전트 지원** - AI 어시스턴트가 자연어로 라우트를 관리할 수 있는 내장 스킬 제공
- 🪶 **단일 바이너리** - Go 백엔드 + 내장 React 프론트엔드, 약 15MB 이미지
- 🔑 **토큰 인증** - 간단한 공유 토큰 인증
- 📱 **모바일 친화적** - 스마트폰에서도 훌륭하게 작동하는 반응형 UI

## AI 에이전트 연동

"Add a route for my Plex server"와 같은 자연어 명령으로 AI 어시스턴트가 라우트를 관리하도록 하세요.

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

전체 API 문서는 [SKILL.md](SKILL.md) 를 참조하세요.

## 빠른 시작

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

### Traefik과 함께 사용하기

동일한 디렉터리를 감시하도록 Traefik을 구성합니다:

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

두 컨테이너에 동일한 볼륨을 마운트합니다:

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

## 구성

| 변수 | 필수 | 기본값 | 설명 |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | 예 | - | 로그인 및 API 인증용 토큰 |
| `CONFIG_DIR` | 예 | - | 라우트 YAML 파일을 저장할 디렉터리 |
| `ADDR` | 아니요 | `:8892` | 서버 수신 대기 주소 |

## 생성되는 YAML

각 라우트는 `trm-plex.example.com.yml` 같은 파일을 생성합니다:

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

## 로컬 개발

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

## 기술 스택

- **백엔드**: Go, Gin 호환 API
- **프론트엔드**: React 18, TypeScript, Vite, Tailwind CSS
- **배포**: Docker 멀티 스테이지 빌드

## 라이선스

MIT
