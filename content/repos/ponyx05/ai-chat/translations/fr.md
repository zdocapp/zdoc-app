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

## Introduction
Ce projet est un système de chat IA construit avec pnpm + monorepo.

## Structure des répertoires

- `apps/frontend/` - Projet frontend (Vue 3 + Vite + TypeScript)
- `apps/backend/` - Projet backend (Express + TypeScript + Prisma + MariaDB)
- `docs/api/` - Documentation de l'API

## Environnement

nodejs v22.15.0

Gestionnaire de paquets pnpm

Installez les dépendances frontend et backend dans le répertoire racine avec `pnpm i`

Backend : générez le client Prisma avec `npx prisma generate`

## Configuration env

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
