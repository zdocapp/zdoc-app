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

## プロジェクト概要
このプロジェクトは pnpm + monorepo で構築された AI チャットシステムです。

## ディレクトリ構造

- `apps/frontend/` - フロントエンドプロジェクト（Vue 3 + Vite + TypeScript）
- `apps/backend/` - バックエンドプロジェクト（Express + TypeScript + Prisma + MariaDB）
- `docs/api/` - API インターフェースドキュメント

## 環境

nodejs v22.15.0

pnpm パッケージマネージャー

ルートディレクトリで `pnpm i` を実行してフロントエンドとバックエンドの依存関係をインストール

バックエンド: `npx prisma generate` で Prisma クライアントを生成

## env 設定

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
