# aimux API Gateway

<!-- Keep these links. Translations will automatically update with the README. -->
[中文](https://github.com/xanygo/aimux) |
[Deutsch](https://zdoc.app/de/xanygo/aimux) |
[English](https://zdoc.app/en/xanygo/aimux) |
[Español](https://zdoc.app/es/xanygo/aimux) |
[français](https://zdoc.app/fr/xanygo/aimux) |
[日本語](https://zdoc.app/ja/xanygo/aimux) |
[한국어](https://zdoc.app/ko/xanygo/aimux) |
[Português](https://zdoc.app/pt/xanygo/aimux) |
[Русский](https://zdoc.app/ru/xanygo/aimux) 

外部依存の API とその APIKey を管理します。
データは暗号化して保存され、設定ファイルや環境変数に平文の APIKey を保存しません。
`aimux` 使用後、`openclaw.json` や環境変数に保存されるのは `aimux` が割り当てた APIKey で、漏洩しても影響はありません。

![功能介绍](https://github.com/user-attachments/assets/8b015708-2d24-4f02-aed0-dec31e6c3f17)

## 1. 特徴
 
- **使いやすい**: Web フォーム管理ページを提供
- **クロスプラットフォーム**: Go 製、Windows/Linux/macOS 等に対応
- **安全**: データを暗号化保存
- **ストレージ**: ローカルファイルシステムまたは Redis
- **実用的**: 単一 API で複数の下流・モデルを重み付きラウンドロビン
- **可観測**: RPC Dump でリクエスト/レスポンス（脱敏済み）をログに保存


## 2. インストール

### 2.1 docker-compose を使用
[docker-compose.yml](./docker-compose.yml) をダウンロードし、アカウントとパスワードを変更、同ディレクトリに `data` と `log` を作成して使用
```
docker compose up
```
して起動します。管理ページは `http://127.0.0.1:8201/admin/` 、API アドレスのプレフィックスは `http://127.0.0.1:8200/` です。

### 2.2 go install を使用
```
go install github.com/xanygo/aimux@master
```
[app.yml](./conf/app.yml) を `/home/work/aimux/conf` に置き、アカウントとパスワードを変更します。
```bash
cd /home/work/aimux
aimux
```


### 2.2 バイナリをダウンロード
コンパイル済みバイナリを [releases ページ](https://github.com/xanygo/aimux/releases) からダウンロードします。設定・起動は上記と同様です。
