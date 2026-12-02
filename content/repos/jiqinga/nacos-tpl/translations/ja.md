# nacos-tpl

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/jiqinga/nacos-tpl) | 
[English](https://zdoc.app/en/jiqinga/nacos-tpl) | 
[Español](https://zdoc.app/es/jiqinga/nacos-tpl) | 
[français](https://zdoc.app/fr/jiqinga/nacos-tpl) | 
[日本語](https://zdoc.app/ja/jiqinga/nacos-tpl) | 
[한국어](https://zdoc.app/ko/jiqinga/nacos-tpl) | 
[Português](https://zdoc.app/pt/jiqinga/nacos-tpl) | 
[Русский](https://zdoc.app/ru/jiqinga/nacos-tpl) | 
[中文](https://zdoc.app/zh/jiqinga/nacos-tpl)


Nacos 設定のテンプレート化とインポートを行う CLI です。現在サポートされている機能：
- 設定の検出・マージ（ユーザー／プロジェクト／明示指定）および一部の環境変数による上書き
- `render` レンダリング（Tera + `${VAR}` 構文互換）
- `--stdout` + `--print` による単一ファイル直接出力、または `-o` によるディレクトリ出力
- `init`（ディレクトリ／zip 入力）によるルールベースの置換と `variables.example.yaml` の生成
- `apply`（OpenAPI 公開）および `package`（zip パッケージ化）の基本フロー
- `diff-remote`（リモート比較 `same`/`changed`/`added` + オプションのユニファイド diff）

<p align="center">
  <img src="https://count.getloli.com/get/@jiqinga.nacos-tpl?theme=rule34" alt="Visitors">
</p>

## インストールとダウンロード（GitHub Release） 📦

[Release](https://github.com/jiqinga/nacos-tpl/releases) ページから各プラットフォーム向けのビルド済みバイナリを直接ダウンロードできます：


クイックインストール例：
nacos-tpl-v0.1.0-x86_64-pc-windows-msvc.zip
```bash
# Linux (glibc)
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# Linux (musl 静态, x86_64) —— 更便于分发
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-unknown-linux-musl.tar.gz
mkdir -p ~/bin 
tar -C /tmp/ -xzf nacos-tpl.tar.gz
mv /tmp/nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl ~/bin
chmod +x ~/bin/nacos-tpl && export PATH=~/bin:$PATH
nacos-tpl --help

# macOS（ aarch64 或 x86_64）
VERSION=vX.Y.Z
curl -L -o nacos-tpl.tar.gz \
  https://github.com/jiqinga/nacos-tpl/releases/download/$VERSION/nacos-tpl-$VERSION-x86_64-apple-darwin.tar.gz
sudo tar -C /tmp/ -xzf nacos-tpl.tar.gz
sudo mv  nacos-tpl-$VERSION-x86_64-unknown-linux-gnu/nacos-tpl /usr/local/bin
sudo chmod +x /usr/local/bin/nacos-tpl
nacos-tpl --help
```


### ソースからビルド（任意） 🛠️

```bash
cargo build --release
# 生成的二进制：target/release/nacos-tpl
```



## Build & Run
```
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --stdout

# 将单文件渲染到指定路径 📄➡️📁
cargo run -- render -t examples/template -v examples/vars.yaml --print app.yaml --output-file build/app.yaml

# 按 dataId 渲染单个文件（模板目录需包含 manifest.yaml）🆔
cargo run -- render -t template -v variables.yaml --print-id app.yaml --stdout
cargo run -- render -t template -v variables.yaml --print-id app.yaml --group DEFAULT_GROUP --output-file build/app.yaml
# 若缺少 manifest.yaml，则 print-id 回退到文件 YAML 头部（--- dataId/group ---）📜

# 通过通配符选择子集（目录输出）🗂️
cargo run -- render -t template -v variables.yaml -o build/dev --include "**/*.yml,**/*.properties" --exclude "**/test/**"

# 目录渲染后写出 manifest.yaml（供后续按 dataId 选择）📝
cargo run -- render -t template -v variables.yaml -o build/dev --write-manifest

# diff-remote：对比本地与远端（文本级）🔍
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --json --report dist/diff-report.json
# JSON 报告包含 overall 计数、按组汇总（groups）以及按组的 changed/added 明细（groups_detail）

# diff-remote 支持 include/exclude 过滤器 🔎
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --include "**/*.yml" --exclude "**/test/**"

# 展示统一 diff 的变更项 📘
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 5

# 仅输出变更/新增（省略汇总）📝
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-changed

# 仅输出新增项 ➕
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --only-added

# 按组列出清单 📂
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --grouped

# 初始化（目录或 zip 输入）🧭
cargo run -- init -i examples/export_dir -o template/ -r mapping.rules.yaml
cargo run -- init -i export.zip -o template/ -r mapping.rules.yaml

# 规则（JSON/YAML/properties 路径替换 + properties 正则）📐
# 匹配示例（YAML）：
# - when:
#     ext: yaml
#     path_glob: "**/application*.yml"
#   replace:
#     spring.datasource.url: "${DB_URL}"
# 匹配示例（properties + 正则）：
# - when:
#     ext: properties
#   replace:
#     kafka.bootstrap.servers: "${KAFKA_BOOTSTRAP}"
#   regex_replace:
#     - pattern: "(?i)password=([^;&\n]+)"
#       to: "password=${DB_PASS}"
# JSON 也支持 regex_replace（整体文本层面）：
# - when:
#     ext: json
#   regex_replace:
#     - pattern: "(?i)\"password\"\s*:\s*\"[^\"]+\""
#       to: "\"password\": \"${DB_PASS}\""
# 掩码关键字（可在 rules 顶层配置 mask_keywords）命中时，示例变量值将写为 ******
# 说明：示例变量会自动生成；带敏感关键词（PASSWORD/SECRET/TOKEN/AK/SK/KEY）的变量将被掩码为 ******。

# 打包为 zip（控制台导入）📦
cargo run -- package -t template/ -v examples/vars.yaml -o dist/dev.zip

# 通过 OpenAPI 执行发布（重试/超时/并发 + JSON 报告）🚀
cargo run -- apply -d build/dev -s http://127.0.0.1:8848 -n public \
  --skip-unchanged --retries 3 --timeout-ms 10000 --concurrency 5 \
  --json --report dist/apply-report.json --report-mode overwrite --fail-on-error
  # 追加或时间戳模式：
  # --report dist/apply-report.json --report-mode append
  # --report dist/apply-report.json --report-mode timestamp
  # 使用 --dry-run 仅计算变更、不实际发布 🧪
  # 示例：nacos-tpl apply ... --dry-run

# 非 JSON 输出：显示按组汇总与失败清单 📊

# 校验（严格模式 + 必填）✅
cargo run -- validate -t template/ -v variables.dev.yaml --strict -r mapping.rules.yaml

# 校验并生成 JSON 报告 🧾
cargo run -- validate -t template/ -v variables.dev.yaml --json --report dist/validate-report.json
```

## Diff スタイルとカラー強調表示 🌈
- ユニファイド diff（デフォルト：削除=赤、追加=緑、変更なし=灰）：
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed`
- 左右比較（side-by-side、左=リモート、右=ローカル、いずれもカラー表示）：
  - `cargo run -- diff-remote -s http://127.0.0.1:8848 -d build/dev --only-changed --diff-style side-by-side`
- コンテキスト行数の制御：`--context 5`（デフォルト 3）
- 一覧のみ表示する場合（差分を表示しない）：`--no-show-changed`

ヒント：`-s` はプロトコルなしのアドレス（`127.0.0.1:8848` など）に対応しており、自動的に `http://...` を補完します。ツールは自動でログインして `accessToken` を取得し、後続のリクエストに付与します。🔐

## Validate ルールファイル（-r/--rules） 🧭
`--rules` は「変数内で明示的に指定しなければならないキー」を宣言するために使用し、レンダリング前に必須項目をチェックするのに役立ちます（`--strict` と併用して補完的に機能します）。

`rules.yaml` の例：
```yaml
required:
  - DB_HOST
  - DB_PORT
  - REDIS_URL
  - SPRING_PROFILES_ACTIVE
```

変数キー名の生成方法（フラット化ルール）：
- YAML の階層パスをアンダースコアで連結し、大文字に変換します：`db.host` -> `DB_HOST`、`spring.profiles.active` -> `SPRING_PROFILES_ACTIVE`。
- 配列は JSON 文字列に変換して保存され、キー名は引き続き上記のルールに従って生成されます。
- 同名の環境変数（大文字）は、変数ファイル内の同名キーを上書きします。✅

よく使うコマンド：
- 基本検証 + ルール：`cargo run -- validate -t ./templates -v ./vars/dev.yaml -r ./rules.yaml`
- 厳格検証 + JSON レポート：`cargo run -- validate -t ./templates -v ./vars/prod.yaml -r ./rules.yaml --strict --json --report ./build/validate_report.json`

## よくある質問（FAQ） ❓
- なぜ `diff-remote` が 403 を返すのですか？
  - 多くの場合、`accessToken` が付与されていないためです。このツールは先にログインしてトークンを取得し、自動的にリクエストへ付与します。`-u/-p` が正しいか確認するか、設定で `token` を指定してください。
- なぜ「same/changed/added」だけが表示され、変更内容が表示されないのですか？
  - デフォルトで変更差分の表示（`--show-changed`）が有効になっています。無効にする場合は `--no-show-changed` を追加してください。また、`--diff-style side-by-side` で左右比較に切り替えることもできます。
- 色の表示がおかしい場合は？
  - 一部の端末では ANSI サポートを有効にする必要があります。また、ログをリダイレクトすると端末によって色が除去されます。今後 `--no-color` オプションの提供を検討しています。
- `--help` 実行時に「引数エラー」が出るのはなぜですか？
  - 修正済みです。現在は clap 組み込みの `Cli::parse()` で処理されており、`--help/--version` は正常に終了コード 0 で終了します。✅

設計・計画ドキュメントは `plan/` ディレクトリにあります。📂

## 最小実行可能サンプル（ローカルクイックスタート） 🚀

以下の例ではリポジトリ内のサンプルテンプレートと変数ファイルを使用しており、出力およびログは中国語です：

1) ディレクトリへレンダリング（`manifest.yaml` も生成）
```
cargo run -- render -t examples/template -v examples/vars.yaml -o build/dev --write-manifest
```

2) 単一ファイルを標準出力へレンダリング（相対パスで選択）
```
cargo run -- render -t examples/template -v examples/vars.yaml --print DEFAULT_GROUP/app.yaml --stdout
```

3) 厳格検証（プレースホルダーが残っている場合は失敗）
```
cargo run -- validate -t examples/template -v examples/vars.yaml --strict
```

4) インポート可能な zip にパッケージ化（`manifest.yaml` を含む）
```
cargo run -- package -t examples/template -v examples/vars.yaml -o dist/dev.zip
```

5) リモート比較（ローカルまたはリモートの Nacos が利用可能である必要があります）
```
cargo run -- diff-remote -s http://127.0.0.1:8848 -n public -d build/dev --show-changed --context 3
```

6) リモートへ公開（有効な Nacos と名前空間が必要です）
```
cargo run -- apply -s http://127.0.0.1:8848 -n public -d build/dev \
  --skip-unchanged --retries 3 --concurrency 5 --timeout-ms 10000 \
  --normalize-lf --max-bytes 1048576 \
  --json --report dist/apply-report.json
```

ヒント：
- マルチサーバー耐障害性：`--server` はカンマ区切りの複数アドレスに対応しており、自動でラウンドロビンによるフォールバックを行います。🧩
- 終了コード：引数=1、レンダリング／検証=2、IO／解析=3、ネットワーク／認証=4。🧭
- 全面中国語対応：ログ、エラー、非 JSON 出力はすべて中国語で表示されます。🈶️
- 品質オプション：`--normalize-lf` で改行コードを統一し、`--max-bytes` で単一項目のサイズ上限（バイト）を指定します。📏
- レポート拡張：`--include-md5` を指定すると JSON レポートの各項目に `localMd5` と `sizeBytes` が含まれます。🧮


## 環境変数（上書き優先順位の説明） 🔧
- 優先順位：コマンドライン引数 > 環境変数（本節） > プロジェクト設定 > ユーザー設定 > 組み込みデフォルト
- 主な環境変数：
  - `NACOS_TPL_PROFILE`：有効化するプロファイル名（設定の `active_profile` を上書き）。
  - `NACOS_TPL_SERVER`：単一サーバーアドレス（例：`http://127.0.0.1:8848`）。
  - `NACOS_TPL_SERVERS`：耐障害性のためのカンマ区切り複数サーバーアドレス（例：`https://a,https://b`）。
  - `NACOS_TPL_NAMESPACE`：名前空間（tenant）ID。
  - `NACOS_TPL_USERNAME` / `NACOS_TPL_PASSWORD`：ログイン用ユーザー名／パスワード（`accessToken` 取得に使用）。
  - `NACOS_TPL_ACCESS_KEY` / `NACOS_TPL_SECRET_KEY` / `NACOS_TPL_TOKEN`：任意の認証情報セット（サーバー側の機能に依存）。
  - `NACOS_TPL_TIMEOUT_MS`：リクエストのタイムアウト（ミリ秒）。
  - `NACOS_TPL_TLS_INSECURE`：`true|false`（TLS 検証をスキップするかどうか）。
  - `NACOS_TPL_TLS_CA_CERT`：カスタム CA 証明書のパス。
  - `NACOS_TPL_RENDER_VARIABLES_FILE`：`render` のデフォルト変数ファイルパス。
  - `NACOS_TPL_RENDER_STDOUT`：単一ファイルレンダリング時のデフォルト stdout 出力設定（`true|false`）。
  - `NACOS_TPL_INIT_EXAMPLE_FILE`：`init` で生成されるサンプル変数ファイル名。

## ローカルアップロード／比較フィルタリングルール（`.metadata.yml`） 🧩
- 配置場所：レンダリング出力ディレクトリのルート（例：`build/dev/.metadata.yml`）。
- 適用範囲：`apply` と `diff-remote` は共通の「アップロードフィルタリング」モジュールを再利用し、同一のファイル群に対して同じ選択ロジックを適用します。
- 基本構造（例）：

```
metadata:
  - dataId: application-nocprodrun.yml
    group: euoap
    type: yaml        # 可选，供 apply 作为类型提示；未指定时按扩展名推断
    tenant: public    # 可选，仅用于辅助推断命名空间
    desc: "某环境专用配置"  # 可选，仅用于说明
```

- 動作説明：
  - `.metadata.yml` が検出され、`metadata` リストが含まれている場合は、記載されている `(group, dataId)` エントリのみを処理します（ホワイトリスト）。✅
  - 制御ファイルは常にスキップされます：`.metadata.yml/.yaml`、`manifest.yml/.yaml`。🚫
  - `diff-remote` は上記のホワイトリストに従うだけでなく、`--include/--exclude` を追加して二次フィルタリング（ディレクトリ相対の glob）を行うこともできます。🎯
