# Smartentry

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/gaoyifan/smartentry) | 
[English](https://zdoc.app/en/gaoyifan/smartentry) | 
[Español](https://zdoc.app/es/gaoyifan/smartentry) | 
[français](https://zdoc.app/fr/gaoyifan/smartentry) | 
[日本語](https://zdoc.app/ja/gaoyifan/smartentry) | 
[한국어](https://zdoc.app/ko/gaoyifan/smartentry) | 
[Português](https://zdoc.app/pt/gaoyifan/smartentry) | 
[Русский](https://zdoc.app/ru/gaoyifan/smartentry) | 
[中文](https://zdoc.app/zh/gaoyifan/smartentry)

Smartentry は、単一のシェルスクリプト `smartentry.sh` として実装された汎用・オールインワンの Docker エントリーポイントです。実行時に「assets」ディレクトリからテンプレート展開、パッチ適用、ボリューム初期化、権限調整を行ってコンテナを組み立てます。

- ライセンス: MIT（`LICENSE` を参照）
- メインプログラム: `smartentry.sh`
- メンテナー向けの任意 CI ヘルパー: `smartentry-build`（`.github/workflows/build.yml` で使用）

---

## Smartentry の機能

コンテナ起動時に、Smartentry は以下を実行できます:
- `env` ファイルから環境変数を読み込み（任意の上書き可）、必須変数を検証する。
- 環境変数による `{{VARNAME}}` 置換を行いながら、`rootfs/` テンプレートを `/` に展開する。
- ビルド時または実行時に `patch/` 内の `patch`/diff ファイルを適用する。
- 初回起動時にアーカイブから永続ボリュームを初期化し、必要に応じて所有者を修正する。
- 記録された `chmod.list` に基づいてファイルモードと所有権を調整する。
- テンプレート展開前およびメインプロセス実行前に任意のフックを実行する。
- 指定したユーザーまたは UID/GID でメインプログラムを実行する。

これらすべては環境変数（下記参照）とアセットディレクトリ（デフォルト `/opt/smartentry/HEAD`）で制御されます。

## クイックスタート

最小構成の Dockerfile:

```Dockerfile
FROM debian:bookworm
COPY smartentry.sh /sbin/smartentry.sh
ENV ASSETS_DIR=/opt/smartentry/HEAD
ENTRYPOINT ["/sbin/smartentry.sh"]
CMD ["run"]
```

マウントまたはイメージに焼き込むアセットの例:

```
/opt/smartentry/HEAD/
  env
  rootfs/
    etc/myapp/config.yaml   # may contain {{MYAPP_PORT}}
  run                       # executable main program
  pre-entry.sh              # optional
  pre-run                   # optional
  patch/                    # optional (runtime or build-time)
  volumes.list              # optional
```

実行:

```bash
docker run --rm \
  -e MYAPP_PORT=8080 \
  -v $(pwd)/assets:/opt/smartentry/HEAD \
  smartentry/debian:bookworm
```

## ビルド済みイメージ

このリポジトリは GitHub Actions 経由でビルド済みイメージを公開しています（`.github/workflows/build.yml` を参照）。イメージは `smartentry/<base>:<tag>`（例: `smartentry/debian:bookworm`）としてタグ付けされ、アップストリームのタグが更新されると再ビルドされます。これらのイメージには `smartentry.sh` がエントリーポイントとして含まれており、`ASSETS_DIR` ボリュームと組み合わせてそのまま使用できます。

## アセットディレクトリの構成

- `env`: 環境設定（次節参照）
- `rootfs/`: `/` にコピーされるテンプレートツリー（テンプレート展開あり）
- `patch/`: `/` に適用される unified diff ファイル（ビルド時または実行時）
- `pre-entry.sh`: テンプレート展開前に `source` されるスクリプト
- `pre-run`: メインプログラム直前に実行されるスクリプト
- `run`: `CMD ["run"]` で呼び出されるメインプログラム
- `volumes.list`: アーカイブ／復元対象のパスを改行区切りで列挙したリスト
- ビルド時に生成（任意）:
  - `checklist.md5`: ユーザー編集を保持するためのチェックサムリスト
  - `chmod.list`: 記録されたファイルモードと所有権データ
  - `volumes.tar`: 列挙されたボリュームのアーカイブ

デフォルトのベースパスは `ASSETS_DIR=/opt/smartentry/HEAD` です（変更可能）。

## 実行フロー（build モード vs run モード）

Smartentry は 2 つのエントリーモードをサポートします:

- Build モード: `smartentry.sh build`
  - 既存のターゲットファイルから `checklist.md5` を任意で生成し、ユーザー変更を保持
  - `ENABLE_CHMOD_AUTO_FIX=true` の場合に `chmod.list` を記録
  - ビルド時パッチを適用（`PATCH_MODE=buildtime`）
  - `volumes.list` のパスを `volumes.tar` に追加

- Run モード（デフォルト）: `smartentry.sh run [args...]` または `smartentry.sh <command>`
  - `INITIALIZED_FLAG` により初回起動を検出
  - `pre-entry.sh` を `source`
  - `env` の読み込み／検証、テンプレート（`rootfs/`）および実行時パッチの適用
  - 有効な場合、ボリューム初期化と所有権修正を実行
  - `chmod.list` から `chmod`/`chown` 修正を適用
  - `pre-run` を実行（有効な場合）し、メインプログラムまたは指定されたコマンドを `exec`

## フックとスクリプト

- `BUILD_SCRIPT` (`$ASSETS_DIR/build`): ビルドモードで他ステップの前に実行される任意スクリプト。
- `PRE_ENTRY_SCRIPT` (`$ASSETS_DIR/pre-entry.sh`): 実行時にテンプレート展開前に `source` されます。
- `PRE_RUN_SCRIPT` (`$ASSETS_DIR/pre-run`): メインプログラムの直前に実行されます。
- `RUN_SCRIPT` (`$ASSETS_DIR/run`): `CMD ["run"]` 使用時のメインプログラム。

`ENABLE_PRE_RUN_SCRIPT` などで有効／無効を切り替えられます（下記のトグル一覧参照）。

---

## 環境変数の読み込みと必須変数

- `ENV_FILE` のデフォルトは `$ASSETS_DIR/env` です。
- `KEY=VALUE` の行は変数をエクスポートします（`ENABLE_OVERRIDE_ENV=false` かつ環境に変数が既に設定されている場合を除く）。
- `KEY` のみの行は必須変数を宣言します。`ENABLE_MANDATORY_CHECK_ENV=true` の場合、必須変数が不足していると Smartentry は終了します。

ヒント: `.env` 形式のファイルを `$ASSETS_DIR/env` にバインドマウントして提供できます。

---

## テンプレート展開（`{{VAR}}`）と変数検出

- `rootfs/` から `/` にコピーされるファイルは文字列置換が行われ、各 `{{VARNAME}}` が `$VARNAME` の値に置換されます。
- パスが壊れないよう、`/` はリテラルとして扱われます。
- 値のない変数は空文字列に置換されます。
- テンプレート内で参照されている変数を一覧表示するヘルパースクリプトが用意されています:

  ```bash
  tools/get_template_variable.sh /path/to/rootfs
  ```

## パッチ適用（ビルド時 vs 実行時）

- `/` からの相対的なターゲットパスを使い、GNU `patch` 互換の diff を `patch/` 配下に配置します。Smartentry は各ファイルに対して `patch <destination> <diff-file>` を実行するため、diff には既存のターゲットファイルをどう変換するかを記述する必要があります。
- 適用タイミングは `PATCH_MODE` で選択します:
  - `buildtime`: `smartentry.sh build` により適用
  - `runtime`: コンテナ起動のたびに適用
- 配置例:

  ```
  patch/
    etc/myapp/config.yaml.diff
    usr/local/bin/tool.sh.patch
  ```

- 変更したファイルから diff を作成するには:

  ```bash
  diff -u /etc/myapp/config.yaml new-config.yaml > patch/etc/myapp/config.yaml.diff
  ```

## ユーザー変更の保持（チェックサム）

- `ENABLE_KEEP_USER_MODIFICATION=true` かつ `checklist.md5` が存在する場合、Smartentry はターゲットファイルのチェックサムが記録値と一致している（つまりユーザーが変更していない）場合にのみ上書きします。新規ファイルは常に作成されます。
- ビルドモードで `checklist.md5` を生成: `rootfs/` 配下の各ファイルについて、ターゲットパスが存在すればそのチェックサムを記録します。

## ボリューム初期化と権限

- 永続化するパスを `volumes.list` に記載します。ビルドモードでそれぞれが `volumes.tar` に追加されます。
- 初回起動時、記載されたパスが空または存在しない場合（あるいは `ENABLE_FORCE_INIT_VOLUMES_DATA=true` の場合）、`volumes.tar` から展開します。
- 非 root ユーザー向けの所有者修正:
  - `ENABLE_FIX_OWNER_OF_VOLUMES=true` はトップレベルパスの所有者を変更します
  - `ENABLE_FIX_OWNER_OF_VOLUMES_DATA=true` は所有権を再帰的に変更します

## ファイルモードと所有権の調整

- ビルドモード中に `ENABLE_CHMOD_AUTO_FIX=true` の場合、Smartentry は `rootfs/` 配下でターゲットに存在するすべてのファイル／ディレクトリのモード・所有者・グループを `chmod.list` に記録します。
- 実行時に `ENABLE_CHMOD_FIX=true` の場合、パスが存在する箇所に記録されたモードと所有権を適用します。

## ユーザーとホームディレクトリのマッピング

メインプログラムを次のユーザーとして実行できます:
- 特定の UID（`DOCKER_UID`）: Smartentry が `passwd` エントリをマッピングまたは作成します。
- 特定のユーザー名（`DOCKER_USER`）: Smartentry が UID/GID を解決します。
- デフォルト: root（UID/GID 0）。

`DOCKER_HOME` は上書き可能で、Smartentry は選択されたユーザーの新しいホームを反映するよう `/etc/passwd` を更新します。

## 環境のハードニング（任意のアンセット）

`ENABLE_UNSET_ENV_VARIBLES=true` を設定すると、メインプログラムを実行する前に環境変数をクリアし、`TERM`、`PATH`、`HOME`、`SHLVL` のみを保持します。

ビルド時のシークレットが実行時に誤って漏洩するのを防ぐために使用します。

## 設定リファレンス（表）

### ベースパスとファイル

| 変数 | デフォルト |
|---|---|
| `ASSETS_DIR` | `/opt/smartentry/HEAD` |
| `ENV_FILE` | `$ASSETS_DIR/env` |
| `ROOTFS_DIR` | `$ASSETS_DIR/rootfs` |
| `PATCH_DIR` | `$ASSETS_DIR/patch` |
| `PATCH_MODE` | `buildtime`（または `runtime`） |
| `CHECKLIST_FILE` | `$ASSETS_DIR/checklist.md5` |
| `CHMOD_FILE` | `$ASSETS_DIR/chmod.list` |
| `RUN_SCRIPT` | `$ASSETS_DIR/run` |
| `BUILD_SCRIPT` | `$ASSETS_DIR/build` |
| `PRE_ENTRY_SCRIPT` | `$ASSETS_DIR/pre-entry.sh` |
| `PRE_RUN_SCRIPT` | `$ASSETS_DIR/pre-run` |
| `VOLUMES_LIST` | `$ASSETS_DIR/volumes.list` |
| `VOLUMES_ARCHIVE` | `$ASSETS_DIR/volumes.tar` |
| `INITIALIZED_FLAG` | `/var/run/smartentry.initialized` |
| `DOCKER_SHELL` | `/bin/bash` |

### 機能トグル

| 変数 | デフォルト |
|---|---|
| `ENABLE_OVERRIDE_ENV` | `false` |
| `ENABLE_KEEP_USER_MODIFICATION` | `true` |
| `ENABLE_CHMOD_AUTO_FIX` | `true` |
| `ENABLE_INIT_VOLUMES_DATA` | `true` |
| `ENABLE_ROOTFS` | `true` |
| `ENABLE_PATCH` | `true` |
| `ENABLE_CHMOD_FIX` | `true` |
| `ENABLE_UNSET_ENV_VARIBLES` | `true` |
| `ENABLE_PRE_RUN_SCRIPT` | `true` |
| `ENABLE_FORCE_INIT_VOLUMES_DATA` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES` | `false` |
| `ENABLE_FIX_OWNER_OF_VOLUMES_DATA` | `false` |
| `ENABLE_MANDATORY_CHECK_ENV` | `true` |

### ユーザー選択

| 変数 |
|---|
| `DOCKER_UID` |
| `DOCKER_GID` |
| `DOCKER_USER` |
| `DOCKER_HOME` |

## プロジェクト例

- Smartentry イメージの実際の利用例を探す: [GitHub 検索](https://github.com/search?q=%2F%5EFROM+smartentry%2F+path%3A**%2FDockerfile)

## メンテナンス注記: CI ヘルパー

リポジトリメンテナー向けに、小さな Python ヘルパー（`smartentry-build`）が CI での差分マルチアーキテクチャビルドをオーケストレーションします。`.github/workflows/build.yml` で定義された GitHub Action から使用されます。`smartentry.sh` のエンドユーザーはこのヘルパーを必要としません。

## ライセンス

MIT ライセンス。`LICENSE` を参照してください。
