# 개인 커스터마이징 버전 nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

이 프로젝트는 [HKUDS/nanobot](https://github.com/HKUDS/nanobot)을 기반으로 한 개인 커스터마이징 버전으로, 주로 [Tavily 검색](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search) 기반의 내장 스킬을 확장·추가했습니다.

## 1. 환경
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. 빠른 시작

### 2.1. 이미지 빌드

```bash
bash dockerize.sh
```

### 2.2. 설정 템플릿 생성

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. 설정 조정

#### 2.3.1. .nanobot/config.json

필요에 따라 설정 항목을 업데이트하며, 다음 항목을 중점적으로 확인하세요:
- `agents.default.model`
- [선택] `channel` 채널 활성화
- `providers` LLM 서비스에 필요한 설정

#### 2.3.2. .env
다음 설정 항목을 추가합니다:

설정 항목 | 설명
------|-----------
`TAVILY_API_KEY` | Tavily 검색 서비스에 필요한 API Key로, https://app.tavily.com/home 에서 발급받을 수 있습니다

### 2.4. 게이트웨이 시작

```bash
docker compose up -d nanobot-gateway
```

이후 설정한 채널을 통해 nanobot과 상호작용할 수 있습니다.

## 3. 파일 설명
- Dockerfile과 docker-compose.yml은 HKUDS/nanobot@v0.1.4.post2 사본을 기반으로 수정되었습니다
- litellm-gateway는 LiteLLM 게이트웨이를 활용하여 LLM 서비스의 부하 분산을 수행하는 버전입니다

## 4. 참고 문헌
- https://github.com/HKUDS/nanobot
