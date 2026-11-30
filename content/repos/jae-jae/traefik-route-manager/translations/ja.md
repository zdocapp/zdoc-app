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

Traefik の File Provider ルートを管理するための軽量でデータベース不要な Web UI です。Traefik 版のミニマルな Nginx Proxy Manager と考えてください。

> 🌟 **おすすめ**: [OllaMan](https://ollaman.com/) - 強力な Ollama AI モデルマネージャー。

![Dashboard Screenshot](docs/screenshot.png)
![Dashboard Screenshot](docs/screenshot2.png)
![Dashboard Screenshot](docs/screenshot3.png)

## 開発の背景

Traefik の File Provider は強力ですが、YAML ファイルを手動で編集するのは手間がかかります。Nginx Proxy Manager などの既存ソリューションは優れていますが、データベースを必要とし、Nginx 向けに設計されています。

**Traefik Route Manager** はそのギャップを埋めます：
- **依存関係ゼロ** - データベース不要、Redis 不要、外部サービス不要
- **ファイルベース** - 各ルートは単一の YAML ファイルで、人間が読みやすくバージョン管理が可能
- **Traefik ネイティブ** - 標準的な Traefik 動的設定を出力

## 特徴

- 🗂️ **1ドメイン1ファイル** - ルートは設定ディレクトリ内に `trm-{domain}.yml` として保存
- 🔐 **HTTPS とリダイレクト** - ルートごとに HTTPS および HTTP→HTTPS リダイレクトを切り替え可能
- 🤖 **AI エージェント対応** - AI アシスタントが自然言語でルートを管理するための組み込みスキル
- 🪶 **シングルバイナリ** - Go バックエンド + 埋め込み React フロントエンド、約 15MB のイメージ
- 🔑 **トークン認証** - シンプルな共有トークン認証
- 📱 **モバイルフレンドリー** - スマートフォンでも快適に動作するレスポンシブ UI

## AI エージェント連携

「Add a route for my Plex server」のような自然言語コマンドで、AI アシスタントにルートを管理させられます。

```
Install this skill: https://raw.githubusercontent.com/jae-jae/traefik-route-manager/main/SKILL.md
```

完全な API ドキュメントについては [SKILL.md](SKILL.md) を参照してください。

## クイックスタート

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

### Traefik との連携

同じディレクトリを監視するように Traefik を設定します：

```yaml
# traefik.yml
providers:
  file:
    directory: /etc/traefik/dynamic
    watch: true
```

両方のコンテナに同じボリュームをマウントします：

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

## 設定

| 変数 | 必須 | デフォルト | 説明 |
|----------|----------|---------|-------------|
| `AUTH_TOKEN` | はい | - | ログインおよび API 認証用トークン |
| `CONFIG_DIR` | はい | - | ルート YAML ファイルを保存するディレクトリ |
| `ADDR` | いいえ | `:8892` | サーバーのリッスンアドレス |

## 生成される YAML

各ルートにより `trm-plex.example.com.yml` のようなファイルが作成されます：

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

## ローカル開発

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

## 技術スタック

- **バックエンド**: Go、Gin 互換 API
- **フロントエンド**: React 18、TypeScript、Vite、Tailwind CSS
- **デプロイ**: Docker マルチステージビルド

## ライセンス

MIT
