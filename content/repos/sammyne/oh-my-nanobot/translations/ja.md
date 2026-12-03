# 個人カスタマイズ版 nanobot

<p align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://github.com/sammyne/oh-my-nanobot">中文</a> |
  <a href="https://www.readme-i18n.com/sammyne/oh-my-nanobot?lang=en">English</a>
</p>

本プロジェクトは [HKUDS/nanobot](https://github.com/HKUDS/nanobot) をベースとした個人カスタマイズ版であり、主に [Tavily Search](https://github.com/tavily-ai/skills/tree/main/skills/tavily/search) を活用した組み込みスキルを追加・拡張しています。

## 1. 環境
- docker 24.0.6, build ed223bc
- docker-compose v2.21.0

## 2. クイックスタート

### 2.1. イメージのビルド

```bash
bash dockerize.sh
```

### 2.2. 設定テンプレートの生成

```bash
docker compose run --rm nanobot-cli onboard
```

### 2.3. 設定の調整

#### 2.3.1. .nanobot/config.json

必要に応じて設定項目を更新してください。特に以下の項目にご注意ください：
- `agents.default.model`
- 【任意】`channel` チャネルを1つ有効化
- `providers` LLM サービスが依存する設定

#### 2.3.2. .env
以下の設定項目を追加します：

設定項目 | 説明
------|-----------
`TAVILY_API_KEY` | Tavily 検索サービスに必要な API Key。https://app.tavily.com/home から取得できます

### 2.4. ゲートウェイの起動

```bash
docker compose up -d nanobot-gateway
```

以降、設定したチャネルを通じて nanobot と対話できます。

## 3. ファイル構成の説明
- Dockerfile と docker-compose.yml は HKUDS/nanobot@v0.1.4.post2 のコピーをベースに改修したものです
- litellm-gateway は LiteLLM ゲートウェイを用いて LLM サービスの負荷分散を行うバージョンです

## 4. 参考文献
- https://github.com/HKUDS/nanobot
