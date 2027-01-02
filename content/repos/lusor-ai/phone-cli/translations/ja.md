# phone-cli

エージェントからあらゆるスマートフォンを操作できます。

![phone-cli：ターミナルから実機の iPhone や Android スマートフォンを操作](.github/assets/phone-cli-hero.jpg)

<p align="center">
  <a href="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml"><img src="https://github.com/lusor-ai/phone-cli/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://www.npmjs.com/package/phone-cli"><img src="https://badgen.net/npm/v/phone-cli" alt="npm version"></a>
  <a href="LICENSE"><img src="https://badgen.net/badge/license/MIT/blue" alt="MIT License"></a>
  <a href="https://glama.ai/mcp/servers/lusor-ai/phone-cli"><img src="https://glama.ai/mcp/servers/lusor-ai/phone-cli/badges/score.svg" alt="Glama MCP score"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://shieldcn.dev/badge/Follow_on_X-000000.svg?size=sm&logoColor=fff&logo=x" alt="Follow on X"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://shieldcn.dev/badge/Join_the_Discord-5865F2.svg?size=sm&logoColor=fff&logo=discord" alt="Join the Discord"></a>
  <a href="https://lusor.ai"><img src="https://shieldcn.dev/badge/Visit_lusor.ai-111111.svg?size=sm&logoColor=fff" alt="Visit lusor.ai"></a>
</p>


<p align="center">
  <a href="#quick-start">クイックスタート</a> · <a href="#platform-support">対応プラットフォーム</a> · <a href="#1-prompt-agent-setup">1プロンプト設定</a> · <a href="#mcp-server-setup">MCP（ワンクリック）</a> · <a href="#commands">コマンド</a>
</p>

