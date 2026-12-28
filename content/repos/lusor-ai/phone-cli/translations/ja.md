# phone-cli

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="License: MIT"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="phone-cli MCP server"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>

<p align="center">
  <a href="#quick-start">クイックスタート</a> · <a href="#platform-support">対応プラットフォーム</a> · <a href="#1-prompt-agent-setup">1プロンプト設定</a> · <a href="#mcp-server-setup">MCP（ワンクリック）</a> · <a href="#commands">コマンド</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
[English](https://zdoc.app/en/lusor-ai/phone-cli) | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[中文](https://zdoc.app/zh/lusor-ai/phone-cli)

![phone-cli：実機の iPhone と Android を操作。Xcode 不要、キー不要。](.github/assets/phone-cli-hero.jpg)

エージェントからあらゆるスマートフォンを操作できます。

`phone-cli` は、実機の iPhone、Android 端末、エミュレーター、およびオプションのクラウド端末に対応した単一のコマンドラインツール兼 stdio MCP サーバーをコーディングエージェントに提供します。ローカルモードは手元のマシン上で直接動作し、Lusor アカウント、モデルの API キー、テレメトリはいずれも不要です。

## クイックスタート

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

グローバルインストールせずに `npx -y phone-cli devices` で実行することもできます。グローバルインストールを行うと、`phone` バイナリと `phone-cli` エイリアスの両方が利用可能になります。

`v0.6.0` では、macOS（`arm64`、`x64`）および Linux（`x64`）向けにビルド済みの npm および GitHub Release バイナリが配布されています。Windows および Linux（`arm64`）では、Rust を用いてソースからビルドする必要があります（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。

## v0.6.0 の収録内容

npm および [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) で公開されている `phone-cli` `v0.6.0` には、全 20 個のフラットな CLI コマンド、`--format <compact|markdown|json>`（エイリアス `md`）、全 4 個の組み込みスキルファイル、全 16 個の MCP ツール名が収録されています。

- **Live View オーバーレイ、停止ボタン、`READ-ONLY` 修正（`v0.6.0`）。** `phone live` は、ブラウザーおよびローカル CLI/MCP の両操作に対して、ブラウザー側のみでアニメーション付きタップリング、方向付きスワイプ軌跡、上部アクションバナーを描画します（端末のスクリーンショットはクリーンなまま維持されます）。また、ワンクリックの `Stop` ボタン（`POST /stop`）を追加し、`READ-ONLY` バッジの表示不具合を修正しました。
- **マルチエージェント対応の `phone skill install` 自動検出（`v0.6.0`）。** `--agent` や `--target`/`--dir` を指定せずに `phone skill install` を実行すると、インストール済みのローカルエージェントルート（`.claude`、`.codex`、`.cursor`、`.gemini`、`.openclaw`、`.hermes`、`.pi/agent` または `.pi`、`.agents`）を自動検出し、4 つの同梱スキルファイル（`SKILL.md`、`onboarding.md`、`install.md`、`setup-prompt.md`）をまとめてインストールします。`--agent gemini` と `--dir` にも対応しています。
- **`adb` 経由の Android TV、Fire TV、Wear OS 対応（`v0.6.0`）。** `phone devices` および `phone doctor` 実行時に `formFactor` と `deviceOs` を自動検出し、`phone press` で TV の十字キー／メディアキーや Wear OS のクラウン／ステムキーに対応したほか、スナップショットに `[focused]` 状態バッジを追加しました。
- **ローカル `vphone-cli` 3.x 仮想 Apple デバイスドライバー（`v0.6.0`）。** フル SIP が有効で Xcode がない Apple Silicon Mac 上で、`~/.vphone/machines/*/vphone.sock` から実行中の `vphone-cli` 3.x VM を自動検出します。`--vphone-sock <path>` またはループバックの `--vphone-url http://127.0.0.1:<port>` による接続も可能です。
- **上流 `idevice 0.1.69` への更新と OS `File::try_lock()` による堅牢化（`v0.6.0`）。** ネイティブ iOS 27+ CoreDevice スタックを `idevice 0.1.69` にアップグレードし、デバイスエイリアス、WDA の状態、Live View イベントログを OS の `File::try_lock()` で保護しました。
- **Mac Xcode WDA の自動セットアップと起動。** `phone wda`（`setup`、`start`、`stop`、`status`）は、macOS 上で iOS 27 未満の iPhone（iOS 26 など）や起動済みの iOS/iPhone シミュレーター向けに WebDriverAgent を自動ビルド・署名・起動・転送します。純粋な Rust 製のインプロセス `usbmuxd` フォワーダーを使用し、`iproxy` への依存はありません。
- **実機名、エイリアス、スマート選択、CLI からの iPhone Wi-Fi 有効化。** `phone devices` は実際の iPhone 名、iOS バージョン、Android モデル名を表示します。`phone devices rename <id-or-name> <alias>`（エイリアス `name`、`--clear`、`unname`）はカスタムエイリアスを `~/.phone-cli/devices.json` に保存し、`-d <name-or-alias>` で参照できます。対象を指定しないコマンドは、利用可能な単一端末を自動選択します。`phone devices wifi`（およびペアリング済み USB iPhone でのベストエフォート自動有効化）により、Finder を使わずに iOS Wi-Fi lockdown アクセスを有効化できます。
- **スナップショットとスクリーンショットの同時取得。** `phone snapshot --screenshot [path] [--base64]` および `phone read --screenshot [path] [--base64]` は、1 回の呼び出しで UI ツリーと PNG スクリーンショットを同時に取得します（省略時はオーバーヘッドゼロ）。MCP の `phone_snapshot` / `phone_read` は `screenshot: true` 指定時にインライン `image` ブロックを返します。
- **基本操作、ブラウザー検査、アプリマップ、録画、MCP。** フラットな動詞コマンド（`devices`、`doctor`、`snapshot`/`tree`、`read [-i]`、`tap`、`type`、`swipe`、`scroll`、`press`、`open`、`screenshot`）、`phone browser`（エイリアス `phone cdp`、`phone browser call` および iOS 27+ WebKit Inspector `--cdp-compat` ブリッジを含む）、`phone map`、`phone walk`、`phone record`、`phone watch`、`phone mcp`（16 個のツール名：`tools/list` に並ぶ 15 個に加え、`phone_cdp` エイリアスを提供）を備えています。

## 対応プラットフォーム

`phone-cli` は、ネイティブ iOS 27+ アクセシビリティツリーと HID 入力、USB／Wi-Fi／エミュレーター経由の Android `adb` 操作、世代管理された `{ ref, seq }` スナップショット参照、組み込みのエージェントスキルと MCP、オプションの `--cloud` フラグを 1 つの CLI に統合しています。

| 対象 | 接続方式と OS | 画面読み取りと入力 | ブラウザー検査 | アカウントと料金 |
| --- | --- | --- | --- | --- |
| 実機 iPhone（iOS 27+） | USB、Wi-Fi、または Tailscale に単一の `phone` バイナリで直接対応（ペアリング済み USB iPhone での CLI 自動 Wi-Fi 有効化に対応）。`v0.6.0` では macOS（`arm64`、`x64`）および Linux（`x64`）向けビルド済みバイナリを提供。Windows および Linux（`arm64`）では Rust でソースからビルドします。Xcode、WebDriverAgent、Apple Developer 署名、別体の `phone-ios` バイナリは不要です。 | Mac の iPhone ミラーリング画面のキャプチャや Vision OCR に頼らず、iOS アクセシビリティツリーを直接読み取り、ネイティブ HID タッチ・キーボード入力を行います。 | Safari および WebView の WebKit Inspector（オプションの `--cdp-compat` ブリッジ付き）。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| 実機 iPhone（iOS 27 未満）および Xcode シミュレーター | Xcode が入った macOS で、`phone wda start`（または `phone wda start --simulator`）が iOS 27 未満の iPhone や起動済み iOS/iPhone シミュレーター向けに WebDriverAgent を自動ビルド・起動・インプロセス転送（`usbmuxd`、`iproxy` 不要）します。`--wda-url <url>` で隔離トンネル、USB `iproxy`、シミュレーター経由の外部 WebDriverAgent ランナーにも接続できます。 | iOS アクセシビリティツリーを読み取り、`{ ref, seq }` 参照、タップ、文字入力、スワイプ、スクロール、同時 `snapshot --screenshot` に対応します。 | ブラウザー／CDP 検査にはネイティブ iOS 27+ または Android を使用してください。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| ローカル `vphone-cli` 3.x 仮想 Apple デバイス | フル SIP が有効で Xcode がない Apple Silicon Mac 上で、`phone devices` が `~/.vphone/machines/*/vphone.sock`（および Launchpad ソケット）から実行中の `vphone-cli` 3.x VM を自動検出します。`--vphone-sock <path>` またはループバック `--vphone-url http://127.0.0.1:<port>`（`VPHONE_API_TOKEN`）でも接続可能です。 | ネイティブ iOS アクセシビリティツリー（`ui.tree`）を読み取り、世代管理された `{ ref, seq }` 参照、HID タッチ、Unicode 入力、ハードウェアキー、FrontBoard URL 起動、PNG スクリーンショットに対応します。 | ブラウザー／CDP 検査には実機 iOS 27+ または Android を使用してください。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| 実機 Android およびエミュレーター（スマホ、タブレット、Android TV、Fire TV、Wear OS） | USB `adb`、ワイヤレスデバッグまたは Wi-Fi 経由の `adb connect`、Android エミュレーター。`phone devices` と `phone doctor` 実行時に `formFactor` と `deviceOs`（`android`、`android-tv`、`fire-tv`、`wear-os`）を自動検出し、タップや操作経路での追加呼び出しはありません。`v0.6.0` では macOS（`arm64`、`x64`）および Linux（`x64`）向けビルド済みバイナリを提供。Windows および Linux（`arm64`）では Rust でソースからビルドします。 | Android UI アクセシビリティツリーを読み取り、`{ ref, seq }` 参照、十字キー操作向けの `[focused]` 状態バッジ、TV リモコンおよび Wear OS キー、ASCII／Unicode 入力に対応します。 | Chrome および WebView の CDP（`phone browser call` を含む）。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| オプション `--cloud` | `LUSOR_API_KEY` を使用し、ホストされた Lusor Cloud iPhone および Cloud Android に対して同じフラットな操作コマンドを実行します。 | 同じ操作コマンド、`{ ref, seq }` 参照、`phone mcp` ツールを用いて、実際の App Store／Play Store アプリによる無人実行、Linux からのアクセス、並列実行が可能です。 | `phone --cloud --device <id> browser ws`（または `cdp ws`）で Cloud Android の CDP WebSocket URL を取得できます（`tabs`、`eval`、`url`、`call` はローカル専用）。 | `--cloud` を指定した場合のみ、オプションの Lusor Cloud アカウントとクレジットが必要です。 |

ネイティブ iOS 27+ アクセシビリティツリーと HID 入力は単一の `phone` バイナリに直接組み込まれており、Xcode、WebDriverAgent、別体の `phone-ios` バイナリはいずれも不要です。`PHONE_IOS_DRIVER_BIN` は引き続きオプションの上書き設定として利用でき、`--wda-url <url>` は旧世代の iOS ランナーや Xcode シミュレーターに対応し、ローカルの `vphone-cli` 3.x VM は `vphone.sock` 経由で自動検出されます（`--vphone-sock` やループバック `--vphone-url` での直接指定も可能）。Carryseed は OCR 専用画面で暗号化された App Store アプリを扱えない独立したローカル Mac iOS ユーザーランドサンドボックスですが、`phone-cli` はネイティブアクセシビリティツリーと世代管理参照を備え、実機 iPhone、Xcode シミュレーター、ローカル `vphone-cli` 3.x VM、Android、`--cloud` を貫く単一の CLI 兼 MCP として機能します。

## 1プロンプトでのエージェント設定

以下のプロンプトを Claude Code、Codex、Cursor、Gemini CLI、OpenClaw、Hermes、または Pi に貼り付けてください。

```text
Install phone-cli (`npm install -g phone-cli`, or run each command below with `npx -y phone-cli`), register the skill (`phone skill install`, or `phone skill install --agent <claude|codex|cursor|gemini|openclaw|hermes|pi> --scope user`, or `phone skill install --dir <client-skills-dir>`), run `phone doctor`, and walk me through connecting my iPhone or Android phone using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md.
```

`--agent` や `--dir`/`--target` を指定せずに `phone skill install` を実行すると、ホームディレクトリ（`--scope user`、既定）または現在のワークスペース（`--scope project`）から既存のエージェントルート（`.claude`、`.codex`、`.cursor`、`.gemini`、`.openclaw`、`.hermes`、`.pi/agent` または `.pi`、`.agents`）をスキャンし、検出されたすべてのエージェントディレクトリに 4 ファイル構成のスキルバンドルを 1 コマンドでインストールして、すべてのインストール先パスを報告します。該当するディレクトリがまだ存在しない場合は `.agents/skills/phone/SKILL.md` にフォールバックします。`--agent <name>` で特定のエージェントを指定したり、`--dir <dir>`（エイリアス `--target <dir>`）でカスタムフォルダを指定したりすることも可能です。

```bash
phone skill show
phone skill install
phone skill install --agent claude --scope user
phone skill install --agent codex --scope user
phone skill install --agent cursor --scope project
phone skill install --agent gemini --scope user
phone skill install --agent openclaw --scope user
phone skill install --agent hermes --scope user
phone skill install --agent pi --scope user
phone skill install --dir ./custom-skills-dir
```

`phone skill install` は同梱されている 4 つのファイル（`SKILL.md`、`onboarding.md`、`install.md`、`setup-prompt.md`）をすべてまとめて埋め込み・インストールします。

### MCP サーバーの設定

`phone mcp` はローカルで stdio JSON-RPC 2.0 MCP サーバーを起動します。`--cloud` を渡すと Lusor Cloud 端末に対して動作します。16 個の MCP ツール名（`tools/list` に一覧表示される 15 個のツールに加え、後方互換の `phone_cdp` エイリアス）を公開します。

- **基本操作とブラウザー（13 ツール名）。** `phone_devices`、`phone_doctor`、`phone_snapshot`、`phone_read`、`phone_tap`、`phone_type`、`phone_swipe`、`phone_scroll`、`phone_press`、`phone_open`、`phone_screenshot`、`phone_browser`（エイリアスとして `phone_cdp` を維持）。
- **読み取り専用インラインアプリマップ（3 ツール）。** `phone_map_show`、`phone_map_route`、`phone_map_validate`。これら 3 つの `phone_map_*` MCP ツールは安全のためインラインの `map` JSON オブジェクトのみを受け付け、ホスト側のファイル `path` 引数を拒否します。ディスク上のファイルを読み込む場合はローカル CLI の `phone map` を使用してください。

ワンクリックまたは 1 行でインストールできます。

- **Cursor:** [Cursor にインストール](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [VS Code にインストール](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** `pi install npm:pi-phone-cli` を実行（18 個のフラットな `phone_*` ツール、`/phone` コマンド、同梱 `SKILL.md` を備えた依存関係ゼロのネイティブ Pi 拡張機能）
- **Claude Code マーケットプレイス:** `/plugin install phone-cli --marketplace lusor-ai/phone-cli` を実行

```bash
# Pi (native extension + skill)
pi install npm:pi-phone-cli

# Claude Code (1-line MCP install)
claude mcp add phone-cli -- npx -y phone-cli mcp

# Codex (1-line MCP install)
codex mcp add phone-cli -- npx -y phone-cli mcp
```

あるいは、任意の MCP クライアント設定に stdio サーバーを直接追加します。

```json
{
  "mcpServers": {
    "phone": {
      "command": "npx",
      "args": ["-y", "phone-cli", "mcp"]
    }
  }
}
```

サーバーの環境変数に `LUSOR_API_KEY` を設定して `["-y", "phone-cli", "mcp", "--cloud"]` を渡すと、同じ `phone_*` ツールを通じて Lusor Cloud ワークスペースの端末を公開できます。

## 安全な初回実行と基本操作

ほとんどのコマンドは既定でトークン効率に優れたコンパクトなテキストを出力します（`phone read` は既定で Markdown を出力します）。厳密な JSON 出力には `--json` を追加するか、`--format <compact|markdown|json>`（`markdown` のエイリアスは `md`）で形式を指定してください。

まずは読み取り専用のチェックから始め、ドライバーの状態と画面の内容を確認します。

```bash
phone doctor
phone devices
phone snapshot
```

操作を行う前に、`phone snapshot` が出力した要素参照を確認し、対象のコントロールを選びます。以下の `e4` や `e2` などの要素参照はスナップショットの例示に過ぎません。操作後は必ず新しい `phone snapshot` を実行してから次の画面の要素を参照してください。

```bash
# 1. Open an app or URL and capture a snapshot (seq + e0..eN refs)
phone open com.apple.Preferences
phone snapshot

# 2. Tap a ref from your snapshot output with a --seq guard
phone tap e4 --seq 1

# 3. Take a fresh snapshot before targeting elements on the new screen
phone snapshot
phone type "Wi-Fi" --ref e2 --clear --submit

# 4. Scroll, swipe, and return to the home screen (back and recent are Android keys)
phone scroll down --amount 0.6
phone swipe up
phone press home

# 5. Save a screenshot or inspect browser tabs
phone screenshot ./screen.png
phone browser tabs
```

### 世代管理参照と `StaleRefError`

`phone snapshot`（エイリアス `phone tree`、`-i` を渡すとインタラクティブ要素のみ取得）は、現在の画面に対して単調増加する `seq` 番号と `e0..eN` の要素参照を割り当てます。セッション状態は端末ごとに `~/.phone-cli/sessions/` へ自動保存されます（`--session` または `--id` で上書き可能）。

`phone tap` や `phone type --ref` に `--seq <n>` を渡すと、直前の操作や待機によってスナップショットのシーケンスが進んでいた場合に古い参照を拒否し、誤操作する代わりに最新の画面状態を返します。また、0 始まりのライブセレクター（`--text`、`--desc`、`--res`、オプションで `--index`）や座標（`phone tap 540 1200`）で直接要素を指定することもできます。

## コマンドリファレンス

### グローバルフラグ

| フラグ | 説明 |
| --- | --- |
| `--device <id-or-name>`, `-d <id-or-name>` | デバイス ID、カスタムエイリアス（`phone devices rename`）、または表示名で対象の端末を指定します。省略時は、利用可能な単一のローカル端末を自動選択します。 |
| `--platform <ios\|android>` | デバイス解決の対象を `ios`（`iphone` も指定可）または `android` に限定します。 |
| `--wda-url <url>` | ネイティブ iOS 27+ の代わりに、隔離された WebDriverAgent ランナーの URL（トンネル、USB `iproxy`、または iOS シミュレーター）へ接続します。 |
| `--vphone-sock <path>` | ローカルの `vphone-cli` 3.x Unix ソケット（`vphone.sock`、`VPHONE_SOCK` でも設定可）に直接接続します。 |
| `--vphone-url <url>` | ループバック専用の `vphone-cli` 3.x HTTP RPC エンドポイント（`http://127.0.0.1:<port>`、オプションで `VPHONE_API_TOKEN`、`VPHONE_API_URL` でも設定可）に接続します。非ループバック URL は拒否されます。 |
| `--cloud` | `LUSOR_API_KEY` を用いて Lusor Cloud 端末に対してコマンドを実行します。 |
| `--session <name>`, `--id <name>` | `~/.phone-cli/sessions/` に保存される既定の端末別セッション名を上書きします。 |
| `--format <compact\|markdown\|json>` | 出力形式を選択します（`compact`、`markdown`、`md`、`json`。`phone map show` は `mermaid` にも対応）。 |
| `--json` | コンパクトテキストの代わりに厳密な JSON を出力します。 |

### コマンド

`v0.6.0` で利用可能な全 20 個のフラットな CLI コマンド一覧です。

| コマンド | 構文 | 説明 |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name]]` | 接続済みのローカル Apple デバイス（iPhone、iPad、シミュレーター、`vphone-cli` 3.x 仮想 iOS/iPadOS/tvOS/watchOS/visionOS ゲスト）、Android デバイス（スマホ、タブレット、Android TV、Fire TV、Wear OS）、または `--cloud` 指定時のワークスペース端末を一覧表示します（コンパクト、Markdown、JSON 出力に `formFactor` と `deviceOs` メタデータを含む）。カスタムエイリアスの保存（`~/.phone-cli/devices.json`）や CLI からの iPhone Wi-Fi lockdown アクセスの有効化も行えます。 |
| `doctor` | `phone doctor [ios\|android\|cloud]` | `ios`、`android`、または `cloud` のドライバー健全性、トランスポート準備状況、macOS での実行可能な `phone wda start` ヒント、認証情報を確認します。 |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | iOS 27 未満の iPhone（インプロセス `usbmuxd` 転送付き）および起動済み iOS/iPhone シミュレーター向けの macOS Xcode WebDriverAgent 自動セットアップ・ライフサイクル管理ツール。ローカル専用、CLI 専用です。 |
| `snapshot` | `phone snapshot [-i] [--screenshot [path]] [--base64]`（エイリアス `phone tree`） | アクティブな UI アクセシビリティツリーを読み取り、`seq` と `e0..eN` 要素参照を付与します。`-i` でインタラクティブ要素のみを取得でき、`--screenshot` で同じ呼び出し内に PNG 撮影を行えます。 |
| `read` | `phone read [-i] [--screenshot [path]] [--base64]` | 既定でアクティブな画面をクリーンな Markdown として読み取ります（`--format compact` または `--json` で上書き可能）。オプションで `--screenshot` 撮影にも対応します。 |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | オプションの `seq` ガード付きスナップショット参照、正確な座標、または 0 始まりのライブセレクターでタップします。 |
| `type` | `phone type <text> [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | フォーカス中の入力欄または指定した要素に ASCII／Unicode テキストを入力します。オプションの `seq` ガード、0 始まりのセレクター `--index`、クリア、送信に対応します。 |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | 座標指定または方向指定のスワイプを実行します。オプションでミリ秒単位の所要時間（`--ms`、`1`〜`60000`、既定 `300`）を指定できます。 |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | 画面比率を指定して任意の方向にスクロールします（推奨 `0.05`〜`0.95`、許容範囲 `(0.0, 1.0]`、既定 `0.6`）。 |
| `press` | `phone press <key>` | 基本キー（`home`、`back`、`enter`、`backspace`、`tab`、`escape`、`up`、`down`、`left`、`right`、`recent`、`search`、`volume-up`、`volume-down`、`power`）、TV 十字キー／メディアリモコンキー（`dpad_up`、`dpad_down`、`dpad_left`、`dpad_right`、`dpad_center`/`select`/`ok`、`menu`、`play_pause`、`media_play`、`media_pause`、`media_next`、`media_prev`、`rewind`、`fast_forward`、`channel_up`、`channel_down`、`mute`、`captions`、`guide`、`info`）、または Wear OS／Watch キー（`stem_primary`/`crown`/`watch_button`、`stem_1`、`stem_2`、`stem_3`、`sleep`、`wakeup`）を送信します。 |
| `open` | `phone open <app-or-url>` | バンドル ID、パッケージ名、アプリエイリアス、または URL でアプリを起動します。 |
| `screenshot` | `phone screenshot [path] [--base64]` | 指定パスまたは既定ファイルパスに PNG スクリーンショットを保存するか、`--base64` で Base64 エンコードされた PNG データを出力します。 |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Android Chrome/WebView および iOS 27+ WebKit Inspector ブリッジ間で、ブラウザーのタブ検査、WebSocket エンドポイントの出力・配信、JavaScript の評価、URL の取得・遷移、生の JSON-RPC 呼び出しを実行します。`--protocol <webkit\|cdp>` と `--cdp-compat` は `phone browser ws` のみに適用されます（`--protocol webkit` と `--cdp-compat` の併用は不可）。`--cloud` モードでは、`--device <id>` 付きの `ws` のみ対応します（Cloud Android CDP WebSocket URL）。 |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | 正規の `app-map.json` ファイルに対して、描画（`--format compact\|markdown\|json\|mermaid`）、経路探索（`--to`、`--app`、`--from-title`、`--max-depth`）、検証（`--strict`）、PII や生座標エッジの除去（`--out`、`--in-place`、`--drop-points`）、または記録（`--out`、`--steps`、`--interval-ms`、`--sanitize`、ローカル専用）を行います。 |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | LLM API キー不要、安全拒否リストとアトミックなチェックポイント（`0600`）付きで、BFS によりローカルアプリを探索します。ローカル専用です。 |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | ローカルの `127.0.0.1` ブラウザー Live View を起動します。インタラクティブ要素オーバーレイ、ブラウザーおよびローカル CLI/MCP 両操作向けのブラウザー専用アニメーション付きタップリング・方向付きスワイプ軌跡・上部アクションバナー（スクリーンショットはクリーン）、ワンクリック停止ボタン、CSRF 保護付き操作 UI、コピー可能な `phone` コマンドを備えます。ローカル専用です。 |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | タイムスタンプ付き UI ステップ（`0600` の `steps.json`）と PNG キーフレームをプライベートな `0700` ディレクトリへ記録します。オプションで `recording.mp4`、`audio.wav`、PII 墨消し、`0700` の `replay.sh` を生成可能です。ローカル専用（`--cloud` は拒否）。録画プロセスが途中で強制終了された場合は、新しい `--out` ディレクトリを使用するか、録画プロセスが動いていないことを確認した上で `.phone-record.lock` を削除してください。 |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | `phone record` ディレクトリまたは単体の動画ファイルを純粋な Rust でオフライン解析し、シーン変化や停滞・周期 2〜4 のループを検出します。オプションでローカル `tesseract` OCR、ローカル Whisper 音声文字起こし（`PHONE_CLI_WHISPER_MODEL`）、オプトインの BYOK ビジョン OCR（`https://` またはループバック `http://` の `--byok-url`、`--byok-model`、および `PHONE_CLI_API_KEY` または `OPENAI_API_KEY` を使用。それ以外はネットワーク通信ゼロ）に対応します。ローカル専用、CLI 専用（`--cloud` は拒否）。 |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | 同梱されている 4 つの `phone-cli` エージェントスキルファイル（`SKILL.md`、`onboarding.md`、`install.md`、`setup-prompt.md`）を表示またはインストールします。`--agent` と `--target`/`--dir` を省略すると、インストール済みのローカルエージェントディレクトリを自動検出し（存在しない場合は `.agents/skills/phone/SKILL.md` へフォールバック）、すべてのインストール先パスを報告します。 |
| `mcp` | `phone mcp` | ローカルまたは `--cloud` 付きで stdio JSON-RPC 2.0 MCP サーバーを起動します（16 個のツール名：`tools/list` に含まれる 15 個に加え `phone_cdp` エイリアスを提供）。 |

## 無人実行や並列端末が必要ですか？

ローカルモードはアカウントもモデルキーも不要で、手元の iPhone、Android 端末、またはエミュレーター上でそのまま動作します。無人実行、クリーンな初期化、または並列での端末操作が必要な場合は、[app.lusor.ai](https://app.lusor.ai) で `LUSOR_API_KEY` を作成し、`--cloud` を付けて Lusor Cloud iPhone および Cloud Android 向けに操作コマンドと `phone mcp` を実行してください。`--cloud` モードでは、ブラウザー検査は Cloud Android 向けの `phone --cloud --device <id> browser ws`（または `cdp ws`）のみ対応し、`tabs`、`eval`、`url`、`call` はローカル専用となります。また、`map record`、`walk`、`live`、`record`、`watch` もローカル専用です（クラウド端末には Lusor ダッシュボード上のホスト型 Cloud Live View を使用してください）。ソースコードは [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli)、`phone-cli` のドキュメントは [docs.phone-cli.dev](https://docs.phone-cli.dev)、Lusor Cloud のドキュメントは [docs.lusor.ai](https://docs.lusor.ai) にあります。

## 知っておくと便利なポイント

- **ビルド済みバイナリとソースビルド。** `v0.6.0` のビルド済みアーカイブは macOS（`arm64`、`x64`）および Linux（`x64`）向けに提供されます。Windows および Linux（`arm64`）では Rust を用いてソースからビルドしてください（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。
- **iOS 27+ と旧版 iOS・シミュレーター。** iOS 27+ の実機 iPhone は USB、Wi-Fi、Tailscale 経由で Xcode も WebDriverAgent も使わずに動作します。iOS 27 未満の iPhone（iOS 26 など）や起動済みの iOS/iPhone シミュレーターでは、Xcode を備えた macOS 上で `phone wda` を使用するか、外部の WebDriverAgent ランナーへ `--wda-url <url>` で接続します。`phone devices` は macOS 上で起動済みの iPad、Apple TV、Apple Watch、Vision Pro シミュレーターも自動検出・分類します。
- **デフォルトでローカルプライバシーを保護。** ローカルコマンドは Lusor アカウントもモデル API キーも不要で、テレメトリを一切送信しません。クラウド通信は `LUSOR_API_KEY` と共に `--cloud` を明示的に指定した場合にのみ行われます。

## 関連パッケージ

- `pi-phone-cli`（[npm](https://www.npmjs.com/package/pi-phone-cli)）。`phone-cli` をラップする依存関係ゼロのネイティブ Pi 拡張機能およびスキル（`pi install npm:pi-phone-cli`）。
- [`blood-phone`](https://github.com/lusor-ai/blood-phone)（[npm](https://www.npmjs.com/package/blood-phone)）。Blood 言語で構築された初のスマートフォン制御ツール（ストリップ済み単一バイナリ 1.45 MiB、コールドスタート 1.17 ms、外部依存ゼロ）。
- `device-cli`（[npm](https://www.npmjs.com/package/device-cli)、[crates.io](https://crates.io/crates/device-cli)）。スマートフォン、タブレット、TV、ウォッチ、シミュレーター、エミュレーター、ローカル `vphone-cli` 3.x ゲストを横断する `phone-cli` ベースのマルチデバイスラッパー。
- `tvos-cli`（[npm](https://www.npmjs.com/package/tvos-cli)、[crates.io](https://crates.io/crates/tvos-cli)）。tvOS および TV リモコンワークフロー向けに Apple プラットフォーム既定値を備えた `phone-cli` ラッパー。
- `watchos-cli`（[npm](https://www.npmjs.com/package/watchos-cli)、[crates.io](https://crates.io/crates/watchos-cli)）。watchOS ワークフロー向けに Apple プラットフォーム既定値を備えた `phone-cli` ラッパー。
- `wear-cli`（[npm](https://www.npmjs.com/package/wear-cli)、[crates.io](https://crates.io/crates/wear-cli)）。Android プラットフォーム既定値と Wear OS キーの実行例を備えた `phone-cli` ラッパー。

## コントリビューション

`github.com/lusor-ai/phone-cli` は、CLI、各プラットフォームドライバー、ドキュメント、およびサニタイズ済みアプリマップ（`app_maps/<app>/app-map.json`）のプルリクエスト受付先です。再現可能な問題は、サニタイズしたコマンド出力を添えて [github.com/lusor-ai/phone-cli/issues](https://github.com/lusor-ai/phone-cli/issues) へ報告し、プルリクエストを作成する前に [CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。アプリマップのプルリクエストは [app_maps/SCHEMA.md](app_maps/SCHEMA.md) に従い、`phone map validate <path> --strict` に合格する必要があります。

アプリスキルカタログの移行が完了するまで、モバイルアプリスキルは [CONTRIBUTING.md#app-skills](https://github.com/lusor-ai/lusor/blob/main/CONTRIBUTING.md#app-skills) に従って [github.com/lusor-ai/lusor](https://github.com/lusor-ai/lusor) へ提出してください。新規スキルや採用チャレンジは `skills-unverified/<app>/SKILL.md` に、検証済みの更新は `skills/<app>/` に提出します。

## クレジット

`phone-cli` は以下のオープンソースプロジェクトおよび標準規格の上に構築されています。

- Jackson Coxson 氏による [`idevice`](https://github.com/jkcoxson/idevice) および [`jktcp`](https://github.com/jkcoxson/jktcp)（MIT ライセンス）。Xcode 不要の iOS 27+ 制御を支える CoreDevice トンネル、RSD、DDI/Cryptex1、HID、WebInspector プロトコルスタック。
- Android Platform Tools（`adb` および `uiautomator`）と Chrome DevTools Protocol（CDP）。Android 端末制御、UI アクセシビリティツリー、ブラウザー検査を提供。
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent)（BSD-3-Clause ライセンス）。旧版 iOS および iOS シミュレーター向けのオプション `--wda-url` フォールバック。
- [Model Context Protocol（MCP）](https://modelcontextprotocol.io)。`phone mcp` により公開される stdio JSON-RPC 2.0 サーバー規格。

**開発の背景。** コーディングエージェントはすでにターミナルやブラウザーを巧みに操れる一方、実機のスマートフォンでは依然として Xcode の署名、壊れやすい OCR ループ、使い捨てスクリプトが足かせになっていました。`phone-cli` は、実機 iPhone、Android 端末、シミュレーター、オプションのクラウド端末を、1 つの高速なバイナリ、1 つのアクセシビリティツリー参照モデル、そして 1 つの stdio MCP サーバーの背後へと統合します。
