<div align="center">

[Deutsch](https://zdoc.app/de/ponyx05/ai-chat) |
[English](https://zdoc.app/en/ponyx05/ai-chat) |
[Español](https://zdoc.app/es/ponyx05/ai-chat) |
[français](https://zdoc.app/fr/ponyx05/ai-chat) |
[日本語](https://zdoc.app/ja/ponyx05/ai-chat) |
[한국어](https://zdoc.app/ko/ponyx05/ai-chat) |
[Português](https://zdoc.app/pt/ponyx05/ai-chat) |
[Русский](https://zdoc.app/ru/ponyx05/ai-chat) |
[中文](https://zdoc.app/zh/ponyx05/ai-chat)

</div>

# AI Chat Monorepo

## 프로젝트 소개
이 프로젝트는 pnpm + monorepo로 구축된 AI 채팅 시스템입니다.

## 디렉터리 구조

- `apps/frontend/` - 프론트엔드 프로젝트 (Vue 3 + Vite + TypeScript)
- `apps/backend/` - 백엔드 프로젝트 (Express + TypeScript + Prisma + MariaDB)
- `docs/api/` - API 인터페이스 문서

## 환경

nodejs v22.15.0

pnpm 패키지 매니저

루트 디렉터리에서 `pnpm i`로 프론트엔드 및 백엔드 의존성 설치

백엔드: `npx prisma generate`로 Prisma 클라이언트 생성

## env 설정

`backend/.env`

```
PORT=服务端端口
JWT_SECRET='your-secret-key-change-in-production'

# Prisma数据库连接
# TEST_DATABASE_NAME=
DATABASE_URL="mysql://username:password@localhost:port/DATABASE_NAME"

DATABASE_HOST=localhost
DATABASE_PORT=
DATABASE_USER=
DATABASE_PASSWORD=
DATABASE_NAME=

# OpenAI
OPENAI_API_KEY=
OPENAI_BASE_URL=
OPENAI_MODEL=
SYSTEM_PROMPT=
```
