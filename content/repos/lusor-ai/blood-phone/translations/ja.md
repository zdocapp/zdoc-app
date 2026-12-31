# blood-phone

<p align="center">
  <a href="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/blood-phone/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/blood-phone"><img src="https://badgen.net/npm/v/blood-phone" alt="npm バージョン"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="ライセンス: MIT"></a>
  <a href="https://blood-lang.org"><img src="https://badgen.net/badge/written%20in/Blood/B91C1C" alt="Blood で記述"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="X でフォロー"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Discord に参加"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="lusor.ai を訪問"></a>
</p>

<p align="center">
  <a href="#quick-start">クイックスタート</a> ·
  <a href="#compared-with-appium-410">Appium との比較</a> ·
  <a href="#cli-commands">コマンド</a> ·
  <a href="#mcp-server">MCP（ワンクリック）</a> ·
  <a href="#benchmarks">ベンチマーク</a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/blood-phone) | 
[English](https://zdoc.app/en/lusor-ai/blood-phone) | 
[Español](https://zdoc.app/es/lusor-ai/blood-phone) | 
[Français](https://zdoc.app/fr/lusor-ai/blood-phone) | 
[日本語](https://zdoc.app/ja/lusor-ai/blood-phone) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/blood-phone) | 
[Русский](https://zdoc.app/ru/lusor-ai/blood-phone) | 
[中文](https://zdoc.app/zh/lusor-ai/blood-phone)

![blood-phone：ターミナルから iPhone と Android 端末を操作](.github/assets/blood-phone-hero.jpg)

Blood で構築された初のスマートフォン制御ツールです。わずか 1.53 MiB の純粋な Blood 単一バイナリで、ターミナルまたは MCP から Android および iPhone デバイスを操作でき、iOS 27+ では Xcode が不要です。

`blood-phone` はサードパーティ製 Blood パッケージゼロ、`std.Unsafe` ゼロ、C FFI ゼロ、Blood TLS や暗号実装ゼロを実現しています。Blood `0.0.22` で単一のネイティブ実行ファイルにコンパイルされ、中央値 1.17 ms のコールドスタート、世代付き `{ ref, seq }` スナップショット参照、Markdown 形式の画面出力、組み込みの stdio JSON-RPC 2.0 MCP サーバーを備えています。

- **バイナリサイズ：** strip 済み 1.53 MiB（`1,605,008` バイト、Linux x86_64）
- **コールドスタート：** 中央値 1.17 ms（`--version`、25 回実行）
- **依存関係：** 外部 Blood パッケージ 0、`std.Unsafe` 0、C FFI 0、Blood TLS 0
- **プロトコル：** 固定 argv のローカル Android `adb`（スマートフォン、タブレット、Android TV、Fire TV、Wear OS）、Xcode 不要の iOS 27+ 向けコンパニオン `phone` ヘルパー（USB、Wi-Fi、Tailscale）、ネイティブ `vphone` 3.x（`3.6.0`）／`vphone-blood` Unix ドメインソケット（`~/.vphone/machines/*/vphone.sock`、`--vphone-sock`、`VPHONE_SOCK`）、ループバック HTTP iPhone WebDriverAgent（`--wda-url`）、stdio JSON-RPC 2.0 MCP（12 ツール）

### Appium 4.1.0 との比較

| 指標 | Appium 4.1.0（`xcuitest` + `uiautomator2`） | `blood-phone` 0.4.0 | 差 |
| --- | ---: | ---: | ---: |
| インストールサイズ | 142 MiB（15,419 ファイル） | 1.53 MiB（1 バイナリ） | 93 倍軽量 |
| `--version` コールドスタート（25 回中央値） | 621 ms | 1.17 ms | 500 倍以上高速 |
| 外部パッケージ | 205 パッケージ | 0 パッケージ | 依存関係ゼロ |

Linux x86_64（AMD EPYC 7F72、Node 22.23.4）上で `npm i --omit=dev --ignore-scripts appium appium-xcuitest-driver appium-uiautomator2-driver` を用いて計測しています。Appium は多数のドライバーをサポートするフル機能の WebDriver サーバーであり、`blood-phone` は Android に `adb`、Xcode 不要の iOS 27+ にコンパニオン `phone` ヘルパー、iOS 27 未満またはシミュレーターにループバック WebDriverAgent を使用します。起動時間の数値はタップ遅延ではなく、`--version` プロセスのコールドスタート時間を計測したものです。

> Blood `0.0.22` はプレアルファ段階の言語およびコンパイラです。ブラウザ CDP、ローカル Live View、録画、アプリマップ、またはオプションのクラウド端末が必要な場合は、Rust 版の [phone-cli](https://github.com/lusor-ai/phone-cli) バイナリまたは [lusor.ai](https://lusor.ai) をご利用ください。

## クイックスタート

`curl` でビルド済みバイナリをインストールします（`PATH` に `phone` が存在しない場合は、SHA-256 検証済みのコンパニオン `phone` ヘルパーも `~/.blood-phone/bin/phone` に取得します。スキップするには `BLOOD_PHONE_NO_IOS_HELPER=1` を設定してください）：

```sh
curl -fsSL https://raw.githubusercontent.com/lusor-ai/blood-phone/main/install.sh | sh
```

または `npx` 経由で実行します（初回デバイス実行時にプラットフォーム用バイナリと iOS 27+ 用コンパニオンヘルパーをダウンロードし、SHA-256 で検証します）：

```sh
npx -y blood-phone devices
npx -y blood-phone doctor
npx -y blood-phone read -i
```

または MIT ライセンスの Pi 拡張機能とスキル（`pi-blood-phone`、11 個の `blood_phone_*` ツールと `/blood-phone`）をインストールします：

```sh
pi install npm:pi-blood-phone
```

環境を確認し、スマートフォンの画面を読み取ります：

```bash
blood-phone doctor
blood-phone devices
blood-phone snapshot -i
blood-phone read -i
```

## ソースからビルド

Blood `0.0.22` ツールチェーン（`PATH` に `blood` があること）が必要です。

```bash
blood --all-errors check
blood lint
blood test
blood build --release -o ./blood-phone
```

## CLI コマンド

![Android および iPhone 操作時の blood-phone ターミナル出力](.github/assets/blood-phone-demo.png)

各コマンドはデフォルトでコンパクトテキストを出力し、`read` では Markdown を出力します。引数リストの任意の位置に `--format compact`、`--format markdown`（エイリアス `md`）、または `--format json`（あるいは `--json`）を指定できます。

```bash
# Inspect attached phones and local drivers
blood-phone --version
blood-phone devices --json
blood-phone doctor

# Read the screen with generational seq and e0..eN refs
blood-phone snapshot -i
blood-phone snapshot --format md
blood-phone read -i

# Tap or long-tap by snapshot ref, coordinates, or 0-based live selector
blood-phone tap e4 --seq 1
blood-phone tap 540 659
blood-phone tap --text "Network & internet" --index 0
blood-phone long-tap e4 --seq 1 --ms 800

# Target a local vphone 3.x or vphone-blood Unix socket directly
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock devices
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --filter running
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock apps --bundle-id com.apple.Preferences
blood-phone --vphone-sock ~/.vphone/machines/ios27/vphone.sock snapshot -i

# Type text into the focused field or a targeted element
blood-phone type "wifi"
blood-phone type "wifi" --ref e2 --seq 2 --clear --submit

# Swipe, scroll, press keys, open apps or URLs, and capture PNG screenshots
blood-phone swipe up --ms 250
blood-phone swipe 540 1600 540 600 --ms 300
blood-phone scroll down --amount 0.4
blood-phone press back
blood-phone press home
blood-phone open com.android.settings
blood-phone open https://example.com
blood-phone screenshot ./screen.png
blood-phone screenshot --base64 --json

# Start the built-in pure-Blood stdio MCP server
blood-phone mcp

# Deterministic offline XML formatting
blood-phone format --file bench/fixtures/medium_feed.xml --format default
blood-phone format --file bench/fixtures/medium_feed.xml --format compact
blood-phone format --file bench/fixtures/medium_feed.xml --format markdown --seq 1
```

### Markdown 出力

`blood-phone read` と `blood-phone snapshot --format markdown` は、ターンをまたいで付与された `eN` 参照を保持する整った Markdown を出力します：

```markdown
# com.android.settings

> seq: 1 | screen: 1080x2400

- [e0] text "Settings"
- **[e1]** button "Network & internet"
```

操作可能なコントロールには太字の参照ラベル（`**[e1]**`）が付きます。非インタラクティブなノードには通常の参照ラベル（`[e0]`）が付きます。

### グローバルフラグ

| フラグ | 説明 |
| --- | --- |
| `-d`, `--device <id-or-name>` | 複数デバイス接続時に、Android シリアル番号、iOS 27+ の UDID もしくはデバイス名、`vphone:<vm>` ID、またはループバック WDA URL を指定します。 |
| `--vphone-sock <path>` | ローカルの `vphone` 3.x または `vphone-blood` Unix ドメインソケット（`vphone.sock`）を指定します（`VPHONE_SOCK` でも指定可能）。 |
| `--wda-url <url>` | iPhone WebDriverAgent のループバック `http://` URL（`127.0.0.1`、`localhost`、または `[::1]`）を指定します。 |
| `--session`, `--id <name>` | ターンをまたいだスナップショット永続化用のセッション識別子です（デバイスごとに自動設定されます）。 |
| `--format <fmt>` | 出力形式：`compact`、`markdown`（エイリアス `md`）、または `json`。 |
| `--json` | すべてのコマンドとエラーについて stdout に厳密な JSON を出力します。 |
| `-V`, `--version` | バージョンを表示します。 |
| `-h`, `--help` | ルートまたは各コマンドの使い方を表示します。 |

### コマンドリファレンス

| コマンド | 概要 |
| --- | --- |
| `devices` | ローカル Android（`adb`）、Xcode 不要の iOS 27+（ネイティブヘルパー）、ローカル `vphone.sock`、ループバック iPhone（WDA）デバイスを `formFactor` および `deviceOs` メタデータ（`ios`、`ipados`、`tvos`、`watchos`、`visionos`、`android`、`android-tv`、`fire-tv`、`wear-os`）付きで一覧表示します。 |
| `doctor` | Blood ランタイム、Android `adb`、Xcode 不要の iOS 27+ ヘルパー、ローカル `vphone.sock`、およびループバック iPhone WDA の準備状態を確認します。 |
| `snapshot`（`tree`） | 単調増加する `seq` と `e0..eN` 参照付きで UI ツリーを読み取ります。`-i` を付けるとインタラクティブ要素のみ取得します（境界を変更せず重複参照も出力せずに、Android のラップされた子要素、行、および同一境界の兄弟オーバーレイのラベルを復元します）。 |
| `read` | `seq` と `e0..eN` 参照付きの Markdown として UI ツリーを読み取ります。`-i` を付けるとインタラクティブ要素のみ取得します。 |
| `tap` | スナップショット参照（`e0 --seq 1`）、座標（`x y`）、または 0 始まりのライブセレクター（`--text`、`--desc`、`--res`、`--index`）でタップします。`--long [--ms <50..10000>]` を付けると長押しします。 |
| `long-tap` | スナップショット参照、座標、または 0 始まりのライブセレクターで長押しします（`--ms 50..10000`、デフォルト `600`）。 |
| `type` | フォーカス中の入力欄または指定要素（`--ref`、`--seq`、`--clear`、`--submit`）に ASCII または Unicode テキストを入力します。Android では水平タブ（`\t`）を事前に拒否し、12 文字単位のペース調整された `input text` チャンクを使用し、16 文字以上の ASCII 行では SDK を考慮したクリップボード貼り付けを優先し、自動的にチャンク方式へフォールバックします。 |
| `swipe` | 4 方向（`up`、`down`、`left`、`right`）または座標（`x1 y1 x2 y2`）と `--ms` でスワイプします。 |
| `scroll` | `[0.05, 0.95]` の範囲の `--amount` を指定してコンテンツを任意方向へスクロールします。 |
| `press` | モバイル、TV、または Watch のリモートキー（`home`、`back`、`enter`、`backspace`、`tab`、`space`、`escape`、`up`、`down`、`left`、`right`、`dpad-center`、`menu`、`recent`、`search`、`volume-up`、`volume-down`、`mute`、`power`、`play-pause`、`media-play`、`media-pause`、`media-next`、`media-prev`、`rewind`、`fast-forward`、`channel-up`、`channel-down`、`captions`、`guide`、`info`、`stem-primary`、`stem-1`、`stem-2`、`stem-3`、`sleep`、`wakeup`）を押します。 |
| `open` | アプリエイリアス、Android パッケージ名、iOS バンドル ID、または検証済み URL を開きます。 |
| `apps` | `vphone` セッション上のゲストアプリを一覧表示します（`--filter all\|user\|system\|running`、`--bundle-id <id>` は `3.6.0` のサーバー側検索と `3.5.x` フォールバックに対応）。 |
| `screenshot` | PNG スクリーンショットをディスクに保存するか、RFC 4648 base64（`--base64`）として出力します。 |
| `mcp` | 改行区切りの stdio JSON-RPC 2.0 MCP サーバーを起動します。 |
| `format` | Android の `uiautomator dump` XML ファイルをオフラインで解析・整形します。 |

## MCP サーバー

`blood-phone mcp` は純粋な Blood 実装の stdio JSON-RPC 2.0 MCP サーバー（`protocolVersion` `2025-03-26`）を実行します。`std.io.StdinLineReader` で改行区切りのリクエストを読み取り、`std.io.StdoutWriter` でリクエストごとに 1 行のレスポンスを書き出し、stdout にデバッグログを出力せずメッセージごとにフラッシュします。

Claude Code、Cursor、Codex、または任意の stdio MCP ホストに追加します：

```json
{
  "mcpServers": {
    "blood-phone": {
      "command": "npx",
      "args": ["-y", "blood-phone", "mcp"]
    }
  }
}
```

`install.sh` でネイティブバイナリをインストールした場合は、`"command": "blood-phone"` および `"args": ["mcp"]` を指定することで Node の起動オーバーヘッドを完全に省けます。

### 公開される MCP ツール

| ツール | パラメーター | 説明 |
| --- | --- | --- |
| `phone_devices` | `vphoneSock?`, `wdaUrl?` | ローカルの Android、Xcode 不要の iOS 27+、`vphone.sock`、ループバック iPhone デバイスを `formFactor` および `deviceOs` 付きで一覧表示します。 |
| `phone_doctor` | `vphoneSock?`, `wdaUrl?` | ローカルドライバーの準備状態を確認します。 |
| `phone_snapshot` | `interactive?`, `format?`（`compact`、`markdown`、`json`）, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 世代付き UI スナップショットを取得します。 |
| `phone_read` | `interactive?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 画面をクリーンな Markdown として取得します。 |
| `phone_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `long?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 参照、座標、または 0 始まりのライブセレクターでタップします（`long: true` または `ms` 指定時は長押し）。 |
| `phone_long_tap` | `ref?`, `seq?`, `x?`, `y?`, `text?`, `desc?`, `res?`, `index?`, `ms?`, `durationMs?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 参照、座標、または 0 始まりのライブセレクターで長押しします（`50..10000` ms、デフォルト `600`）。 |
| `phone_type` | `text`, `ref?`, `seq?`, `targetText?`, `desc?`, `res?`, `index?`, `clear?`, `submit?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | フォーカス中の入力欄または対象要素に入力します。 |
| `phone_swipe` | `direction?`, `x1?`, `y1?`, `x2?`, `y2?`, `ms?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 方向または座標でスワイプします。 |
| `phone_scroll` | `direction`, `amount?`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | 現在の画面をスクロールします。 |
| `phone_press` | `key`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | モバイル、TV、または Watch のリモートキーを押します。 |
| `phone_open` | `target`, `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | アプリエイリアス、パッケージ名／バンドル ID、または URL を開きます。 |
| `phone_screenshot` | `device?`, `vphoneSock?`, `wdaUrl?`, `session?` | PNG スクリーンショットを取得し、インライン MCP `image` ブロックとして返します（ホストへファイルは書き込みません）。 |

`stale_ref` 発生時、`tools/call` は `isError: true` を返し、`content` に読みやすい最新画面テキスト、`structuredContent` に完全な最新スナップショットオブジェクト（`expectedSeq`、`currentSeq`、`screen`）を含めるため、呼び出し元は新しい参照を選んで 1 ターンで再試行できます。

## Pi パッケージ

MIT ライセンスの Pi 拡張機能と同梱スキル（`pi-blood-phone`）を npm から直接インストールします：

```sh
pi install npm:pi-blood-phone
```

`pi-blood-phone` は `blood-phone` バイナリを 11 個のフラットな `blood_phone_*` ツール（`blood_phone_devices`、`blood_phone_doctor`、`blood_phone_snapshot`、`blood_phone_read`、`blood_phone_tap`、`blood_phone_type`、`blood_phone_swipe`、`blood_phone_scroll`、`blood_phone_press`、`blood_phone_open`、およびインライン PNG の `blood_phone_screenshot`）、`/blood-phone [devices|doctor|snapshot|read]` でラップし、`pi-phone-cli` や `@lusor/pi-phone-use` とのツール名衝突はありません。

## アーキテクチャと安全境界

- **Android（`src/adb_socket.blood`、`src/adb.blood`、`src/uiautomator.blood`）。** `std.sys.Net` と `std.sys.Poll` を使い、TCP（`127.0.0.1:5037`、`ADB_SERVER_SOCKET` および `ANDROID_ADB_SERVER_PORT` を尊重）経由でローカル ADB デーモンへネイティブに接続し、`host:devices-l`、`host:transport:<serial>`、`shell:<cmd>`、`exec:<cmd>`（一時ファイルなしのメモリ内生 PNG スクリーンショット）を扱います。デーモンに到達できない場合は、`std.sys.Process` 経由の固定 argv `adb` へ自動的にフォールバックします。Wi-Fi 経由の Android 端末（`adb connect` およびワイヤレスデバッグ）、USB `adb`、Android エミュレーターに対応します。テキスト入力は、水平タブの事前拒否、12 文字単位のペース調整された ASCII チャンク、16 文字以上の SDK を考慮したクリップボード貼り付け（API 33+ では `Ctrl+V`、旧ビルドでは `KEYCODE_PASTE`）とチャンク方式へのフォールバック、クリップボード書き込み失敗時に古い内容を貼り付けないための Binder `Failure calling service` 検出、`uiautomator dump` のアイドル状態に関する実行可能なヒント、`snapshot -i` におけるラップされた子要素・ボタン／行・同一境界の兄弟オーバーレイのラベル復元によって堅牢化されています。RFC 3986 スキームを検証し、`adb shell am start` に渡す URL 引数を POSIX シングルクォートでエスケープします。
- **純粋な Blood による Apple ワイヤプロトコル基盤（`src/plist.blood`、`src/usbmuxd.blood`、`src/apple_wire.blood`）。** XML plist 1.0 およびバイナリ plist（`bplist00`）コーデック、ネイティブ `usbmuxd` クライアント（macOS と Linux では `std.sys.Unix` 経由の `AF_UNIX` `/var/run/usbmuxd`、Windows では `std.sys.Net` 経由の TCP `127.0.0.1:27015`）、`lockdownd` の 4 バイトビッグエンディアン plist フレーミングと未認証プローブ、`CDTunnel` および IPv6 フレーミング、HTTP/2、RemoteXPC、RSD、DTX/DVT-AX フレーミングを実装しています。ネイティブ `usbmuxd` 検出は `blood-phone devices` と `blood-phone doctor` に組み込まれています。Blood `0.0.22` の mTLS、CoreDevice トンネル、DVT-AX の準備状況マトリクスについては [WIRE_PROTOCOLS.md](WIRE_PROTOCOLS.md) を参照してください。
- **iPhone iOS 27+ Xcode 不要モード（`src/ios_native.blood`）。** ネイティブ `usbmuxd` 検出と共存し、[phone-cli](https://github.com/lusor-ai/phone-cli) のコンパニオン `phone` バイナリ（デフォルト固定バージョン `0.7.3`）に対し、30 秒タイムアウトかつシェル展開なしの固定 argv `std.sys.Process` 呼び出しで、mTLS/CoreDevice による iOS 27+ のライブ制御を処理します。検出順序は `BLOOD_PHONE_IOS_HELPER`（存在しないパスや実行不可パスが設定されている場合は明示的に失敗）、`~/.blood-phone/bin/phone`、`PATH` 上の `phone`、`PATH` 上の `phone-cli` です。Xcode や WebDriverAgent なしで USB、Wi-Fi、Tailscale 経由で動作し、`blood-phone` 独自の `~/.blood-phone/sessions/` 参照ストア、`stale_ref` 処理、Markdown 出力、12 ツールの stdio MCP サーバーをそのまま維持します。`install.sh` や `npx blood-phone` でのヘルパー自動ダウンロードを無効にするには `BLOOD_PHONE_NO_IOS_HELPER=1` を設定してください。
- **ローカル `vphone` Unix ドメインソケット（`src/vphone.blood`）。** 外部バイナリゼロ、`std.Unsafe` ゼロ、C FFI ゼロで `~/.vphone/machines/*/vphone.sock`（および明示的な `--vphone-sock <path>` または `VPHONE_SOCK`）を検出します（`lstat` と POSIX ソケットモードチェックによりシンボリックリンクおよびソケット以外のファイルを拒否）。仮想 iOS、iPadOS、tvOS、watchOS、visionOS ゲスト向けに、`vphone` 3.x（`3.6.0` まで検証済み、`3.5.x` フォールバック付きの `apps.list` `bundle_id` 検索を含む）の改行区切り RPC（`{"t":"ping"}`、`{"t":"rpc",...}`）と `vphone-blood`（`3.6.0` ABI）の JSON-RPC 2.0 の両方を、有界な `AF_UNIX` ストリーム（`std.sys.Unix` および `std.sys.Poll`）上で話します。ターンをまたぐセッション継続性はソケットパスに紐付けられます。
- **iPhone iOS 27 未満およびシミュレーター（`src/wda.blood`）。** `std.sys.Net` と `std.sys.Poll` を使い、ループバック TCP（`http://127.0.0.1:8100`、`http://localhost:8100`、または `http://[::1]:8100`）上でプレーンな HTTP/1.1 通信を行います。隔離されたローカルトンネル（`--wda-url`）、USB `iproxy`、または iOS シミュレーター上の WebDriverAgent と連携します。`https://`、埋め込み認証情報、クエリ文字列、および非ループバックホストは拒否します。
- **型付きエフェクト（`src/interact.blood`、`src/mcp.blood`）。** デバイス I/O を Blood の `service DeviceTransport` エフェクト、MCP ディスパッチを `service McpExecutor` としてモデル化しているため、すべての操作・`stale_ref` 継続性・JSON-RPC ディスパッチのテストがホスト I/O ゼロの型付きフェイク層上で実行されます。
- **隔離されたセッション状態（`src/session.blood`）。** ターンをまたぐスナップショットを `~/.blood-phone/sessions/`（または `BLOOD_PHONE_SESSION_DIR` / `PHONE_CLI_SESSION_DIR`）配下へアトミックに永続化し、`0700` ディレクトリ権限チェック、`0600` ファイル権限、ノンブロッキング排他アドバイザリロック、`lstat` によるシンボリックリンク拒否、デバイス不一致時のフェイルクローズ検証を行います。
- **Blood 安全不変条件。** `std.Unsafe` ゼロ、C FFI ゼロ、サードパーティパッケージゼロ、Blood TLS および暗号コードゼロです。

## ベンチマーク

Linux x86_64（AMD EPYC 7F72、Blood `0.0.22`、`rustc 1.94.1`、`bun 1.4.4`、`node v22.23.4`）で計測しています。詳細な計測手法、SHA-256 一致検証、および注意事項は [BENCHMARKS.md](BENCHMARKS.md) を参照してください。

| 指標 | TypeScript（Bun / Node） | Rust（`phone` / `lusor-format`） | Blood（`blood-phone`） |
| --- | ---: | ---: | ---: |
| strip 済みリリースバイナリサイズ | 102.34 MiB（Bun ランタイム） | 6.60 MiB `phone` / 0.53 MiB bench | 1.45 MiB |
| `--version` コールドスタート（25 回中央値 / p95） | 13.24 / 15.02 ms（Bun）、45.48 / 53.42 ms（Node ラッパー） | 1.76 / 2.68 ms（`phone`）、1.32 / 2.09 ms（bench） | 1.17 / 1.68 ms |
| 単発 CLI 整形（`medium_feed.xml`、中央値 / p95） | 30.61 / 35.55 ms | 1.48 / 2.20 ms | 1.92 / 2.58 ms |
| インプロセス `large_catalog.xml` default（中央値 / p95） | 5,957.5 / 8,583.8 us | 763.5 / 947.9 us | 1,547.9 / 2,091.1 us |
| インプロセス `large_catalog.xml` compact（中央値 / p95） | 3,494.2 / 4,820.5 us | 496.2 / 561.0 us | 990.3 / 1,350.7 us |
| 3 つの XML フィクスチャと 269 件のゴールデンケースの出力バイト一致 | 基準値 | 完全一致 | 完全一致 |

## ブラウザ CDP、Live View、マネージドクラウド端末が必要ですか？

`blood-phone` は Blood TLS ゼロ、サードパーティ製 Blood パッケージゼロで、決定論的なローカル Android（`adb`）、Xcode 不要の iOS 27+（コンパニオン `phone` ヘルパー経由）、ループバック iPhone（WebDriverAgent）の制御をカバーします。

- **ブラウザ CDP、Live View、録画、アプリマップ：** [phone-cli](https://github.com/lusor-ai/phone-cli)（`npx phone-cli`）をご利用ください。Rust バイナリにより、Safari および Chrome の CDP、ローカルブラウザ Live View、録画・監視パイプライン、アプリマップ、`phone wda` による Xcode セットアップが利用できます。
- **無人運用や並列クラウド端末：** Live View、リプレイ、プロキシ、`phone-cli` の `--cloud` に対応するマネージド Cloud iPhone および Cloud Android には [Lusor](https://lusor.ai) をご利用ください。

## ライセンス

MIT です。詳細は [LICENSE](LICENSE) および [NOTICE](NOTICE) をご覧ください。
