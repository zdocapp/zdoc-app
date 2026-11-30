# proxy-manager

[中文](https://github.com/hidu/proxy-manager)   |
[Deutsch](https://zdoc.app/de/hidu/proxy-manager) |
[English](https://zdoc.app/en/hidu/proxy-manager) |
[Español](https://zdoc.app/es/hidu/proxy-manager) |
[français](https://zdoc.app/fr/hidu/proxy-manager) |
[日本語](https://zdoc.app/ja/hidu/proxy-manager) |
[한국어](https://zdoc.app/ko/hidu/proxy-manager) |
[Português](https://zdoc.app/pt/hidu/proxy-manager) |
[Русский](https://zdoc.app/ru/hidu/proxy-manager) 


## 概要
1.  http、https、socks4、socks4a、socks5、shadowsocks プロキシを統合管理
2.  プロキシが利用可能かどうかを自動チェック
3.  外部向けに統一された HTTP/HTTPS プロキシサービスを提供
4.  外部向けプロキシサービスで HTTP Basic 認証に対応
5.  API 経由でのプロキシアドレス追加および利用可能なプロキシ取得に対応

## インストール
ソースからインストール：
```
go install github.com/hidu/proxy-manager@master
```

または [releases ページ](https://github.com/hidu/proxy-manager/releases) からコンパイル済みバイナリをダウンロードしてください。

## 設定
### 設定ファイル
 プロジェクトの [conf](./conf) ディレクトリ内の設定を参照してください。

## 実行
```bash
proxy-manager

or

proxy-manager -conf ./conf/app.yml
```


## 使い方
 1. 固定のプロキシ設定を `conf/proxies.yml` ファイルに追加します（再起動のたびに読み込まれます）
 2. `conf/users.yml` でユーザーを設定します（管理ページへのログインおよびプロキシ利用時に使用されます） 
 3. サービスを起動します。デフォルトのリッスンアドレスは `127.0.0.1:8128` です
 4. ブラウザで `http://127.0.0.1:8128` にアクセスすると管理ページに入れます 

`http://127.0.0.1:8128` は管理ページと同時に HTTP / HTTPS プロキシ機能も提供します。

### HTTP / HTTPS プロキシとして使う
例：
```
# 在 conf/app.yml 中配置了 AuthType="no" （不需要代理认证）时：
curl -x http://127.0.0.1:8128 'https://hidu.github.io/hello.md'
```
または
```
# 在 conf/app.yml 中配置了 AuthType="basic" 或 "basic_any" （需要代理认证）时：
curl -x http://$name:$psw@127.0.0.1:8128 'https://hidu.github.io/hello.md'
```


### API

#### /query: 通常サービスとしてリクエストを転送

```bash
# 发送 GET 请求
curl 'http://$name:$psw@127.0.0.1:8128/query?url=https://hidu.github.io/hello.md

# 发送 POST 请求，并且有设置自定义 Header 以及 Body 
curl 'http://$name:$psw@127.0.0.1:8128/query?method=POST&url=https://hidu.github.io/hello.md&header={"k1":"v1"}' \
  -X POST --data "request body"
```

#### /fetch: 利用可能なプロキシサーバーを 1 件返す
```bash
 curl 'http://$name:$psw@127.0.0.1:8128/fetch'
```


#### /add: プロキシを追加
```bash
curl --data "user_name=admin&psw_md5=7bb483729b5a8e26f73e1831cde5b842&proxy=http://10.0.1.9:3128" http://127.0.0.1:8128/add
```

#### /status: サービスステータス確認エンドポイント
```bash
curl http://127.0.0.1:8128/status
```