[Deutsch](https://zdoc.app/de/lusor-ai/phone-cli) | 
**English** | 
[Español](https://zdoc.app/es/lusor-ai/phone-cli) | 
[Français](https://zdoc.app/fr/lusor-ai/phone-cli) | 
[日本語](https://zdoc.app/ja/lusor-ai/phone-cli) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/phone-cli) | 
[Русский](https://zdoc.app/ru/lusor-ai/phone-cli) | 
[简体中文](README.zh-CN.md)


`phone-cli` は、実機の iPhone、Android スマートフォン、エミュレータ、シミュレータ、そしてオプションのクラウド端末を 1 つのコマンドラインツールと MCP サーバー（stdio およびループバック Streamable HTTP）でコーディングエージェントに提供します。ローカルモードはお使いのマシン上で直接動作し、Lusor アカウント、モデル API キー、テレメトリは一切不要です。

## クイックスタート

```bash
npm install -g phone-cli
phone devices
phone doctor
phone snapshot
```

グローバルインストールせずに `npx -y phone-cli devices` で実行することもできます。グローバルインストールを行うと、`phone` バイナリと `phone-cli` エイリアスの両方が利用可能になります。


**高速な繰り返し実行。** コマンドごとに `npx phone-cli` を実行すると毎回約 3.5 秒のパッケージ解決オーバーヘッドが発生し、2〜3 秒で自動的に非表示になる動画プレイヤーのコントロールなどを見逃す可能性があります。`npm install -g phone-cli` でグローバルインストールし（バイナリ起動は約 12 ms）、`phone daemon start` と `--daemon`（または `PHONE_CLI_DAEMON=1`）を使ってデバイスセッションを常駐させておくと、スナップショットを約 500 ms で取得できます。

ビルド済みの npm および GitHub Release バイナリは macOS（`arm64`、`x64`）、Linux（`x64`）、Windows（`x64`）向けに提供されています。Linux（`arm64`）では Rust によるソースビルドが必要です（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。

## v0.7.9 の収録内容

[github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli) の `phone-cli` `v0.7.9` には、全 28 個のフラットな CLI コマンド、`--format <compact|markdown|json>`（エイリアス `md`）、全 4 個の同梱スキルファイル、および全 16 個の MCP ツール名（stdio またはループバック Streamable HTTP 経由）が含まれています：

- **専用の `phone no-thanks` コマンド（`v0.7.1`）。** Android の「設定 > アプリ情報」または iOS SpringBoard ホーム画面の長押しを通じて、選択したローカルの iPhone または Android 端末から Claude（`com.anthropic.claude`）をアンインストール（25 以上の言語に対応した複数ページ探索と厳格な識別・安全拒否機能付き）し、削除を確認します。直接 OS アンインストールを確定するには `--direct`（`--confirm`）を指定します。

- **永続ウォームローカルデーモンと常駐 Android Helper DEX（`v0.7.0`）。** `phone daemon start|stop|status` は所有者専用の Unix ソケット（`$XDG_RUNTIME_DIR/phone-cli/daemon.sock` または `~/.phone-cli/daemon.sock`、Windows では 256 ビット Bearer トークン付きループバック TCP）越しにデバイスセッションをウォーム状態に保ち、`--idle-secs` による自動終了（既定 `300`、`0` で無効）と OS の `File::try_lock()` 保護を備えます。ローカルコマンドで `--daemon`（または `PHONE_CLI_DAEMON=1`）と任意の `--daemon-sock`（`PHONE_CLI_DAEMON_SOCK`）を渡してください。Android では MIT ライセンスの常駐 Helper DEX（`classes.dex`、既定で `PHONE_CLI_ANDROID_DEX` またはローカルキャッシュから専用パイプ `--stdio` 経由で検出）が Wi-Fi ADB、USB ADB、Android エミュレータでの読み取りと操作を高速化し、不在時は標準 `adb` にフォールバックします。
- **サーバーレス・ゼロデーモンの USB / Wi-Fi トランスポート（`v0.7.0`）。** 純 Rust 実装の Direct ADB（`--direct-adb` / `PHONE_CLI_DIRECT_ADB=1`）は外部 `adb` デーモンなしで USB バルク（`nusb`）およびワイヤレス ADB TLS 1.3（`STLS`）上で AOSP ADB プロトコルを直接通信し、`phone android pair <host:port> <code>`（または `--code-env <ENV_VAR>` / `PHONE_CLI_PAIRING_CODE`）で TLS 1.3 + Ed25519 SPAKE2 ワイヤレスデバッグのペアリングを行います。組み込み `usbmuxd`（`--embedded-usbmuxd` / `PHONE_CLI_EMBEDDED_USBMUXD=1`、Linux で `/var/run/usbmuxd` がない場合に自動有効化）は所有者専用の `AF_UNIX` ソケットと `~/.config/phone-cli/lockdown/` を使用し、Linux ホスト上の `usbmuxd` システムデーモンを不要にします。認証済み iOS 27+ RemotePairing（`phone devices pair-remote <host[:port]>` および `--ios-host <host[:port]>` / `PHONE_CLI_IOS_HOST`）は `usbmuxd` や Bonjour なしで直接 Wi-Fi または Tailscale TCP 接続し、`0600` 権限の認証情報を `~/.phone-cli/ios-remote-pairings/` に保存します（通常コマンドで自動ペアリングは行いません）。
- **Streamable HTTP MCP と単一ドライバーデバイスリースによるマルチエージェント並行実行。** `phone mcp --http [127.0.0.1:8788]` はループバック専用の Streamable HTTP MCP サーバー（`POST`/`GET`/`DELETE /mcp`）を `Mcp-Session-Id` セッション分離、DNS リバインディング保護、任意の `--bearer-token-env <ENV_VAR>` 認証付きで提供します。`phone mcp add`（エイリアス `phone add-mcp`、`--print-config`）は Claude Code、Cursor、Codex、Pi 向けのクライアント設定スニペットをネットワーク通信なしで出力します。トップレベルの `phone claim` / `phone release`（`v0.7.2`）と `phone lease acquire|renew|release|status`（`v0.7.0`）は同じ `~/.phone-cli/leases.json` ストア（単調増加フェンシングトークン、期限切れ・終了済み PID の自動回収）を共有し、CLI・デーモン・MCP 全体で `--lease <token>` および `--wait-secs <0..3600>` により強制されます。非 TTY パイプ、CI、JSON、MCP 実行時は対話的な stderr 通知を抑止します。
- **オプトイン・キー不要のローカルハイブリッドビジョンと Set-of-Mark オーバーレイ（`v0.7.0`）。** `phone setup vision`（エイリアス `phone vision <setup|status>`）は、`Apache-2.0` / `MIT` ライセンス限定の ONNX OCR および UI 検出モデルを正確なバイト長と `SHA-256` で検証して `~/.cache/phone-cli/vision/`（`PHONE_CLI_VISION_DIR`）にダウンロードします。`phone snapshot` と `phone read` に `--read <tree|hybrid>`（ネイティブのアクセシビリティツリーと macOS Apple Vision、`ORT_DYLIB_PATH` / `PHONE_CLI_VISION_ONNX_BIN` 経由のオプトインローカル ONNX Runtime、ローカル `tesseract`、組み込み純 Rust コントラスト UI ボックス検出器を統合）および純 Rust による Set-of-Mark `e0..eN` PNG オーバーレイ用の `--som` / `--som-out <path>` を追加しました（ローカル限定；MCP では `som: true` のときにインライン `image` ブロックを返します）。
- **アウトオブプロセスの Linux `x86sim` Apple シミュレータドライバー（`v0.7.0`）。** `x86_64` Linux 上でユーザーが別途インストールした `x86sim` シミュレータ（iOS、iPadOS、tvOS、watchOS、visionOS）を `X86SIM_BIN` または `PATH` 上の `x86sim`（あるいは `--x86sim-bin`、ループバック `--x86sim-url` / `X86SIM_URL`、`--x86sim-sock` / `X86SIM_SOCK`）経由で自動検出します。GPL コードのリンクや同梱は一切行わず、厳格に別プロセスとして呼び出します。
- **Tier 3 ネイティブ macOS デスクトップ制御（`v0.7.0`）。** macOS で `--platform macos`（エイリアス `mac`、`desktop`、または `-d macos`）を指定すると、Apple の `AXUIElement`、`CGEvent`、`/usr/sbin/screencapture` API を通じてローカルデスクトップアプリを検査・操作でき、同じ世代管理 `{ ref, seq }` 参照、`--som` オーバーレイ、修飾キーショートカット（`cmd+c` など）を利用できます。macOS のアクセシビリティ権限（スクリーンショットや `--som` には画面収録権限も）が必要で、ローカル専用（`--cloud` やモバイル向けトランスポートフラグとは併用不可）、暗黙のスマホ自動選択を乗っ取ることはなく、Streamable HTTP MCP 経由では Bearer 認証（`phone mcp --http --bearer-token-env <VAR>`）が必須です。
- **Apple シミュレータ、Android TV、Fire TV、Wear OS、`vphone` 3.x にまたがるマルチデバイス分類（`v0.7.0`）。** `xcrun simctl` の `deviceTypeIdentifier` を保持することで、名前変更された Apple シミュレータ（iPhone、iPad、Apple TV、Apple Watch、Vision Pro）でも正確な `formFactor` と `deviceOs` の分類を維持し、Android TV、Fire TV、Wear OS、ローカル `vphone-cli` 3.x ゲスト、Linux `x86sim` シミュレータと統一的に扱います。
- **Live View オーバーレイ、マルチエージェントスキル、Mac WDA、録画機能。** `phone live` のブラウザ限定タップリング・スワイプ軌跡・アクションバナー・停止ボタン、`phone skill install` の 8 つのローカルエージェントルート自動検出、`phone wda` の macOS Xcode WDA 自動セットアップとインプロセス `usbmuxd` フォワーディング、`phone devices rename` / `phone devices wifi`、`phone snapshot --screenshot` / `phone read --screenshot`、iOS 27+ WebKit Inspector `--cdp-compat` 対応の `phone browser`（`phone cdp`）、`phone map`、`phone walk`、`phone record`、`phone watch` を備えています。

## 対応プラットフォーム

`phone-cli` は、ネイティブ iOS 27+ アクセシビリティツリーと HID 入力、USB／Wi-Fi／エミュレーター経由の Android `adb` 操作、世代管理された `{ ref, seq }` スナップショット参照、組み込みのエージェントスキルと MCP、オプションの `--cloud` フラグを 1 つの CLI に統合しています。

| 対象 | 接続方式と OS | 画面読み取りと入力 | ブラウザー検査 | アカウントと料金 |
| --- | --- | --- | --- | --- |
| 実機 iPhone（iOS 27+） | USB、Wi-Fi、または Tailscale が単一の `phone` バイナリに直接組み込まれています（ペアリング済み USB iPhone での CLI Wi-Fi 自動有効化、`usbmuxd` や Bonjour 不要の認証済み RemotePairing `phone devices pair-remote <host[:port]>` / `--ios-host <host[:port]>`、Linux で `/var/run/usbmuxd` が不在時または `--embedded-usbmuxd` 指定時の組み込み `usbmuxd` に対応）。ビルド済みバイナリは macOS（`arm64`、`x64`）、Linux（`x64`）、Windows（`x64`）向けに提供され、Linux（`arm64`）は Rust でソースビルドします。Xcode、WebDriverAgent、Apple Developer 署名、別個の `phone-ios` バイナリは不要です。 | Mac の iPhone ミラーリングウィンドウをキャプチャせずに、ネイティブ HID タッチとキーボード入力（および任意のローカル `--read hybrid` / `--som` ビジョンオーバーレイ）で iOS アクセシビリティツリーを直接読み取ります。 | Safari と WebView の WebKit Inspector（オプションの `--cdp-compat` ブリッジ付き）。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| 実機 iPhone（iOS 27 未満）および Xcode シミュレータ | Xcode をインストールした macOS 上で、`phone wda start`（または `phone wda start --simulator`）が iOS 27 未満の iPhone および起動済み iOS/iPhone シミュレータ向けに Lusor の `apps/ios-wda` ランナーを自動ビルド・起動・インプロセス転送します（`usbmuxd`、`iproxy` 不要）。`phone devices` は `simctl` `deviceTypeIdentifier` を保持し、名前変更された iPhone、iPad、Apple TV、Apple Watch、Vision Pro シミュレータを正確に分類します。`--wda-url <url>` は分離トンネル、USB `iproxy`、またはシミュレータ経由で Lusor の `apps/ios-wda` ランナー（標準 Appium WebDriverAgent ではなく `/state` と `/inputs/launch` を公開）に接続します。 | `{ ref, seq }` 参照、タップ、入力、スワイプ、スクロール、統合 `snapshot --screenshot`、任意のローカル `--read hybrid` / `--som` で iOS アクセシビリティツリーを読み取ります。 | ブラウザ / CDP 検査にはネイティブ iOS 27+ または Android を使用してください。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| ローカル `vphone-cli` 3.x 仮想 Apple デバイス | フル SIP が有効で Xcode がない Apple Silicon Mac 上で、`phone devices` が `~/.vphone/machines/*/vphone.sock`（および Launchpad ソケット）から実行中の `vphone-cli` 3.x VM を自動検出します。`--vphone-sock <path>` またはループバック `--vphone-url http://127.0.0.1:<port>`（`VPHONE_API_TOKEN`）でも接続可能です。 | ネイティブ iOS アクセシビリティツリー（`ui.tree`）を読み取り、世代管理された `{ ref, seq }` 参照、HID タッチ、Unicode 入力、ハードウェアキー、FrontBoard URL 起動、PNG スクリーンショットに対応します。 | ブラウザー／CDP 検査には実機 iOS 27+ または Android を使用してください。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| Linux `x86sim` Apple シミュレータ（オプションの外部ツール） | `x86_64` Linux で `x86sim` を別途インストールしている場合、`phone devices` は `X86SIM_BIN` または `PATH` 上の `x86sim`（あるいは `--x86sim-bin`、ループバック `--x86sim-url`、`--x86sim-sock`）経由で iOS、iPadOS、tvOS、watchOS、visionOS シミュレータを自動検出し、`x86sim` がない場合は安全にスキップします。GPL コードのリンクや同梱なしで厳格にアウトオブプロセス実行します。 | 世代管理 `{ ref, seq }` 参照、タップ、入力、スワイプ、スクロール、TV リモコンおよび Watch クラウンキー、アプリ/URL オープン、PNG スクリーンショットでシミュレータのアクセシビリティツリーを読み取ります。 | ブラウザ / CDP 検査には物理 iOS 27+ または Android を使用してください。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| 実機 Android およびエミュレータ（スマートフォン、タブレット、Android TV、Fire TV、Wear OS） | USB `adb`、ワイヤレスデバッグまたは Wi-Fi 経由の `adb connect`、Android エミュレータ、または外部 `adb` デーモン不要のサーバーレス純 Rust Direct ADB（`nusb` USB + ワイヤレス TLS 1.3 の `--direct-adb` および `phone android pair` SPAKE2）。任意の常駐 MIT Helper DEX で読み取りと操作を高速化します。`phone devices` と `phone doctor` の実行時に `formFactor` と `deviceOs`（`android`、`android-tv`、`fire-tv`、`wear-os`）を自動検出します。 | `{ ref, seq }` 参照（および任意のローカル `--read hybrid` / `--som`）、十字キーナビゲーション用の `[focused]` 状態バッジ、TV リモコンおよび Wear OS キー、ASCII/Unicode 入力で Android UI アクセシビリティツリーを読み取ります。 | Chrome と WebView の CDP（`phone browser call` を含む）。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| ネイティブ macOS デスクトップ（`--platform macos`、Tier 3） | macOS 上で `--platform macos`（エイリアス `mac`、`desktop`）または `-d macos` によりローカル限定で明示的に指定します（`--cloud` やモバイル用トランスポートフラグと併用不可；Streamable HTTP MCP 経由では Bearer 認証が必須）。macOS のアクセシビリティ権限（スクリーンショットや `--som` には画面収録権限も）が必要です。 | `AXUIElement` 経由で macOS アプリのアクセシビリティツリーを `{ ref, seq }` 参照付きで読み取り、`CGEvent` でクリック・入力・スクロール・修飾キーショートカットを実行し、`/usr/sbin/screencapture` でメインディスプレイの PNG スクリーンショットと `--som` オーバーレイを取得します。 | ネイティブアクセシビリティツリーによるデスクトップアプリ検査（モバイルブラウザ/CDP には iOS 27+ または Android を使用）。 | ローカル無料、アカウント不要、モデル API キー不要、テレメトリなし。 |
| オプション `--cloud` | `LUSOR_API_KEY` を使用し、ホストされた Lusor Cloud iPhone および Cloud Android に対して同じフラットな操作コマンドを実行します。 | 同じ操作コマンド、`{ ref, seq }` 参照、`phone mcp` ツールを用いて、実際の App Store／Play Store アプリによる無人実行、Linux からのアクセス、並列実行が可能です。 | `phone --cloud --device <id> browser ws`（または `cdp ws`）で Cloud Android の CDP WebSocket URL を取得できます（`tabs`、`eval`、`url`、`call` はローカル専用）。 | `--cloud` を指定した場合のみ、オプションの Lusor Cloud アカウントとクレジットが必要です。 |

ネイティブ iOS 27+ アクセシビリティツリーと HID 入力は単一の `phone` バイナリに直接組み込まれており、Xcode、WebDriverAgent、別体の `phone-ios` バイナリはいずれも不要です。`PHONE_IOS_DRIVER_BIN` は引き続きオプションの上書き設定として利用でき、`--wda-url <url>` は旧世代の iOS ランナーや Xcode シミュレーターに対応し、ローカルの `vphone-cli` 3.x VM は `vphone.sock` 経由で自動検出されます（`--vphone-sock` やループバック `--vphone-url` での直接指定も可能）。Carryseed は OCR 専用画面で暗号化された App Store アプリを扱えない独立したローカル Mac iOS ユーザーランドサンドボックスですが、`phone-cli` はネイティブアクセシビリティツリーと世代管理参照を備え、実機 iPhone、Xcode シミュレーター、ローカル `vphone-cli` 3.x VM、Android、`--cloud` を貫く単一の CLI 兼 MCP として機能します。

## 1プロンプトでのエージェント設定

### セットアッププロンプトをコピー

このプロンプトを Claude Code、Codex、Cursor、Gemini CLI、OpenClaw、Hermes、または Pi に貼り付けてください（MIT、アカウント不要、モデル API キー不要）：

```text
Install MIT phone-cli (`npm install -g phone-cli`, or run each command with `npx -y phone-cli`, zero account or LLM API key required), register the skill (`phone skill install`), run `phone doctor` and `phone devices`, and walk me through connecting my iPhone (iOS 27+ over USB, Wi-Fi, or Tailscale, or WDA/Simulator), Android (Wi-Fi, USB, or Emulator), or local vphone-cli 3.x device using https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/onboarding.md and https://github.com/lusor-ai/phone-cli/blob/main/skills/phone/install.md. When multiple agents share a device, claim it first with `phone claim <device> --ttl 120 --holder <agent>` and release it afterward with `phone release <device> --token <token>`.
```

### そのまま使える `AGENTS.md` スニペット

Claude Code、Codex、Cursor、Pi がセッションをまたいで既定で `phone-cli` を使うように、プロジェクトの `AGENTS.md`（または `CLAUDE.md`）にこの短いブロックを追加してください：

```markdown
## Mobile devices (phone-cli)

Use `phone` (`phone-cli`, MIT, zero account or model key) as the default tool for real iPhones (iOS 27+ USB, Wi-Fi, or Tailscale; older iOS and Xcode Simulators via `phone wda` or `--wda-url`), Android phones and emulators (Wi-Fi, USB, or Direct ADB), and local `vphone-cli` 3.x guests.

- Run `phone devices` to list ready targets (or `phone doctor` if none appear).
- When running parallel agents against a shared device, claim it first with `phone claim <device> --ttl 120 --holder <agent> --json`, pass `--lease <token>` on commands, and finish with `phone release <device> --token <token>`.
- Read screens with `phone snapshot -i` (or `phone read -i`), then act using generational refs (`phone tap eN --seq <n>`, `phone type "text" --ref eN --seq <n>`). Always take a fresh `phone snapshot -i` after a screen change or `stale_ref` error.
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

`phone mcp` はローカルで stdio JSON-RPC 2.0 MCP サーバーを起動します（`--cloud` を渡すと Lusor Cloud 端末に対して動作します）。マルチエージェント並行実行には、`phone mcp --http [127.0.0.1:8788]`（任意で `--bearer-token-env <ENV_VAR>`）を渡すことで、`Mcp-Session-Id` セッション分離と `Host`/`Origin`/`Sec-Fetch-Site` DNS リバインディング保護を備えたループバック専用の Streamable HTTP MCP サーバー（`POST`/`GET`/`DELETE /mcp`）を起動できます。どちらのトランスポートも 16 個の MCP ツール名（`tools/list` に一覧表示される 15 ツール + 後方互換の `phone_cdp` エイリアス）を公開します：

- **コア制御およびブラウザ（13 ツール名）。** `phone_devices`、`phone_doctor`、`phone_snapshot`、`phone_read`、`phone_tap`、`phone_type`、`phone_swipe`、`phone_scroll`、`phone_press`、`phone_open`、`phone_screenshot`、`phone_browser`（`phone_cdp` をエイリアスとして維持）。`phone_snapshot` と `phone_read` は `read: "tree" | "hybrid"` および `som: true`（ローカル限定）を受け付けて Set-of-Mark PNG 画像ブロックを添付でき、デバイスツールはマルチエージェントロック用の `lease` / `waitSecs` および Wi-Fi / Tailscale 経由のペアリング済み iOS 27+ RemotePairing 用 `ios_host` を受け付けます。
- **読み取り専用インラインアプリマップ（3 ツール）。** `phone_map_show`、`phone_map_route`、`phone_map_validate`。これら 3 つの `phone_map_*` MCP ツールは安全のためインラインの `map` JSON オブジェクトのみを受け付け、ホスト側のファイル `path` 引数を拒否します。ディスク上のファイルを読み込む場合はローカル CLI の `phone map` を使用してください。

`phone mcp add [all|claude|cursor|codex|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]`（エイリアス `phone add-mcp`）で任意のクライアント向けにネットワーク不要の設定スニペットを出力するか、ワンクリックまたは 1 行でインストールできます：

- **Cursor:** [Cursor にインストール](https://cursor.com/en/install-mcp?name=phone-cli&config=eyJjb21tYW5kIjoibnB4IiwiYXJncyI6WyIteSIsInBob25lLWNsaSIsIm1jcCJdfQ==)
- **VS Code:** [VS Code にインストール](https://insiders.vscode.dev/redirect/mcp/install?name=phone-cli&config=%7B%22type%22%3A%22stdio%22%2C%22command%22%3A%22npx%22%2C%22args%22%3A%5B%22-y%22%2C%22phone-cli%22%2C%22mcp%22%5D%7D)
- **Pi:** `pi install npm:pi-phone-cli` を実行（21 個のフラットな `phone_*` ツール、`/phone` コマンド、同梱 `SKILL.md` を備えた依存関係ゼロのネイティブ Pi 拡張機能）
- **Claude Code マーケットプレイス:** `/plugin install phone-cli --marketplace lusor-ai/phone-cli` を実行

```bash
# Print ready-to-paste MCP client snippets (stdio or Streamable HTTP)
phone mcp add
phone mcp add claude --http http://127.0.0.1:8788/mcp

# Run loopback Streamable HTTP MCP server for concurrent agents
phone mcp --http 127.0.0.1:8788 --bearer-token-env PHONE_MCP_TOKEN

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
| `--platform <ios\|android\|macos>` | デバイス解決を `ios`（`iphone` も可）、`android`、または `macos`（ローカル限定のネイティブ macOS デスクトップ制御用エイリアス `mac`、`desktop`）に制限します。 |
| `--direct-adb` | 外部 `adb` デーモンなしで USB（`nusb`）およびワイヤレス ADB TLS 1.3（`STLS`）上の組み込みサーバーレス純 Rust Direct ADB を使用します（`PHONE_CLI_DIRECT_ADB=1` でも可）。 |
| `--embedded-usbmuxd` | 所有者専用の Unix ソケット上で組み込み `usbmuxd` USB マルチプレクサを使用します（`PHONE_CLI_EMBEDDED_USBMUXD=1` でも可；Linux で `/var/run/usbmuxd` がない場合は自動使用、`0` で無効化）。 |
| `--ios-host <ip-or-host[:port]>` | `usbmuxd` や Bonjour なしで、Wi-Fi または Tailscale 上の認証済み RemotePairing によりペアリング済み iOS 27+ 端末を直接指定します（`PHONE_CLI_IOS_HOST` でも可、既定ポート `49152`）。先に `phone devices pair-remote` でペアリングしてください。 |
| `--wda-url <url>` | ネイティブ iOS 27+ の代わりに、分離トンネル、USB `iproxy`、または iOS シミュレータ経由で Lusor の `apps/ios-wda` ランナー URL（標準 Appium WebDriverAgent ではなく `/state` と `/inputs/launch` を公開）に接続します。 |
| `--vphone-sock <path>` | ローカルの `vphone-cli` 3.x Unix ソケット（`vphone.sock`、`VPHONE_SOCK` でも設定可）に直接接続します。 |
| `--vphone-url <url>` | ループバック専用の `vphone-cli` 3.x HTTP RPC エンドポイント（`http://127.0.0.1:<port>`、オプションで `VPHONE_API_TOKEN`、`VPHONE_API_URL` でも設定可）に接続します。非ループバック URL は拒否されます。 |
| `--x86sim-bin <path>` | Linux で厳格にアウトオブプロセス実行する任意のユーザーインストール `x86sim` バイナリを上書きします（`X86SIM_BIN` でも設定可；既定は `PATH` 上の `x86sim`）。 |
| `--x86sim-url <url>` | ループバック専用の `x86sim` HTTP 制御エンドポイント（`http://127.0.0.1:<port>`、任意の `X86SIM_TOKEN`；`X86SIM_URL` でも設定可）に接続します。非ループバック URL は拒否されます。 |
| `--x86sim-sock <path>` | ローカルの `x86sim` Unix 制御ソケットに接続します（`X86SIM_SOCK` でも設定可）。 |
| `--cloud` | `LUSOR_API_KEY` を用いて Lusor Cloud 端末に対してコマンドを実行します。 |
| `--daemon` | 対象のローカルコマンドを永続ウォームローカルデーモン経由で実行します（`PHONE_CLI_DAEMON=1` でも可）。 |
| `--daemon-sock <path>` | デーモンの Unix ソケットパス（または Windows TCP 記述子パス；`PHONE_CLI_DAEMON_SOCK` でも可）を上書きします。 |
| `--humanize` | `tap`、`type`、`swipe`、`scroll`、`swipe-catch` で自然なタッチ動作を使用します（イーズイン・イーズアウトの曲線スワイプ、要素内に収めたタップの微調整とホールド、自然なタイピングリズム；`PHONE_CLI_HUMANIZE=1` でも可、既定オフ）。 |
| `--session <name>`, `--id <name>` | `~/.phone-cli/sessions/` に保存される既定の端末別セッション名を上書きします。 |
| `--lease <token>` | リース中のデバイスを操作する際、`phone claim` または `phone lease acquire` が返した有効なデバイスリーストークンを渡します。 |
| `--wait-secs <0..3600>` | リース中のデバイスが空くまで即座に失敗せず最大 `N` 秒待機します。 |
| `--format <compact\|markdown\|json>` | 出力形式を選択します（`compact`、`markdown`、`md`、`json`。`phone map show` は `mermaid` にも対応）。 |
| `--json` | コンパクトテキストの代わりに厳密な JSON を出力します。 |

### コマンド

全 28 個のフラットな CLI コマンド：

| コマンド | 構文 | 説明 |
| --- | --- | --- |
| `devices` | `phone devices [rename <id-or-name> <alias> \| rename <id-or-name> --clear \| unname <id-or-name> \| wifi [id-or-name] \| pair-remote <host[:port]> [--pin <6-digits> \| --pin-env <ENV_VAR>] [--udid <id>] [--usb] \| unpair-remote <id-or-host>]` | 接続済みのローカル Apple デバイス（iPhone、iPad、`simctl` `deviceTypeIdentifier` を保持したシミュレータ、`vphone-cli` 3.x 仮想 iOS/iPadOS/tvOS/watchOS/visionOS ゲスト、保存済み iOS 27+ RemotePairing エンドポイント、アウトオブプロセス Linux `x86sim` シミュレータ）、Android デバイス（スマートフォン、タブレット、Android TV、Fire TV、Wear OS）、または `--cloud` によるワークスペースデバイスを一覧表示し、コンパクト・Markdown・JSON 出力に `formFactor` と `deviceOs` メタデータを含めます。カスタムエイリアスの保存（`~/.phone-cli/devices.json`）、iPhone Wi-Fi lockdown アクセスの有効化、iOS 27+ RemotePairing の Wi-Fi / Tailscale ホストの明示的なペアリング・解除（`~/.phone-cli/ios-remote-pairings/`）も行えます。 |
| `doctor` | `phone doctor [ios\|android\|macos\|cloud]` | `ios`、`android`、`macos`、または `cloud` のドライバー健全性、トランスポート準備状況（Direct ADB、組み込み `usbmuxd`、macOS アクセシビリティ・画面収録権限、ローカルビジョンバックエンド、macOS 上の `phone wda start` ヒントを含む）、および認証情報を確認します。 |
| `wda` | `phone wda setup [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--timeout-s <n>]` / `phone wda start [--port <n>] [--simulator] [--team <id>] [--bundle-prefix <id>] [--wda-source <dir>] [--rebuild] [--foreground] [--timeout-s <n>]` / `phone wda stop [--port <n>] [--timeout-s <n>]` / `phone wda status [--port <n>]` | iOS 27 未満の iPhone（インプロセス `usbmuxd` 転送付き）および起動済み iOS/iPhone シミュレーター向けの macOS Xcode WebDriverAgent 自動セットアップ・ライフサイクル管理ツール。ローカル専用、CLI 専用です。 |
| `snapshot` | `phone snapshot [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]`（エイリアス `phone tree`） | アクティブな UI アクセシビリティツリーを読み取り、`seq` と `e0..eN` 要素参照を付与します。`-i` で操作可能な要素のみ、`--read hybrid` でキー不要のローカルビジョン検出を統合、`--som`（または `--som-out <path>`）で Set-of-Mark `e0..eN` PNG オーバーレイを生成（`--read tree` 指定時を除き `--read hybrid` を暗黙有効化；ローカル限定）、`--screenshot` で同じ呼び出し内で PNG スクリーンショットを取得します。 |
| `read` | `phone read [-i] [--read tree\|hybrid] [--som] [--som-out <path>] [--screenshot [path]] [--base64]` | アクティブな画面を既定で簡潔な Markdown として読み取り（`--format compact` または `--json` で上書き可）、任意の `--read hybrid`、`--som` オーバーレイ（ローカル限定）、`--screenshot` 撮影に対応します。 |
| `tap` | `phone tap <ref> [--seq <n>]` / `phone tap <x> <y>` / `phone tap --text\|--desc\|--res <val> [--index <n>]` | オプションの `seq` ガード付きスナップショット参照、正確な座標、または 0 始まりのライブセレクターでタップします。 |
| `type` | `phone type [<text>] [--ref <eN> [--seq <n>] \| --text\|--desc\|--res <val> [--index <n>]] [--clear] [--submit]` | フォーカス中の入力欄または指定した要素に ASCII／Unicode テキストを入力します。オプションの `seq` ガード、0 始まりのセレクター `--index`、クリア、送信に対応します。`<text>` を省略するか `""` を渡して `--clear` を指定すると、入力欄をクリアして何も入力しません。 |
| `swipe` | `phone swipe <x1> <y1> <x2> <y2> [--ms <n>]` / `phone swipe <up\|down\|left\|right> [--ms <n>]` | 座標指定または方向指定のスワイプを実行します。任意のミリ秒単位の所要時間（`--ms`、`1`〜`60000`、既定 `300`）と任意の `--humanize` に対応します。 |
| `swipe-catch` | `phone swipe-catch <up\|down\|left\|right\|x1 y1 x2 y2> [--ms <1..5000>] [--catch-after-ms <0..300>] [--catch-hold-ms <100..300>] [--catch-back-px <0..5000>]` | 画面境界内でスクロール慣性をきれいに止めるため、ガード付きフリックスワイプに続いてキャッチ停止を実行します（ローカル限定；Android ではデバイス上の Helper DEX `swipe_catch`、iOS ではネイティブの離指前ホールドまたは WDA キャッチ、その他ではホスト側フォールバックを使用；`--humanize` 対応）。 |
| `scroll` | `phone scroll <up\|down\|left\|right> [--amount <0.05..0.95>]` | 画面に対する割合を指定して一方向にスクロールします（推奨 `0.05`〜`0.95`、許容範囲 `(0.0, 1.0]`、既定 `0.6`、任意で `--humanize`）。キャッシュされたスナップショットが利用可能な場合、既定の開始点または終了点が最大の可視スクロール可能領域から外れるときは、ジェスチャーがその領域内に収まるようにします。 |
| `press` | `phone press <key>` | 基本キー（`home`、`back`、`enter`、`backspace`、`tab`、`escape`、`up`、`down`、`left`、`right`、`recent`、`search`、`volume-up`、`volume-down`、`power`）、TV 十字キー／メディアリモコンキー（`dpad_up`、`dpad_down`、`dpad_left`、`dpad_right`、`dpad_center`/`select`/`ok`、`menu`、`play_pause`、`media_play`、`media_pause`、`media_next`、`media_prev`、`rewind`、`fast_forward`、`channel_up`、`channel_down`、`mute`、`captions`、`guide`、`info`）、または Wear OS／Watch キー（`stem_primary`/`crown`/`watch_button`、`stem_1`、`stem_2`、`stem_3`、`sleep`、`wakeup`）を送信します。 |
| `open` | `phone open <app-or-url>` | バンドル ID、パッケージ名、アプリエイリアス、または URL でアプリを起動します。 |
| `no-thanks` | `phone no-thanks [--direct]` | 設定アプリまたはホーム画面長押し経由で、接続中の iPhone または Android スマートフォンから Claude（`com.anthropic.claude`）をアンインストールし（`--direct` で直接アンインストールを確定）、削除を確認します。 |
| `screenshot` | `phone screenshot [path] [--base64]` | 指定パスまたは既定ファイルパスに PNG スクリーンショットを保存するか、`--base64` で Base64 エンコードされた PNG データを出力します。 |
| `browser` (`cdp`) | `phone browser <tabs\|ws\|url [new-url]\|eval <js>\|call <method> [params-json]> [--port <n>] [--tab <id-or-index>] [--protocol <webkit\|cdp>] [--cdp-compat]` | Android Chrome/WebView および iOS 27+ WebKit Inspector ブリッジ間で、ブラウザーのタブ検査、WebSocket エンドポイントの出力・配信、JavaScript の評価、URL の取得・遷移、生の JSON-RPC 呼び出しを実行します。`--protocol <webkit\|cdp>` と `--cdp-compat` は `phone browser ws` のみに適用されます（`--protocol webkit` と `--cdp-compat` の併用は不可）。`--cloud` モードでは、`--device <id>` 付きの `ws` のみ対応します（Cloud Android CDP WebSocket URL）。 |
| `map` | `phone map <show\|route\|validate\|sanitize\|record> ...` | 正規の `app-map.json` ファイルに対して、描画（`--format compact\|markdown\|json\|mermaid`）、経路探索（`--to`、`--app`、`--from-title`、`--max-depth`）、検証（`--strict`）、PII や生座標エッジの除去（`--out`、`--in-place`、`--drop-points`）、または記録（`--out`、`--steps`、`--interval-ms`、`--sanitize`、ローカル専用）を行います。 |
| `walk` | `phone walk [--app <app>] [--max-steps <n>] [--max-depth <n>] [--out <path>] [--checkpoint <path>] [--resume <path>] [--sanitize] [--dry-run]` | LLM API キー不要、安全拒否リストとアトミックなチェックポイント（`0600`）付きで、BFS によりローカルアプリを探索します。ローカル専用です。 |
| `live` | `phone live [--port <0..65535>] [--interval-ms <100..10000>] [--read-only] [--open]` | ローカルの `127.0.0.1` ブラウザー Live View を起動します。インタラクティブ要素オーバーレイ、ブラウザーおよびローカル CLI/MCP 両操作向けのブラウザー専用アニメーション付きタップリング・方向付きスワイプ軌跡・上部アクションバナー（スクリーンショットはクリーン）、ワンクリック停止ボタン、CSRF 保護付き操作 UI、コピー可能な `phone` コマンドを備えます。ローカル専用です。 |
| `record` | `phone record [--out <dir>] [--max-steps <1..500>] [--interval-ms <200..10000>] [--duration-s <1..600>] [--video] [--audio [--audio-device <name>]] [--sanitize] [--script]` | タイムスタンプ付き UI ステップ（`0600` の `steps.json`）と PNG キーフレームをプライベートな `0700` ディレクトリへ記録します。オプションで `recording.mp4`、`audio.wav`、PII 墨消し、`0700` の `replay.sh` を生成可能です。ローカル専用（`--cloud` は拒否）。録画プロセスが途中で強制終了された場合は、新しい `--out` ディレクトリを使用するか、録画プロセスが動いていないことを確認した上で `.phone-record.lock` を削除してください。 |
| `watch` | `phone watch <recording-dir-or-video> [--ocr auto\|tesseract\|byok\|none] [--transcribe auto\|whisper\|none] [--byok-url <url>] [--byok-model <name>] [--max-frames <1..500>] [--fps <0.1..10.0>] [--loop-threshold <2..20>] [--out <path>] [--format compact\|markdown\|json]` | `phone record` ディレクトリまたは単体の動画ファイルを純粋な Rust でオフライン解析し、シーン変化や停滞・周期 2〜4 のループを検出します。オプションでローカル `tesseract` OCR、ローカル Whisper 音声文字起こし（`PHONE_CLI_WHISPER_MODEL`）、オプトインの BYOK ビジョン OCR（`https://` またはループバック `http://` の `--byok-url`、`--byok-model`、および `PHONE_CLI_API_KEY` または `OPENAI_API_KEY` を使用。それ以外はネットワーク通信ゼロ）に対応します。ローカル専用、CLI 専用（`--cloud` は拒否）。 |
| `setup vision`（`vision`） | `phone setup vision [--model default\|ppocr-en\|ui-det\|all\|<id>] [--dir <path>] [--status] [--dry-run]` / `phone vision status [--dir <path>]` | オプトインの `Apache-2.0` / `MIT` ローカル ONNX OCR・UI 検出モデルをダウンロードして `SHA-256` 検証の上 `~/.cache/phone-cli/vision/`（`PHONE_CLI_VISION_DIR`）へ保存するか、ローカルビジョンバックエンドの準備状況（`apple-vision`、`onnx-runtime`、`tesseract`、`contrast-ui-box`）を確認します。 |
| `android pair` | `phone android pair <host:port> (<code> \| --code-env <ENV_VAR>)` | 外部 `adb` バイナリなしで純 Rust により TLS 1.3 + Ed25519 SPAKE2 で Android ワイヤレスデバッグを直接ペアリングします（`PHONE_CLI_PAIRING_CODE` も参照）。 |
| `skill` | `phone skill [show\|install] [--agent claude\|codex\|cursor\|gemini\|openclaw\|hermes\|pi] [--scope user\|project] [--target\|--dir <dir>]` | 同梱されている 4 つの `phone-cli` エージェントスキルファイル（`SKILL.md`、`onboarding.md`、`install.md`、`setup-prompt.md`）を表示またはインストールします。`--agent` と `--target`/`--dir` を省略すると、インストール済みのローカルエージェントディレクトリを自動検出し（存在しない場合は `.agents/skills/phone/SKILL.md` へフォールバック）、すべてのインストール先パスを報告します。 |
| `claim` | `phone claim [device] [--ttl-secs <1..86400> \| --ttl <1..86400>] [--holder <label>] [--pid <pid>] [--wait-secs <0..3600>] [--force]` | 明示指定または唯一の待機中デバイスに対する排他的ローカル単一ドライバーリースを取得します（`~/.phone-cli/leases.json` で管理）。別エージェントが保持中の場合は `--force` を指定しない限り現在の保持者・PID・残り TTL を示す `device_leased` で失敗します。 |
| `release` | `phone release [device] [--token <token> \| --lease <token>] [--force]` | `--token` またはグローバル `--lease` で有効なローカルデバイスリースを解放するか、明示的な `<device>` と `--force` で強制クリアします。 |
| `lease` | `phone lease <acquire\|renew\|release\|status> [device] [--ttl-secs <1..86400>] [--holder <label>] [--pid <pid>] [--token <token>] [--force]` | マルチエージェント協調のために、単調フェンシングトークンと終了済み PID 回収を備えたデバイスごとの排他的 TTL リース（`~/.phone-cli/leases.json`）を取得・更新・解放・確認します。 |
| `daemon` | `phone daemon <start [--idle-secs <0..86400>] [--foreground] \| stop \| status>` | 高速な繰り返し CLI 呼び出しとウォームな Android Helper DEX チャネルのため、所有者専用 Unix ソケット（Windows では Bearer トークン付きループバック TCP）上の永続ウォームローカルデーモンを起動・停止・確認します。 |
| `mcp` | `phone mcp [--http [<addr> \| --bind <addr> \| --port <n>]] [--bearer-token-env <ENV_VAR>]` / `phone mcp add [all\|claude\|cursor\|codex\|pi] [--http [url]] [--bearer-token-env <ENV_VAR>]` | ローカルまたは `--cloud` で stdio またはループバック Streamable HTTP JSON-RPC 2.0 MCP サーバーを起動します（16 ツール名：`tools/list` の 15 ツール + `phone_cdp` エイリアス；`--http` 下では `<addr>`、`--bind <addr>`、`--port <n>` のうち最大 1 つを指定；HTTP 経由の macOS デスクトップ制御には `--bearer-token-env` が必須）。またはネットワーク不要でクライアント設定を出力します（`phone add-mcp` / `--print-config`）。 |

## 無人実行や並列端末が必要ですか？

ローカルモードはアカウントもモデルキーも不要で、手元の iPhone、Android 端末、またはエミュレーター上でそのまま動作します。無人実行、クリーンな初期化、または並列での端末操作が必要な場合は、[app.lusor.ai](https://app.lusor.ai) で `LUSOR_API_KEY` を作成し、`--cloud` を付けて Lusor Cloud iPhone および Cloud Android 向けに操作コマンドと `phone mcp` を実行してください。`--cloud` モードでは、ブラウザー検査は Cloud Android 向けの `phone --cloud --device <id> browser ws`（または `cdp ws`）のみ対応し、`tabs`、`eval`、`url`、`call` はローカル専用となります。また、`map record`、`walk`、`live`、`record`、`watch` もローカル専用です（クラウド端末には Lusor ダッシュボード上のホスト型 Cloud Live View を使用してください）。ソースコードは [github.com/lusor-ai/phone-cli](https://github.com/lusor-ai/phone-cli)、`phone-cli` のドキュメントは [docs.phone-cli.dev](https://docs.phone-cli.dev)、Lusor Cloud のドキュメントは [docs.lusor.ai](https://docs.lusor.ai) にあります。

## 知っておくと便利なポイント

- **ビルド済みバイナリとソースビルド。** ビルド済みアーカイブは macOS（`arm64`、`x64`）、Linux（`x64`）、Windows（`x64`）向けに提供されています。Linux（`arm64`）では Rust を使ってソースからビルドしてください（`git clone https://github.com/lusor-ai/phone-cli && cd phone-cli/crates && cargo build --release -p phone-cli`）。
- **iOS 27+ と旧 iOS・シミュレータ。** iOS 27+ 搭載の実機 iPhone は Xcode も WebDriverAgent もなしで USB、Wi-Fi、または Tailscale 経由で動作します。iOS 27 未満の iPhone（iOS 26 など）および起動済み iOS/iPhone シミュレータは Xcode 付き macOS 上で `phone wda` を使用するか、Lusor の `apps/ios-wda` ランナー（標準 Appium WebDriverAgent ではなく `/state` と `/inputs/launch` を公開）に対して `--wda-url <url>` を使用します。`phone devices` は macOS 上で起動済みの iPad、Apple TV、Apple Watch、Vision Pro シミュレータも検出・分類します。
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
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent)（BSD-3-Clause）。旧 iOS バージョンおよび iOS シミュレータで `phone wda` と `--wda-url` が使用する Lusor の [`apps/ios-wda`](https://github.com/lusor-ai/lusor/tree/main/apps/ios-wda) ランナーのアップストリームベース。
- [Appium WebDriverAgent](https://github.com/appium/WebDriverAgent)（BSD-3-Clause ライセンス）。旧版 iOS および iOS シミュレーター向けのオプション `--wda-url` フォールバック。
- [Model Context Protocol（MCP）](https://modelcontextprotocol.io)。`phone mcp` により公開される stdio JSON-RPC 2.0 サーバー規格。

**開発の背景。** コーディングエージェントはすでにターミナルやブラウザーを巧みに操れる一方、実機のスマートフォンでは依然として Xcode の署名、壊れやすい OCR ループ、使い捨てスクリプトが足かせになっていました。`phone-cli` は、実機 iPhone、Android 端末、シミュレーター、オプションのクラウド端末を、1 つの高速なバイナリ、1 つのアクセシビリティツリー参照モデル、そして 1 つの stdio MCP サーバーの背後へと統合します。

## スポンサー

`phone-cli` は以下のスポンサーに支援されています：

- [Lusor](https://lusor.ai)：モバイル AI エージェント向けのマネージド Cloud iPhone / Cloud Android、プロキシ、ライブ再生、ホステッドスケール。
- [BrowseApps](https://browseapps.sh)：検証済みモバイルアプリスキルとインタラクティブなアプリマップのオープンディレクトリ。
- [Illusory](https://illusory.io)：データ主導の運用向けベアメタルモバイルおよびレジデンシャルプロキシ。
- [ReqRouter](https://reqrouter.com)：プロキシ版 OpenRouter。開発者向けのレジデンシャルおよびモバイルプロキシ。

余っている iPhone、Android 端末、またはモバイルラックをお持ちですか？[Lusor Earn](https://lusor.ai/earn) で AI エージェント向けの実機ホスティングに応募できます。
