<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/static-images/mobilerun-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="./assets/static-images/mobilerun.png">
  <img src="./assets/static-images/mobilerun.png" width="560" alt="Mobilerun">
</picture>

<h3>Android・iOS 向け Computer Use：AI エージェントにスマートフォンを。</h3>

<p>
  ローカル端末およびクラウドフォン向けのオープンソースモバイルエージェントフレームワーク。<br>
  自然言語で目標を与えるだけで、AI エージェントがあらゆるアプリを操作し、テスト・アカウント登録・データ収集を自動化します。<br>
  チャットから Android / iOS 向け MCP サーバーを利用することも、Python で 1 タップずつスクリプト化することもできます。
</p>

[![GitHub stars](https://img.shields.io/github/stars/droidrun/mobilerun?style=social)](https://github.com/droidrun/mobilerun/stargazers)
[![mobilerun.ai](https://img.shields.io/badge/mobilerun.ai-white)](https://mobilerun.ai)
[![Twitter Follow](https://img.shields.io/twitter/follow/mobilerun_ai?style=social)](https://x.com/mobilerun_ai)
[![Discord](https://img.shields.io/discord/1360219330318696488?color=white&label=Discord&logo=discord&logoColor=white)](https://discord.gg/ZZbKEZZkwK)
[![Telegram Support](https://img.shields.io/badge/Telegram-Support-26A5E4?logo=telegram&logoColor=white)](https://t.me/+_r43WkbbyiA1OGUy)
[![Benchmark](https://img.shields.io/badge/Benchmark-91.4﹪-white)](https://mobilerun.ai/benchmark)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/droidrun/mobilerun) | 
[Español](https://zdoc.app/es/droidrun/mobilerun) | 
[Français](https://zdoc.app/fr/droidrun/mobilerun) | 
[日本語](https://zdoc.app/ja/droidrun/mobilerun) | 
[한국어](https://zdoc.app/ko/droidrun/mobilerun) | 
[Português](https://zdoc.app/pt/droidrun/mobilerun) | 
[Русский](https://zdoc.app/ru/droidrun/mobilerun) | 
[中文](https://zdoc.app/zh/droidrun/mobilerun)

[MCP](#mcp-server-for-android-and-ios) · [端末を接続](#connect-a-phone) · [機能](#features) · [サンプル](#examples) · [Mobilerun を拡張](#extend-mobilerun) · [ドキュメント](https://docs.mobilerun.ai)

<img src="./assets/static-images/mobilerun-demo.gif" alt="スマートフォンの画面上で自然言語の指示に従って操作する AI モバイルエージェント" width="320">

</div>

## モバイル操作エージェントにできること

Mobilerun は、ローカルまたはクラウド上の実機 Android スマートフォンおよび iPhone を制御するためのオープンソースフレームワークであり、AI エージェント向けにゼロから設計されています。モバイル操作エージェントに自然言語で目標を渡すと、アプリを開き、画面を読み取り、次にどこをタップして何を入力するかを自律的に判断します。[ショッピングカートのテスト](#mobile-qa-with-a-cloud-agent)や、[API のないアプリからのデータ収集](#mobile-scraping-check-prices-by-country)も可能です。同じデバイス API は LLM なしでも動作するため、タップや文字入力を直接スクリプト化したり、成功した実行を[マクロ](#macros)として保存して再生したりできます。

まずは [1 台のスマートフォン](#connect-a-phone) から始め、必要に応じて多数の端末フリートへ同じワークフローをスケールできます。各クラウドフォンには固有のアイデンティティを持たせられます。

- [電話番号](#phone-numbers)と[メールボックス](#mailboxes)により、エージェントが認証コードを受け取って[サインアップを完了](#sign-up-with-a-fresh-phone-number)できます。
- [保存済み認証情報](#credential-vault)により、ホスト型エージェントはプロンプトにパスワードを含めずに再ログインできます。
- [プロキシ](#proxies)により、指定した地域の IP アドレスを端末に割り当て、同じアプリの価格を国別に比較できます。

## インストール

```bash
pip install mobilerun
```

Python 3.11〜3.13 が必要です。uv プロジェクトでは `uv add mobilerun` を使用します。

スマートフォン上でローカル AI エージェントを実行するには、[`mobilerun-agents` アドオン](#agent-tasks)をインストールしてください。これにより `mobilerun agent run`（旧 `mobilerun run`）が利用可能になります。

## Android・iOS 向け MCP サーバー

ホスト型 MCP サーバー経由で Claude からスマートフォンにアクセスできるようにします。以下のコマンドで Claude Code を設定し、サインイン手順を表示します。

```bash
mobilerun mcp install --agent claude-code
```

あとはエージェントに *「スマホの設定を開いてダークモードをオンにして」* と依頼するだけです。

| クライアント | セットアップ |
| --- | --- |
| Claude Code | `mobilerun mcp install --agent claude-code` |
| Codex | Codex から Android または iPhone を操作するには、`mobilerun mcp install --agent codex` を実行し、続けて `codex mcp login mobilerun` を実行します。ChatGPT プラグインも Codex で動作します。 |
| Cursor | `mobilerun mcp install --agent cursor`、または Cursor Directory の [Mobilerun プラグイン](https://cursor.directory/plugins/mobilerun) |
| OpenCode | `mobilerun mcp install --agent opencode` |
| ChatGPT | Mobilerun プラグインで [ChatGPT にスマートフォンへのアクセスを付与](https://chatgpt.com/plugins/plugin_asdk_app_6af1abbe3dcc81919b76acb7300887db)します。 |

1 つのプロジェクトのみにインストールする場合は `--project` を付与します。サーバーは [Mobilerun Cloud](https://cloud.mobilerun.ai) 上でスマートフォンを稼働させます。端末および AI の利用分は、まずプラン付属クレジットが消費され、その後プリペイドクレジットと許可された従量超過課金が適用されます。詳細は [MCP セットアップ](mobilerun/mcp/README.md)を参照してください。

### モバイル操作向けエージェントスキル

Claude Code、Codex、OpenCode、または Cursor に Mobilerun 用のエージェントスキルをインストールします。

```bash
mobilerun skills install --all --agent claude-code
```

エディタから直接モバイル操作を行う場合は、[mobile harness](https://github.com/droidrun/mobile-harness) を参照してください。詳細は [skills](mobilerun/skills/README.md) にあります。

## 端末を接続

ローカルでの Android 自動化には、実機を接続するか Android エミュレータを起動します。iPhone の自動化には、USB で iPhone を接続するかクラウド端末を使用します。以降のサンプルではクラウドフォンを使用します。

### ローカル端末

Android エミュレータを起動します。初回実行時は、`mobilerun device setup emulator-5554` によりエージェントが画面ラベルを読み取るための Portal がインストールされます。Settings アイコンが表示されている状態で以下を実行します。

```python
from mobilerun_core import Mobilerun

phone = Mobilerun().connect("emulator-5554")   # -> Device wrapping AsyncAdbAndroidDevice
phone.tap_text("Settings")
```

### 手持ちの端末を接続

**USB 経由の Android。** USB デバッグを有効にして端末を接続し、デバッグ許可プロンプトを承認します。`mobilerun device list` でシリアル番号を確認し、`SERIAL` をその値に置き換えてください。画面ラベルの取得には一度だけ `mobilerun device setup SERIAL` を実行します。

```python
phone = Mobilerun().connect("SERIAL")
```

**Wi-Fi（ADB）経由の Android。** 端末でワイヤレスデバッグを有効にします。初回ペアリングでは **ペア設定コードによるデバイスのペア設定** を選び、ADB のプロンプトにコードを入力します。その後、ワイヤレスデバッグのメイン画面に表示されるアドレスで接続します（ポート番号はペアリング用ポートとは異なります）。

```bash
adb pair HOST:PAIRING_PORT
mobilerun device set-default HOST:PORT
```

**Portal HTTP 経由の Android。** Android Portal アプリで HTTP サーバーを有効にします。信頼できるネットワーク上で、端末のアドレスと Portal のメイン画面に表示される必須トークンを指定します。

```python
phone = Mobilerun().connect(url="http://PHONE_IP:8080", platform="android", token=portal_token)
```

**iOS Portal 経由の iPhone。** iPhone を USB で接続し、`mobilerun-ios --local UDID` で [mobilerun-ios](https://github.com/droidrun/mobilerun-ios-releases) を起動して、以下のローカルエンドポイントに接続します。Portal を実行している iOS Simulator の場合は、ポート `6643` を使用してください。

```python
phone = Mobilerun().connect(url="http://localhost:8080", platform="ios")
```

### AI エージェント向けクラウドフォン

AI エージェント用のクラウドフォンを 1 台から始め、デバイスファームを自前で運用することなく必要に応じて台数を追加できます。

**1. サインイン**

```bash
mobilerun account login
```

**2. クラウドフォンを作成**

```bash
mobilerun proxy create --country US --type residential                     # prints PROXY_ID
mobilerun device cloud create --name demo --plan minute --proxy PROXY_ID   # prints DEVICE_ID
```

新規作成する代わりに既存の Connect プロキシ ID を再利用することもできます。利用可能なプロキシは `mobilerun proxy list` で確認できます。クラウドフォンの作成には、カスタムプロキシ URL ではなく Connect プロキシ ID が必要です。

追加の端末が必要なたびに `create` を実行すれば、デバイスフリートを構築できます。

端末稼働時間およびレジデンシャル通信量は、まず付属枠が消費され、その後プリペイド残高と許可された従量超過課金が使用されます。

**3. 端末へ接続**

[`MOBILERUN_API_KEY`](https://docs.mobilerun.ai/api-keys) を設定し、ID を指定して接続します。利用可能な操作は端末およびバックエンドによって異なります。

```python
from mobilerun_core import Mobilerun

with Mobilerun() as run:
    phone = run.connect("DEVICE_ID")
    phone.tap_text("Settings")
```

複数台を操作する場合は、各 ID に接続します。

```python
with Mobilerun() as run:
    for device_id in ["DEVICE_1", "DEVICE_2", "DEVICE_3"]:
        run.connect(device_id).tap_text("Settings")
```

CLI でも同じ ID を指定できます：`mobilerun device input tap 100 200 DEVICE_ID`。

**4. 停止または削除**

| 目的 | コマンド |
| --- | --- |
| Cloud Android を停止してデータを保持する | `mobilerun device cloud stop DEVICE_ID` |
| 端末とデータを完全に削除する | `mobilerun device cloud terminate DEVICE_ID` |

詳細は[クラウドデバイスガイド](https://docs.mobilerun.ai/cloud-devices)を参照してください。
端末を削除した後、このサンプル用に新規作成したプロキシが不要になった場合のみ `mobilerun proxy release PROXY_ID` で解放してください。再利用したプロキシは決して解放しないでください。

## 機能

以下のサンプルは接続済みのクラウドフォンを使用し、`DEVICE` はそのクラウドフォン ID を表します。機能は端末やバックエンドによって異なり、Android 固有のサンプルにはその旨を明記しています。

| 機能 | 概要 |
| --- | --- |
| [操作（Control）](#control) | タップ、入力、スクロール、アプリ起動、スクリーンショット取得、画面読み取り。 |
| [記録（Recordings）](#recordings) | 実行中の全操作を操作前後のスクリーンショット付きで保存。 |
| [マクロ（Macros）](#macros) | 記録した操作を LLM なしで再生。 |
| [認証情報（Credentials）](#credentials) | 保存済みパスワードを名前指定で入力し、スクリプトに秘密情報を含めない。 |
| [マスキング（Masking）](#masking) | 画面ビューや記録内の保存済みシークレットを隠蔽。 |
| [エージェントタスク](#agent-tasks) | ローカルまたはホスト型エージェントが自然言語の目標を達成。 |
| [電話番号](#phone-numbers)・[メールボックス](#mailboxes) | 認証コードを受信。 |
| [プロキシ](#proxies) | クラウドフォンに任意の国の IP アドレスを付与。 |
| [Webhooks](#webhooks) | タスク結果をバックエンドへ送信。 |
| [ワークスペース](#workspace) | クラウドフォン向けにアプリやファイルを事前配置。 |
| [認証情報ボールト](#credential-vault) | パスワードを露出させずにホスト型エージェントへサインインを実行させる。 |

### 操作（Control）

以下の設定アプリパッケージ名は Android 固有です。

```python
phone.start_app("com.android.settings")
phone.tap_text("Network")
phone.type("hello")
phone.scroll("down")
phone.key("back")
image = phone.screenshot()
```

すべての操作は CLI コマンドとしても実行できます。

```bash
mobilerun device app start com.android.settings DEVICE
mobilerun device input type "hello" DEVICE
mobilerun device screen screenshot DEVICE
mobilerun device screen ui DEVICE
```

`tap_text` は表示されているラベルから要素を探索するため、画面サイズが変わってもスクリプトが動作し続けます。全一覧は [SDK リファレンス](https://docs.mobilerun.ai/framework/sdk/reference)および [CLI ガイド](mobilerun/cli/README.md)を参照してください。

> [!NOTE]
> 記録、マクロ、認証情報、マスキングでは非同期 API を使用します。以下のサンプルはトップレベル `await` を使用しているため、ノートブックまたは `python -m asyncio` で実行してください。`phone` を使用するコード断片では、後述のホスト型リソースの例のように `async with` で非同期接続を開いた状態にしてください。

### 記録（Recordings）

デバイス操作を一度記録して再利用可能な[マクロ](#macros)を作成できます。レコーダーは接続済みの `phone` ハンドル経由で行われた操作を記録します。

```python
from mobilerun_core import AsyncMobilerun
from mobilerun.core.runs import ScreenRecording

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE")
    async with ScreenRecording(phone) as recorded:
        await phone.start_app("com.android.settings")  # Android
        recorded.finish("succeeded")
    print(recorded.run_dir)
```

`ScreenRecording` は各操作とその前後の画面を保存します。`ActionRecording` は操作のみを保存します。詳細は [runs](mobilerun/core/runs/README.md) を参照してください。

### マクロ（Macros）

記録をマクロに変換します。

```python
from mobilerun.macro import build_macro

build_macro(recorded.run_dir / "steps.jsonl", "open-settings")
```

端末を開始画面に戻してから再生します。LLM もトークンも不要です。

```bash
mobilerun macro replay open-settings DEVICE
```

再生や共有の前に記録された操作内容を確認してください。詳細は [macros](mobilerun/macro/README.md) を参照してください。

### 認証情報（Credentials）

ログイン情報を[プライベートの `credentials.yaml`](mobilerun/core/credentials/README.md) に保存し、パスワード欄にフォーカスを合わせてから名前指定で入力します。core 2.0 では `type_secret` に Android Portal バックエンドが必要であり、すべての端末でサポートされているわけではありません。

```python
from mobilerun.core.credentials import FileCredentials

vault = FileCredentials("credentials.yaml", device=phone)
await vault.type_secret("login")
```

アプリのログインには、ローカルのプライベート YAML/JSON ファイル用の `FileCredentials`（POSIX では `chmod 600`）、または `MOBILERUN_SECRET_` プレフィックス付き環境変数用の `EnvCredentials` を使用します。ホスト型エージェントタスクには [CloudCredentials](#credential-vault) を使用してください。ホスト型エージェントはローカルファイルや環境変数の値ではなくボールト参照のみを受け取ります。これらのアプリ認証情報はプロキシ認証とは別個に管理されます。

### マスキング（Masking）

ボールトを画面ビューまたは記録へ渡し、`mask=True` を設定します。保存済みシークレットおよびパスワード欄が画面テキスト内で置換され、スクリーンショット上でも黒塗りされます。

```python
from mobilerun.core.credentials import FileCredentials
from mobilerun.core.screen import ScreenProvider

vault = FileCredentials("credentials.yaml", device=phone)
screen = ScreenProvider(phone, extensions=[vault], mask=True)
snapshot = await screen.observe(screenshot=True)
```

マスキングはオプトイン機能であり[制限事項](mobilerun/core/credentials/README.md#limits)があります。`phone.screenshot()` は常に未加工の画面を返します。

ローカルエージェントアドオンには Mobilerun Cloud アカウントは不要ですが、ホスト型タスクとクラウドリソースには必要です。付属枠が優先的に使用され、有料レンタルには決済手続きが必要で、利用状況に応じて許可された超過料金が発生する場合があります。`phone` を使用する Python スニペットは接続済みの非同期端末を前提としています。エラー時にも確実にハンドルを閉じるため、非同期コンテキスト内で実行してください。

```python
from mobilerun_core import AsyncMobilerun

async with AsyncMobilerun() as run:
    phone = await run.connect("DEVICE_ID")
    # Run async phone examples here.
```

### エージェントタスク

#### ローカルエージェント

ローカル LLM エージェントは `mobilerun-agents` アドオン（`pip install mobilerun-agents`）に含まれています。`mobilerun agent run "goal"`（旧 `mobilerun run`）を提供します。Claude や GPT などの最先端モデルが端末を直接オペレーターとして操作する機能も近日対応予定です。

#### ホスト型エージェント

期待する結果を記述するだけで、AI エージェントに Android スマートフォンや iPhone を操作させられます。ホスト型エージェントが各画面を順に処理します。

```bash
mobilerun task run "Open Settings and turn on dark mode" --device DEVICE_ID
mobilerun task list --status running --json
mobilerun task trajectory TASK_ID
```

```python
from mobilerun.core.operator.cloud import CloudAgentOperator

agent = CloudAgentOperator()
result = await agent.do(phone, "Open Settings and turn on dark mode")
print(result.success, result.answer)

await agent.expect(phone, "Dark mode is on")
```

`task trajectory` はエージェントが実行した全ステップを表示します。`expect` は条件が満たされない場合に例外を送出します。詳細は [operators](mobilerun/core/operator/README.md) を参照してください。

`--model` で[タスクモデル](https://docs.mobilerun.ai/tasks#model-selection)（例：`--model mobilerun/mobile-agent-fast`）を選択できます。画面上の画像を解釈する必要があるタスクには `--vision` を追加します。タスクを定期実行するには、[Cloud routine](https://docs.mobilerun.ai/routines) のステップとして追加します。エージェントステップは実行ごとにモデルを使用しますが、[マクロ再生](#macros)はモデルなしで記録済み操作を繰り返します。

### 電話番号

```bash
mobilerun number create --country US
mobilerun number code NUMBER_ID
mobilerun number release NUMBER_ID  # only a number created for this example
```

```python
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    print(number.phone_number)
    code = await number.wait_for_code()
# The owned number is released on exit.
```

| オプション | Python / CLI | 動作 |
| --- | --- | --- |
| 付属枠を優先 | `billing_preference="included"` / `--plan included` | 付属クォータを先に使用し、超過後にレンタル。 |
| 付属枠のみ | `billing_preference="included_only"` / `--plan included_only` | 付属クォータのみ使用し、レンタルしない。 |
| レンタル | `billing_preference="rent"` / `--plan rent` | 常にレンタルする。 |
| 既存 ID | `CloudPhoneNumber("NUMBER_ID")` / `number status NUMBER_ID` | 既存の番号を再利用する（終了時に解放されない）。 |

指定を省略するとサーバーのデフォルト設定が使用されます。電話番号はテレフォニー機能を備えたクラウドフォンのみに紐付け可能です。

詳細は [numbers](mobilerun/core/phone_number/README.md) を参照してください。

### メールボックス

```bash
mobilerun mailbox create
mobilerun mailbox code MAILBOX_ID
mobilerun mailbox release MAILBOX_ID  # only a mailbox created for this example
```

```python
from mobilerun.core.mailbox import CloudMailbox

async with CloudMailbox() as mailbox:
    print(mailbox.address)
    code = await mailbox.wait_for_code()
# The owned mailbox is released on exit.
```

| オプション | Python / CLI | 動作 |
| --- | --- | --- |
| 付属枠を優先 | `billing_preference="included"` / `--plan included` | 付属クォータを先に使用し、超過後にレンタル。 |
| 付属枠のみ | `billing_preference="included_only"` / `--plan included_only` | 付属クォータのみ使用し、レンタルしない。 |
| レンタル | `billing_preference="rent"` / `--plan rent` | 常にレンタルする。 |
| 既存 ID | `CloudMailbox("MAILBOX_ID")` / `mailbox status MAILBOX_ID` | 既存のメールボックスを再利用する（終了時に解放されない）。 |

指定を省略するとサーバーのデフォルト設定が使用されます。

詳細は [mailboxes](mobilerun/core/mailbox/README.md) を参照してください。

> [!NOTE]
> 付属クォータ外の電話番号やメールボックスには支払いが必要です。`checkout="browser"` を渡すとチェックアウトページを開いて完了を待機します。指定しない場合、作成時に `PaymentRequired` が送出されます。

### プロキシ

```bash
mobilerun proxy create --country US --type residential
mobilerun proxy bind PROXY_ID DEVICE_ID
# After use, release only the proxy created above, not a reused proxy:
mobilerun proxy release PROXY_ID
```

Python から標準レジデンシャルプロキシを作成します。返される Connect ID はクラウドフォン作成時に使用できます。

```python
from mobilerun.core.proxy import CloudRotatingProxy

proxy = await CloudRotatingProxy(country="US")
print(proxy.id)
# Use the proxy while it is needed.
```

| オプション | 作成方法 | 動作対象 |
| --- | --- | --- |
| 標準レジデンシャル | `await CloudRotatingProxy(country="US")` / `proxy create --type residential` | クラウドフォン、クラウドフォン作成 |
| 専用レジデンシャル | `await CloudFixedProxy(country="US")` / `proxy create --type dedicated_residential` | クラウドフォン、クラウドフォン作成 |
| モバイル | `proxy create --type mobile` | クラウドフォン、クラウドフォン作成 |
| 既存 Connect ID | `CloudRotatingProxy("PROXY_ID")` / `proxy bind PROXY_ID DEVICE_ID` | クラウドフォン、クラウドフォン作成 |
| カスタム SOCKS5 | `CloudSocks5Proxy.from_url(...)` | クラウドフォン |
| カスタム HTTP | `await phone.set_proxy(HttpProxy(...))` | ローカル Android ADB |

詳細は [proxies](mobilerun/core/proxy/README.md) を参照してください。

### Webhooks

HTTPS エンドポイントを登録し、署名付きのテスト配信を送信します。

```bash
mobilerun webhook register https://receiver.example/results
mobilerun webhook ping ENDPOINT_ID
```

```python
from mobilerun.core.webhooks import DEFAULT_WEBHOOK_EVENT, CloudWebhooks

hooks = CloudWebhooks()
registration = await hooks.register(
    "https://receiver.example/results", event_types=[DEFAULT_WEBHOOK_EVENT]
)
delivered, http_status = await hooks.ping(registration.endpoint.id)
```

1 回限り表示される署名シークレット（`registration.secret`）を安全に保管してください。詳細は [webhooks](mobilerun/core/webhooks/README.md) を参照してください。

### ワークスペース

アプリやファイルを一度アップロードしておけば、複数のクラウドフォン間で利用できます。以下の APK と `/sdcard` の配置先は Android 固有です。

```bash
mobilerun workspace apps upload app.apk
mobilerun workspace files upload photo.jpg
```

```python
from mobilerun import Workspace

workspace = Workspace()
file = await workspace.upload_file("photo.jpg")
await workspace.push_file(file, phone, "/sdcard/Download/photo.jpg")
```

詳細は [workspace](mobilerun/core/WORKSPACE.md) を参照してください。

### 認証情報ボールト

ログイン情報をクラウドボールトに保存します。ホスト型エージェントには参照のみが渡され、実際の値が渡されることはありません。

```bash
mobilerun credentials save com.example.shop login
```

```python
from mobilerun.core.credentials import CloudCredentials
from mobilerun.core.operator.cloud import CloudAgentOperator

vault = CloudCredentials()
agent = CloudAgentOperator(extensions=[vault])
await agent.do(phone, "Sign in to the Shop app")
```

| ソース | クラス / CLI | 対応範囲 | 使い分け |
| --- | --- | --- | --- |
| クラウドボールト | `CloudCredentials` / `credentials save` | ホスト型クラウドタスク、Android Portal 経由のローカル入力 | マネージドなボールト参照。 |
| プライベートローカルファイル | `FileCredentials` / `credentials save --local` | Android Portal 経由のローカル入力 | プライベートファイルに保存された認証情報。 |
| 環境変数 | `EnvCredentials` / `MOBILERUN_SECRET_` 変数 | Android Portal 経由のローカル入力 | 環境変数から提供される認証情報。 |

詳細は [credentials](mobilerun/core/credentials/README.md) を参照してください。

## サンプル

Python スニペットはトップレベル `await` を使用しています。特に断りのない限り、`phone` は接続済みの非同期クラウド接続であり、[ホスト型リソース](#agent-tasks)と同様にクローズされます。

### クラウドエージェントによるモバイル QA

実機でのモバイルアプリテストでは、ユーザーフローと期待する結果を AI エージェントに渡します。この E2E テストの例では、Android 向け AI エージェントがサインインして T シャツをカートに追加し、カート内に 1 点入っていることを検証します。

```bash
mobilerun workspace apps upload app.apk  # prints the workspace App ID
mobilerun device app install --app-id APP_ID --device DEVICE_ID
mobilerun task run "Open Shop, sign in, add a T-shirt to the cart" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun workspace apps remove APP_ID  # remove only the app uploaded above
```

```python
from mobilerun import Workspace
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator

async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.install_app") as run:
    phone = await run.connect("DEVICE_ID")
    app = await Workspace().upload_app("app.apk")
    await phone.install_app(app.identity)
    agent = CloudAgentOperator()
    result = await agent.do(phone, "Open Shop, sign in, add a T-shirt to the cart")
    print(result.success)
    await agent.expect(phone, "The cart shows 1 item")
```

タスクとストレージは付属枠が優先的に消費され、続いてプリペイド AI クレジットおよび許可された超過課金が適用されます。不要になったアップロード済みアプリは削除してください。

### モバイルスクレイピング：国別の価格を確認

モバイルスクレイピングにより、API を提供していないアプリからデータを収集できます。ここでは AI モバイルエージェントがドイツのストアフロントから価格を読み取り、商品名・価格・通貨を個別のフィールドとして返します。

```bash
mobilerun proxy create --country DE --type residential
mobilerun device cloud create --country DE --plan minute --proxy PROXY_ID
mobilerun task run "Find the price of a T-shirt on Amazon Germany" --device DEVICE_ID
mobilerun task trajectory TASK_ID
mobilerun device cloud terminate DEVICE_ID
mobilerun proxy release PROXY_ID
```

```python
from pydantic import BaseModel
from mobilerun_core import AsyncMobilerun
from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.proxy import CloudRotatingProxy

class Price(BaseModel):
    product: str
    price: str
    currency: str

proxy = await CloudRotatingProxy(country="DE")
async with AsyncMobilerun(hitl_gate=lambda action, args: action == "device.create_cloud") as run:
    phone = await run.create_cloud(country="DE", plan="minute", proxy=proxy.as_device_proxy())
    result = await CloudAgentOperator().do(phone, "Find the price of a T-shirt on Amazon Germany", output=Price)
    print(result.output)
# The owned phone is terminated on exit.
```

端末稼働時間、レジデンシャル通信量、AI 利用分は付属枠が優先的に消費され、続いてプリペイド残高および許可された超過課金が適用されます。

### 新しい電話番号でのサインアップ

SMS 認証コードを受信し、エージェントに入力させます。

```bash
mobilerun number create --country US
```

サインアップタスクを実行する**前に**、別のターミナルでコード受信待機を開始します。

```bash
mobilerun number code NUMBER_ID
```

最初のターミナルに戻ってサインアップを実行し、2 つ目のターミナルに表示されたコードを入力します。

```bash
mobilerun task run "Sign up in the Shop app with +1... and stop at the code screen" --device DEVICE_ID
mobilerun task run "Enter the code CODE" --device DEVICE_ID
mobilerun number release NUMBER_ID
```

```python
from datetime import datetime, timezone

from mobilerun.core.operator.cloud import CloudAgentOperator
from mobilerun.core.phone_number import CloudPhoneNumber

async with CloudPhoneNumber(country="US") as number:
    agent = CloudAgentOperator()
    since = datetime.now(timezone.utc)
    await agent.do(phone, f"Sign up in the Shop app with {number.phone_number} and stop at the code screen")
    code = await number.wait_for_code(after=since)
    await agent.do(phone, f"Enter the code {code}")
```

電話番号は付属枠を優先使用するか有料チェックアウトが必要になります。タスクは付属 AI クレジット、続いてプリペイドクレジットと許可された超過課金を使用します。SMS コードを読み取るために端末への紐付けは不要です。

### プロンプトだけでエージェントができること

動画を選択すると詳しいデモを視聴できます。

**宿泊先の予約**

[![スマートフォン上で宿泊先を検索するモバイル操作エージェント](assets/static-images/demo-apartment-search.gif)](https://youtu.be/VUpCyq1PSXw)

**トレンドコンテンツの発見**

[![トレンドコンテンツを検索する Mobilerun](assets/static-images/demo-reddit-trends.gif)](https://youtu.be/7V8S2f8PnkQ)

**Google Maps からビジネスリードを生成**

[![クラウドデバイス上の Google Maps でビジネスリードを生成する Mobilerun](assets/static-images/google-maps.gif)](https://www.youtube.com/watch?v=CaL71WorysA)

## Mobilerun を拡張

Mobilerun は差し替えや拡張が可能な小さなパーツで構成されています。

### ツールを追加

拡張機能はクラスとして定義します。`@function` を付けたすべてのメソッドは、オペレーターが呼び出せてマクロでも再生可能なツールになります。

```python
from mobilerun.core.extensions import Extension, function

class Orders(Extension):
    default_name = "orders"

    @function
    async def status(self, order_id: str) -> str:
        """Return the shipping status of an order."""
        return "shipped"
```

詳細は [extensions](mobilerun/core/extensions/README.md#build-and-record-an-extension) を参照してください。

### オペレーターを作成

オペレーターは端末上でタスクをどのように実行するかを定義します。`_execute` を実装すると、呼び出し側は `await TapOperator().do(phone, "tap")` のように利用できます。

```python
from mobilerun.core.operator import Operator
from mobilerun.models.results import ExecutionResult

class TapOperator(Operator):
    async def _execute(self, device, instruction, *, output=None, max_steps=None, timeout=None):
        await device.tap(10, 20)
        return ExecutionResult(success=True, answer=instruction, device=device.info().device_id)
```

詳細は [operators](mobilerun/core/operator/README.md#build-your-own-operator) を参照してください。

### CLI コマンドを公開

プラグインの `pyproject.toml` に [Click](https://click.palletsprojects.com) コマンドをエントリーポイントとして登録します。

```toml
[project.entry-points."mobilerun.cli"]
hello = "example_plugin.cli:hello"
```

```python
# example_plugin/cli.py
import click

PLUGIN_API_VERSION = 1

@click.command()
def hello():
    click.echo("Hello from a plugin")
```

これで `mobilerun hello` を実行すると挨拶が表示されます。詳細は [plugins](mobilerun/addons/README.md#write-a-plugin) を参照してください。

## 設定

設定は環境変数で行います。シェルまたは CI 環境で設定してください。

| 変数 | 効果 | デフォルト |
| --- | --- | --- |
| `MOBILERUN_API_KEY` | Python および CI 用のクラウド API キー。 | 保存済みログイン |
| `MOBILERUN_LOG_LEVEL` | `quiet`、`normal`、`verbose`、または `debug`。 | `normal` |
| `MOBILERUN_USER_CONFIG_DIR` | 設定、認証情報、記録、マクロを保存するフォルダ。 | ユーザー設定フォルダ |
| `MOBILERUN_CONFIG` | 別の `config.yaml` へのパス。 | 設定フォルダ内の `config.yaml` |
| `MOBILERUN_RUNS_DIR` | 記録の保存先。 | 設定フォルダ内の `runs` |
| `MOBILERUN_MACRO_DIRECTORY` | マクロの保存先。 | 設定フォルダ内の `macros` |
| `MOBILERUN_MACRO_DELAY` | マクロ再生時の操作間隔（秒）。 | `1.0` |
| `MOBILERUN_CREDENTIALS_FILE` | ローカル認証情報ファイル。 | 設定フォルダ内の `credentials.yaml` |
| `MOBILERUN_CLOUD_TASK_TIMEOUT_SECONDS` | クラウドタスクの待機タイムアウト時間。 | `1800` |

`DEVICE` 引数を省略したい場合は、デフォルト端末を保存します。

```bash
mobilerun device set-default DEVICE
```

フレームワーク自体はテレメトリイベントを一切送信しません。詳細は[設定](mobilerun/config/README.md)、[マクロ設定](mobilerun/macro/README.md)、[テレメトリ](mobilerun/telemetry/README.md)を参照してください。

## よくある質問

- **実機のスマートフォンは必要ですか？** いいえ。[ローカルの Android エミュレータ](#local-phone)または[AI エージェント向けクラウドフォン](#cloud-phone-for-ai-agents)から始められます。
- **Android と iOS で Computer Use の動作は同じですか？** 両プラットフォームとも同じデバイスインターフェースを使用しますが、対応する操作は異なります。実機の iPhone を利用する場合は、[手持ちの端末を接続](#connect-your-own-phone)するか専用のクラウドハードウェアを選択してください。
- **チャットアシスタントを Android・iOS の Computer Use エージェントとして使うには？** [MCP 経由で接続](#mcp-server-for-android-and-ios)すると、LLM がプロンプトから Android スマートフォンや iPhone を操作できるようになります。
- **エージェントはどこで実行されますか？** [エージェントアドオン](#agent-tasks)はローカルで実行されます。ホスト型タスクは Mobilerun Cloud 上で実行され、クラウドアカウントが必要です。
- **無料ですか？** フレームワークは [MIT ライセンス](#license)です。ローカル端末スクリプトにはモデルもクラウドキーも不要です。クラウドフォンとホスト型タスクは付属クレジットが先に使用され、その後プリペイドクレジットと許可された超過課金が適用されます。

## ドキュメント

| ガイド | リファレンス |
| --- | --- |
| [フレームワーク クイックスタート](https://docs.mobilerun.ai/framework/quickstart) | [SDK リファレンス](https://docs.mobilerun.ai/framework/sdk/reference) |
| [クラウド クイックスタート](https://docs.mobilerun.ai/quickstart) | [CLI ガイド](mobilerun/cli/README.md) |
| [デバイスセットアップ](https://docs.mobilerun.ai/framework/guides/device-setup) | [パッケージマップ](mobilerun/README.md) · [変更履歴](CHANGELOG.md) |

## フィードバックとコミュニティ

どのモバイルワークフローがうまく動いたか、何が障壁になったかなど、フィードバックを大歓迎しています。バグ報告や機能提案は [GitHub Issues](https://github.com/droidrun/mobilerun/issues) へ、ディスカッションは [Discord](https://discord.gg/ZZbKEZZkwK)、[Telegram](https://t.me/+_r43WkbbyiA1OGUy)、または [X](https://x.com/mobilerun_ai) にぜひご参加ください。

## コントリビューション

開発環境のセットアップ、テスト、セキュリティチェック（`bandit -r mobilerun`、`safety scan`）については [CONTRIBUTING.md](CONTRIBUTING.md) を参照してください。

## ライセンス

Mobilerun は [MIT License](LICENSE) の下で公開されています。
