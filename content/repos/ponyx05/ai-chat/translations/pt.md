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

## Introdução
Este projeto é um sistema de chat com IA construído com pnpm + monorepo.

## Estrutura de diretórios

- `apps/frontend/` - Projeto de frontend (Vue 3 + Vite + TypeScript)
- `apps/backend/` - Projeto de backend (Express + TypeScript + Prisma + MariaDB)
- `docs/api/` - Documentação da API

## Ambiente

nodejs v22.15.0

Gerenciador de pacotes pnpm

Instale as dependências do frontend e do backend no diretório raiz com `pnpm i`

Backend: gere o cliente Prisma com `npx prisma generate`

## Configuração env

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
