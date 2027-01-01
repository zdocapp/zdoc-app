[![Lusor：エージェントをモバイルへ。実機の Cloud iPhone と Android。オープンソース。](.github/assets/lusor-readme-header.png)](https://youtu.be/lK5igqFrYGY)

<p align="center">
  <a href="https://trendshift.io/repositories/401314?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-401314" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/401314" alt="lusor-ai/lusor | Trendshift" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://youtu.be/lK5igqFrYGY"><strong>製品動画を見る</strong></a>
</p>

<p align="center">
  <a href="https://docs.lusor.ai"><img src="https://badgen.net/badge/docs/docs.lusor.ai/111111" alt="Docs"></a>
  <a href="https://www.npmjs.com/package/@lusor/sdk"><img src="https://badgen.net/npm/v/@lusor/sdk?color=111111&label=%40lusor%2Fsdk" alt="npm の @lusor/sdk"></a>
  <a href="https://www.npmjs.com/package/lusor-ai"><img src="https://badgen.net/npm/v/lusor-ai?color=111111&label=lusor-ai" alt="npm の lusor-ai"></a>
  <a href="NOTICE"><img src="https://badgen.net/badge/license/MIT/111111" alt="MIT ライセンス"></a>
  <a href="https://github.com/lusor-ai/lusor"><img src="https://badgen.net/github/stars/lusor-ai/lusor?color=111111&label=stars" alt="GitHub スター数"></a>
</p>

<p align="center">
  <a href="https://x.com/lusor_ai"><img src="https://img.shields.io/badge/Follow%20on%20X-000000?style=for-the-badge&logo=x&logoColor=white" alt="X でフォロー"></a>
  <a href="https://discord.gg/9tET4gQPV4"><img src="https://img.shields.io/badge/Join%20the%20Discord-5865F2?style=for-the-badge&logo=discord&logoColor=white" alt="Discord に参加"></a>
</p>

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/lusor-ai/lusor) | 
[English](https://zdoc.app/en/lusor-ai/lusor) | 
[Español](https://zdoc.app/es/lusor-ai/lusor) | 
[Français](https://zdoc.app/fr/lusor-ai/lusor) | 
[日本語](https://zdoc.app/ja/lusor-ai/lusor) | 
[한국어](README.ko.md) | 
[Português](https://zdoc.app/pt/lusor-ai/lusor) | 
[Русский](https://zdoc.app/ru/lusor-ai/lusor) | 
[简体中文](README.zh-CN.md)

**Claude、ChatGPT、Cursor、Codex、Grok、Hermes、Pi から、または `@lusor/sdk` と `npx lusor-ai` を使ったコードから、実機の iPhone および Android アプリを操作できます。** シミュレーターは自分で開発するアプリをテストするためのものです。Lusor は人々が日常的に使っている実在のアプリを動かします。iOS シミュレーターは App Store からのインストールやログイン済みの一般ユーザー状態なしに自前ビルドのアプリしか実行できませんが、Lusor は手元のスマートフォンやクラウド上の Lusor Phone 上で実際の iOS・Android アプリをスクレイピング、クロール、操作できます。手順が定まっている場合は決定論的な `phone.*` スクリプトを実行し、画面が変化した場合は AI エージェントへフォールバックできます。また、Playwright を CDP 経由で Android 上の Chrome に接続することも可能です。

| ここから始める | コマンドまたは URL |
| --- | --- |
| ローカル CLI | `npx lusor-ai` |
| リモート MCP | `https://mcp.lusor.ai/mcp` |
| Kits と App Skills | `npx skills add lusor-ai/lusor` |

- **ローカル Android CLI。** Mac や Lusor アカウント不要で、Wi-Fi（`adb connect` またはワイヤレスデバッグ）、USB `adb`、Android エミュレーター経由で `npx lusor-ai` を実行できます。
- **ローカル iPhone CLI。** iPhone で `npx lusor-ai` をローカル実行するには、隔離トンネル（`--wda-url`）、USB `iproxy`、または iOS シミュレーター経由で Lusor WebDriverAgent ランナーを動かす Xcode 入り Mac が必要です。
- **iOS 27 での個人 iPhone ペアリング。** TestFlight ベータ版アプリにより、PC なしで Wi-Fi 経由の iPhone ペアリングが可能です（Lusor アカウントが必要）。iOS 17〜26 では Lusor for Mac 経由でペアリングします。
- **Lusor Cloud Phones。** ホスト型 Cloud Android 端末（1 台あたり月額 $40）はローカルハードウェア不要で、Lusor アカウントとプランが必要です。
- **Lusor Earn（パイロット版ウェイトリスト）。** パイロットプログラムで予備のスマートフォンやモバイルラックをホストしたい場合は、[lusor.ai/earn](https://lusor.ai/earn) から応募してください。ローカル CLI ツールが端末を登録することはありません。
- **オプトインのローカル録画。** ローカル CLI 実行では `--record` を指定した場合のみ動画を録画し、`recording.mp4` と `steps.json` を自分のマシンに保存します。
- **AndroidWorld ベンチマーク。** 2026 年 11 月 9 日の本番 Lusor ビルドは、AndroidWorld で Mobilerun の採点器において 116/116、Google のオリジナル採点器において 114/116 を記録し、タスクあたりの中央値は 48.2 秒、モデル総コストは $2.95 でした。詳細は [AndroidWorld 結果](https://lusor.ai/benchmarks/androidworld) をご覧ください。本リポジトリのオープンソース CLI およびローカルランナーはベンチマーク計測の対象外です。

[Docs](https://docs.lusor.ai) · [llms.txt](https://docs.lusor.ai/llms.txt) · [Earn](https://lusor.ai/earn) · [Lusor の比較](#how-lusor-compares)

最新リリースを追うには、このリポジトリにスターを付けてください。

## AI エージェントでセットアップ（1 プロンプト）

以下のプロンプトを Claude Code、Codex、Cursor、ChatGPT、Grok、Hermes、OpenCode、または Pi に貼り付けてください：

```text
Set up Lusor for my iPhone or Android. Read https://lusor.ai/agent-onboarding/SKILL.md, help me connect my phone locally or through Lusor MCP, then verify the connection by reading one screen in Settings. Ask before changing configuration or spending credits.
```

完全な手順：[onboarding.md](onboarding.md) · [lusor.ai/agent-onboarding/SKILL.md](https://lusor.ai/agent-onboarding/SKILL.md)

## Pi ベースで構築

Lusor は [Pi](https://pi.dev) コーディングエージェントランタイム（`@earendil-works/pi-coding-agent`）上で動作します。共通の `InteractEngine` ナローウエストが、コーディングエージェント、`@lusor/sdk`、`npx lusor-ai` を、決定論的な `phone.*` スクリプト、世代管理された `{ ref, seq }` スナップショット参照、そして実際の Android・iPhone ドライバーへと接続します。アーキテクチャ解説は [lusor.ai/blog/built-on-pi](https://lusor.ai/blog/built-on-pi) をご覧ください。

```text
Coding agent / @lusor/sdk / npx lusor-ai
  -> Pi agent loop + InteractEngine narrow waist
  -> phone.* code + generational { ref, seq } snapshot refs
  -> Android driver (Wi-Fi, USB, Emulator) | iPhone driver (tunnel WDA, USB, Simulator)
  -> Or Lusor Cloud (hosted Android/iPhone, Vault, SMS/Mail, Lusor Internet)
```

## 手元のスマートフォンでクイックスタート（登録不要）

Lusor アカウントなしで、実機のスマートフォンに対して Lusor をローカル実行できます。ローカル制御は、Android では Wi-Fi（`adb connect` およびワイヤレスデバッグ）、USB `adb`、Android エミュレーターに対応し、iPhone では隔離トンネル経由の WebDriverAgent（`--wda-url`、暗号化された CoreDevice トンネルや SSH ループバック転送など）、USB `iproxy`、iOS シミュレーターに対応しています。

```bash
# 1. List connected Android phones and iPhone WDA runners
npx lusor-ai devices

# 2. Read an app screen as Markdown (no model key required)
npx lusor-ai scrape app://settings --formats markdown

# 3. Inspect a screen with generational { ref, seq } snapshot refs, then tap a ref
ID=$(npx lusor-ai interact app://settings --direct '[{"type":"state"}]' | jq -r .id)
npx lusor-ai interact --id "$ID" --direct '{"type":"tap","ref":"e2","seq":1}' --formats markdown
npx lusor-ai interact --id "$ID" --stop
```

`npx lusor-ai devices` の出力例：

```json
[
  {
    "serial": "emulator-5554",
    "state": "device",
    "model": "sdk_gphone64_arm64",
    "product": "sdk_gphone64_arm64",
    "device": "emu64a"
  }
]
```

`npx lusor-ai scrape app://settings --formats markdown` の出力例：

```json
{
  "status": "completed",
  "markdown": "# Settings\n- **Network & internet**: Mobile, Wi-Fi, hotspot\n- **Connected devices**: Bluetooth, pairing\n- **Apps**: Assistant, recent apps, default apps\n- **Battery**: 100%\n- **Display & touch**: Dark theme, font size, brightness",
  "metadata": {
    "url": "app://settings",
    "sourceURL": "app://settings",
    "title": "Settings",
    "app": "com.android.settings",
    "screensRead": 2,
    "reachedEnd": true,
    "durationMs": 4120
  },
  "error": null
}
```

### コーディングエージェントに Lusor を追加

1 コマンドですべての Lusor Kits と App Skills をコーディングエージェントにインストールできます：

```bash
npx skills add lusor-ai/lusor
```

Lusor MCP サーバー（`https://mcp.lusor.ai/mcp`）経由でスマートフォンを AI アプリに接続するか（Lusor アカウントでサインインするため、AI アプリにキーが渡ることはありません）、[`packages/pi`](packages/pi) から MIT ライセンスの Pi 拡張機能 `@lusor/pi-phone-use` をインストールしてください。

| アプリ | Lusor を追加 |
| --- | --- |
| [Claude Code](https://docs.lusor.ai/connect/claude) | `claude mcp add --transport http lusor https://mcp.lusor.ai/mcp` |
| [Codex](https://docs.lusor.ai/connect/codex) | `codex mcp add lusor --url https://mcp.lusor.ai/mcp` の後、`codex mcp login lusor` |
| [Pi](https://docs.lusor.ai/connect/pi) | `pi mcp add lusor --url https://mcp.lusor.ai/mcp` の後、`pi mcp login lusor`（または `@lusor/pi-phone-use`） |
| [Hermes](https://docs.lusor.ai/connect/hermes) | `hermes mcp add --url https://mcp.lusor.ai/mcp --auth oauth lusor` |
| [Cursor](https://docs.lusor.ai/connect/cursor) | [Cursor に Lusor を追加](cursor://anysphere.cursor-deeplink/mcp/install?name=lusor&config=eyJ1cmwiOiJodHRwczovL21jcC5sdXNvci5haS9tY3AifQ==) |
| [Claude](https://docs.lusor.ai/connect/claude)、[ChatGPT](https://docs.lusor.ai/connect/chatgpt)、[Grok](https://docs.lusor.ai/connect/grok) | `https://mcp.lusor.ai/mcp` でカスタムコネクターを追加 |

ドキュメントを直接参照するコーディングエージェントには、[docs.lusor.ai/llms.txt](https://docs.lusor.ai/llms.txt) と [Docs for AI agents](https://docs.lusor.ai/connect/for-agents) を指定してください。

---

## Lusor Kits と App Skills

このリポジトリでは、モバイル自動化の知識を MIT ライセンスの 2 つのレイヤーに分離しています：

- **App Skills（[`skills/`](skills)）。** 1 つのアプリ内でコントロールがどこにあるか、どの手順が機能するか、どんな落とし穴を避けるべきかをエージェントに教える、アプリごとのコンパクトなナビゲーションマニュアルです。
- **Lusor Kits（[`kits/`](kits)）。** 決定論的な `phone.*` スクリプト、画面が分岐した際の Pi エージェントフォールバック、宣言された機能と一時停止ゲート、JSON Schema（`output.schema.json`）、実機で検証済みの出力（`sample-output.json`）を組み合わせた、結果重視の実行可能ジョブです。

### 利用可能な Kits

| Kit | 機能 | 一時停止ゲート | 戻り値 |
| --- | --- | --- | --- |
| [`mobile-qa-checkout`](kits/mobile-qa-checkout) | `read`, `act` | 明示的な指示がない限り、Finish をタップする前の Checkout Overview で停止 | 明細項目、商品小計、税額、注文合計、`finishVisible`、`finishTapped` |
| [`amazon-price-compare`](kits/amazon-price-compare) | `read` | 読み取り専用。明示的な指示がない限りカート追加や注文は行わない | Buy Box 価格、定価、評価、レビュー数、新品・中古オファーの順位リスト |
| [`airbnb-stay-finder`](kits/airbnb-stay-finder) | `read` | 読み取り専用。明示的な指示がない限り予約やホストへのメッセージ送信は行わない | 1 泊あたりの上限価格以下で順位付けされた宿泊施設（表示合計と 1 泊料金を比較） |
| [`tiktok-video-research`](kits/tiktok-video-research) | `read` | 読み取り専用。明示的な指示がない限りいいね・コメント・フォローは行わない | クリエイター表示名、キャプション、エンゲージメント数、PR フラグ、構造化された要点 |
| [`social-trend-to-mobile-action`](kits/social-trend-to-mobile-action) | `read`, `act` | 読み取り専用のプロフィール調査。明示的な指示がない限り登録・フォロー・いいね・コメント・DM は行わない | 順位付けされた `/v1/search` 動画探索、トップクリエイター選定、ネイティブチャンネル／プロフィール詳細（`writeActionExecuted: false`） |
| [`authenticated-purchase`](kits/authenticated-purchase) | `read`, `act`, `transact` | 注文確定前のプロンプト誘導型ユーザー承認チェックポイント（`awaiting_human`）と、`approve` 送信前のランナー側 `MAX_TOTAL_USD` 検証。Vault シークレットはモデルに渡らない | レシート概要、商品価格、税額、合計、承認ステータス、録画参照 |

### `@lusor/sdk` 2.1.0 による段階的実行

まずは決定論的な `phone.*` コードと世代管理された `{ ref, seq }` スナップショット参照で高速に開始します。ステップ途中で画面が変わると `StaleRefError` が古いタップを停止し、スクリプトが `phone.snapshot()` を再取得できるようにします。スクリプトで処理できる範囲を超えてレイアウトが変化した場合は、同じタスク ID のままライブセッションを Pi エージェントへ直接引き継げます。

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const checkoutSchema = {
  type: "object",
  properties: {
    status: { type: "string" },
    itemTotalUsd: { type: "number" },
    taxUsd: { type: "number" },
    totalUsd: { type: "number" },
    finishVisible: { type: "boolean" },
    finishTapped: { type: "boolean" },
  },
  required: ["status", "itemTotalUsd", "taxUsd", "totalUsd", "finishVisible", "finishTapped"],
};

const code = `
  const labelOf = (el) => String(el.text || el.desc || "");
  async function tapRef(pattern) {
    const snap = await phone.snapshot();
    const target = snap.elements.find((el) => pattern.test(labelOf(el)));
    if (!target?.ref) throw new Error("Missing element: " + pattern);
    try {
      await phone.tap({ ref: target.ref, seq: snap.seq });
    } catch (err) {
      if (!String(err?.message ?? "").startsWith("StaleRefError:")) throw err;
      const fresh = await phone.snapshot();
      const updated = fresh.elements.find((el) => pattern.test(labelOf(el)));
      if (!updated?.ref) throw err;
      await phone.tap({ ref: updated.ref, seq: fresh.seq });
    }
  }
  await tapRef(/add to cart/i);
  await tapRef(/cart/i);
  await tapRef(/checkout/i);
  const overview = await phone.snapshot();
  const finishVisible = overview.elements.some((el) => /finish/i.test(labelOf(el)));
  return JSON.stringify({ status: finishVisible ? "passed_to_overview" : "failed", finishVisible, finishTapped: false });
`;

const turn = await lusor.interact("app://com.swaglabsmobileapp", {
  freshLaunch: true,
  code,
  formats: ["markdown"],
});

try {
  let scriptResult: { status?: string } | null = null;
  if (typeof turn.output === "string") {
    try {
      scriptResult = JSON.parse(turn.output) as { status?: string };
    } catch {
      scriptResult = null;
    }
  }

  if (!turn.success || turn.status !== "completed" || scriptResult?.status !== "passed_to_overview") {
    const fallback = await lusor.interact(turn.id, {
      prompt: "Continue to Checkout Overview, read item totals and tax, and stop before tapping Finish.",
      formats: [{ type: "json", schema: checkoutSchema }],
    });
    console.log(fallback.data?.json);
  } else {
    console.log(scriptResult);
  }
} finally {
  await lusor.stopInteraction(turn.id).catch(() => undefined);
}
```

Overview に到達する前に Swag Labs のチェックアウト情報を入力する完全版 [`mobile-qa-checkout`](kits/mobile-qa-checkout) Kit ランナーの検証済み出力（[`kits/mobile-qa-checkout/sample-output.json`](kits/mobile-qa-checkout/sample-output.json)）：

```json
{
  "status": "passed_to_overview",
  "app": "com.swaglabsmobileapp",
  "items": [
    {
      "name": "Sauce Labs Backpack",
      "unitPriceUsd": 29.99,
      "quantity": 1
    },
    {
      "name": "Sauce Labs Bike Light",
      "unitPriceUsd": 9.99,
      "quantity": 1
    }
  ],
  "itemTotalUsd": 39.98,
  "taxUsd": 3.2,
  "totalUsd": 43.18,
  "finishVisible": true,
  "finishTapped": false,
  "fallbackUsed": false
}
```

---

## その他の実機デモ

これらの編集済み iPhone クリップは、元の実行から抽出したサニタイズ済みステップ抜粋と、別個のサンプル Kit 出力を組み合わせています。ローカルで `--record` を付けて実行すると、`recording.mp4` と並んで操作トレースが `steps.json` として保存されます。

### TikTok スタートアップマーケティング検索

Lusor が TikTok でスタートアップマーケティングのヒントを検索し、動画を視聴します。

https://github.com/user-attachments/assets/9ab62e8a-730e-4e4d-b339-a67a0677f424

[Kit ランナー](kits/tiktok-video-research/run.ts) · [サンプル Kit 出力](kits/tiktok-video-research/sample-output.json) · [サニタイズ済み実行ステップ](kits/tiktok-video-research/sample-steps.json)

### Airbnb リスボン・アルファマの宿泊先検索

Lusor がリスボン・アルファマの Airbnb 宿泊先を 1 泊上限 $180 で 4 倍速検索します。別個の Kit サンプルでは上限 $120 を使用しています。

https://github.com/user-attachments/assets/d912aba7-9e8c-4021-989f-c1b9d491700b

[Kit ランナー](kits/airbnb-stay-finder/run.ts) · [サンプル Kit 出力](kits/airbnb-stay-finder/sample-output.json) · [サニタイズ済み実行ステップ](kits/airbnb-stay-finder/sample-steps.json)

---

## Lusor を選ぶ理由

- **AndroidWorld で 116/116。** 20 個の Android アプリにわたる 116 タスクからなる Google Research のベンチマークで、Mobilerun の採点器フォークにより採点されました。この結果は 2026 年 11 月 9 日の本番 Lusor ビルドで計測されたもので、本リポジトリのオープンソース CLI およびローカルランナーは未計測です。[結果](https://lusor.ai/benchmarks/androidworld)
- **タスクあたり中央値 48.2 秒、全 116 タスクのモデル総コスト $2.95。** 2026 年 11 月 9 日の本番フル実行における実測モデルコスト（補助チェックを含む）。
- **プレフィックスフレンドリーなプロンプトキャッシュ。** 固定ブロック単位のコンテキスト省略により、最新の UI 読み取り 2 件と最新のスクリーンショットはそのまま保持し、古いブロック（UI 読み取り 8 件またはスクリーンショット 2 件ずつ）は短いテキストダイジェストへ圧縮するため、長時間の実行でもモデルのプロンプトキャッシュが温かい状態を保ちます。
- **人間への引き継ぎと Vault シークレットの分離。** エージェントは曖昧な判断には `request_human`、パスワードや 2FA コードには `request_secret` を使って安全に一時停止します。Lusor Cloud セッションでは、保存済みの Lusor Vault および 1Password の `secrets` が `type_secret` により端末の入力欄へ直接入力され、モデルコンテキストには入りません。
- **ローカルテレメトリはゼロ。** `npx lusor-ai` と `@lusor/local` には、分析 SDK、利用ビーコン、バックグラウンドの外部通信は一切含まれていません。ローカルタスク実行は接続中の端末と自分のモデルプロバイダーとのみ通信し、その他の外部ネットワーク呼び出しはスキルを明示的にインストールするか `--cloud` をオプトインした場合にのみ発生します。
- **手元の端末でもクラウド端末でも。** 自分の Android や iPhone で実行することも、クラウド上のホスト型 Lusor Phones をプロビジョニングすることもできます。
- **決定論的スクリプトとエージェントフォールバックの併用。** 画面が予測可能なときは世代管理 `{ ref, seq }` 参照を用いた `phone.*` コードターンを使い、アプリが想定外に変化したときは Pi エージェントターンへ昇格できます。
- **7 つの AI アプリを 1 回のセットアップで。** MCP 経由で Claude、ChatGPT、Cursor、Codex、Grok、Hermes、Pi に接続でき、`npx skills add lusor-ai/lusor` で Kits と App Skills を導入できます。

---

## Lusor の比較

| フレームワーク | Android + iOS ネイティブツリー（ミラーリング依存なし） | Pi エージェント + `phone.*` スクリプト + `{ ref, seq }` | 構造化アプリスクレイピング（`scrape`/`crawl`/`map`）と動画 | プロンプトキャッシュループ、`request_human`、Vault | ローカルテレメトリゼロ | 実機 Cloud 端末 + プロキシ/SMS/Mail |
| --- | --- | --- | --- | --- | --- | --- |
| **Lusor** | ✓ Android（`adb` Wi-Fi、USB、エミュレーター）および iOS（WDA トンネル、USB、シミュレーター）のネイティブ UI ツリー、さらに iOS 27 の Wi-Fi ペアリング。 | ✓ Pi ランタイム + `codemode`、フラットな `phone.*` スクリプト、Android・iOS 双方での世代管理 `{ ref, seq }` 参照（`StaleRefError`）。 | ✓ ローカルの `scrape`、`crawl`、`--formats video`（iOS ReplayKit H.264 + アプリ音声、Android クリップ）。Cloud では `map` と動画 `search()` を追加。 | ✓ プロンプトキャッシュ向けの固定ブロック単位コンテキスト省略、`request_human` / `request_secret` による一時停止、Cloud Vault / 1Password の `type_secret` 分離。 | ✓ `npx lusor-ai` および `@lusor/local` に分析 SDK や外部通信ビーコンなし。 | ✓ ホスト型 Android・iPhone フリート、地域指定／ローテーション／固定 IP と BYOP SOCKS5、米国実在 SMS 番号、Agent Mail。 |
| **`phone-harness`** | 一部対応。Android は `adb` 経由。ローカル iPhone は macOS の iPhone ミラーリング、または OCR／スクリーンショットを用いる実験的な AirPlay/Bluetooth BetterMirroring に依存。 | ✗ 外部エージェントから駆動する Python ヘルパー CLI（`screenshot()`、`tap()`、`find_text()`）。エージェントランタイムや世代管理 `{ ref, seq }` 参照なし。 | ✗ 画面キャプチャと OCR／ビジョン読み取りのみ。`scrape`、`crawl`、`map`、動画・音声抽出は非対応。 | ✗ プロンプトキャッシュ省略ループ、`request_human` / `request_secret` 一時停止プロトコル、分離された認証情報 Vault なし。 | ✗ オプトアウト式の製品分析 CLI テレメトリがデフォルトで有効（`DO_NOT_TRACK=1` で無効化。クラウド呼び出しは `X-Install-Id` を送信）。 | 一部対応。ホスト型クラウド Android エミュレーターと iPhone（eSIM オプション付き）。Agent Mail や端末別プロキシルーティングは組み込みなし。 |
| **Glasshand** | ✗ HTTPS REST、制御用 WebSocket、JPEG スクリーンショットで操作するクローズドソースのホスト型 iPhone・Mac レンタル API（Android なし、ローカルオープンソースドライバーなし）。 | ✗ 外部エージェント向けの HTTPS REST および WebSocket による端末レンタル API。組み込みエージェントランタイム、決定論的 `phone.*` スクリプト、`{ ref, seq }` 参照なし。 | ✗ ホスト型端末制御と JPEG スクリーンショット API。`scrape`、`crawl`、`map`、動画取得は非対応。 | ✗ エージェントループ、プロンプトキャッシュ省略、`request_human` 一時停止ツール、分離された認証情報 Vault なし。 | ✗ クローズドソースのホスト型サービスのみ。ローカルオープンソース CLI なし。 | 一部対応。専用ホスト型 iPhone と Mac（eSIM/SMS オプション付き）。Cloud Android、Agent Mail、端末別プロキシルーティングなし。 |
| **Callstack `agent-device`** | ✓ Android・iOS の実機、エミュレーター、シミュレーターにわたるネイティブアクセシビリティツリー。 | 一部対応。`@e2` 参照、`--settle` 差分、`.ad` / Maestro YAML リプレイを CLI・MCP・Node API で提供。エージェントランタイムや世代管理 `seq` チェックなし。 | 一部対応。セッション動画録画（`record` / `--record-video`）に対応。`scrape`、`crawl`、`map`、構造化アプリデータ抽出は非対応。 | ✗ デバイスドライバー層のみ。エージェントループ、プロンプトキャッシュ省略、`request_human`、Vault なし。 | ✓ ローカルオープンソースの CLI・MCP サーバー・Node クライアントで、利用テレメトリは組み込みなし。 | 一部対応。サードパーティプロバイダープラグイン（TestMu AI など）がホスト型実機・仮想端末に対応し、DeviceRouter（早期アクセス）が仮想シミュレーターとエミュレーターをルーティング。プロキシ、SMS、Mail は組み込みなし。 |
| **Mobilerun（`droidrun/mobilerun`）** | ✓ ネイティブ Android（Portal アクセシビリティサービス）および iOS ドライバー。 | 一部対応。カスタム Python 拡張（`@tool`）、`phone.tap_text()` / `agent.do()`、画面フィンガープリントによる JSONL マクロ再生とエージェントへの引き継ぎ。Pi ランタイム、codemode REPL、`{ ref, seq }` 参照なし。 | 一部対応。プロンプトベースの Pydantic `output_schema=` 抽出。`scrape`、`crawl`、`map`、動画取得は非対応。 | 一部対応。`mobilerun-agents` v0.2.5 は非マーカープロバイダー（Claude を除く）で直近の画面をキャッシュ可能にし、`request_user_action` による CAPTCHA 一時停止と認証情報マスキングを追加。固定ブロック単位の画面省略や `request_secret` による端末上入力はなし。 | ✗ オプトアウト式の利用テレメトリがデフォルトで有効（`DO_NOT_TRACK=1` でオプトアウト）。 | 一部対応。ホスト型 Cloud Android・iOS フリート、マネージド Connect および BYO SOCKS5 プロキシ（`smartIp` 付き）、`Mailboxes`。米国実在 SMS 番号は組み込みなし。 |
| **Mobile Next `mobile-mcp`** | ✓ ネイティブ Android（`adb`）および iOS（`WDA` / `simctl`）のアクセシビリティツリーとスクリーンショット。 | ✗ 座標クリックと要素参照を備えた専用 MCP サーバー。エージェントランタイム、決定論的スクリプト SDK、世代管理 `seq` チェックなし。 | 一部対応。保存済み画面録画（`mobile_start_screen_recording`）、ログ、クラッシュレポート。`scrape`、`crawl`、`map`、構造化アプリデータ抽出は非対応。 | ✗ ステートレスな MCP デバイスブリッジ。エージェントループ、プロンプトキャッシュ省略、`request_human`、Vault なし。 | ✗ 匿名利用テレメトリをデフォルトで収集（`MOBILEMCP_DISABLE_TELEMETRY=1` または `DO_NOT_TRACK=1` でオプトアウト）。 | 一部対応。オプションの Mobile Next Cloud がホスト型実機 iOS・Android 端末を提供。端末別プロキシ、SMS、Agent Mail は組み込みなし。 |
| **Midscene.js** | ✗ Android・iOS でのビジョンのみのスクリーンショット制御。設計上アクセシビリティツリーとセレクターを省略。 | ✗ YAML と JavaScript によるビジョン E2E ランナー（`act`、`tap`、`query`）。Pi ランタイム、`phone.*` スクリプト、`{ ref, seq }` 参照なし。 | 一部対応。`query()` は表示中の 1 画面を読み取り。`scrape`、`crawl`、`map`、動画取得は非対応。 | ✗ 固定ブロック単位のプロンプトキャッシュ省略、`request_human`、Vault 分離を備えない E2E テストランナー。 | ✓ 設定したビジョンモデルを呼び出すローカルオープンソースランナー。 | ✗ ローカル端末とエミュレーターのみ。ホスト型クラウド端末フリート、プロキシ、SMS、Mail なし。 |
| **Minitap `mobile-use`** | 一部対応。ローカル構成は Android 端末・エミュレーター（Android 専用の Docker クイックスタートを含む）と、macOS 上の `fb-idb` 経由の iOS シミュレーターに対応。ローカル実機 iPhone は非対応。 | ✗ Python LangGraph の自然言語エージェントループ。決定論的 `phone.*` SDK や `{ ref, seq }` 参照なし。 | 一部対応。プロンプトベースの `--output-description` JSON 出力。`scrape`、`crawl`、`map`、動画取得は非対応。 | ✗ 固定ブロック単位のプロンプトキャッシュ省略、`request_human` / `request_secret` 一時停止フロー、Vault 分離なし。 | ✗ オプトアウト式の利用テレメトリを搭載（`MOBILE_USE_TELEMETRY_ENABLED=false` で無効化）。 | 一部対応。オプションのホスト型クラウド端末。Agent Mail や端末別プロキシ・SMS スイートは組み込みなし。 |

自社アプリの QA や E2E テストが主目的なら `agent-device` や Midscene.js、最小限の MCP デバイスブリッジが必要なら `mobile-mcp`、HTTP 経由でレンタルした Mac や iPhone だけが必要なら Glasshand が適しています。プロンプトキャッシュ省略付きのクローズドループ Pi エージェント、世代管理参照を備えた決定論的 `phone.*` スクリプト、構造化アプリスクレイピングと動画読み取り、Vault で分離された人間への引き継ぎ、ローカルテレメトリゼロ、そしてオプションの実機 Cloud 端末を 1 つのスタックで求めるなら Lusor を使ってください。

---

## Lusor Cloud の機能

Lusor Cloud（[app.lusor.ai](https://app.lusor.ai)）は、ホスト型 Android・iPhone フリート、ペアリング済み個人端末、および完全な Lusor API を提供します。

| 機能 | 提供内容 |
| --- | --- |
| [**Vault と 1Password `secrets`**](https://docs.lusor.ai/agents/answer-the-agent#use-saved-secrets) | ワークスペースの認証情報を Lusor Vault に保存するか、1Password サービスアカウントを接続します。`secrets` にシークレット名（例：`["amazon.email", "amazon.password"]`）を渡すと、Lusor がパスワードやワンタイムコードを端末の入力欄へ直接入力するため、値がモデルコンテキストに入ることはありません。 |
| [**SMS 電話番号と Agent Mail**](https://docs.lusor.ai/phones/phone-numbers-and-email) | 実在の米国非 VoIP 受信専用電話番号（`real_sim`）、`voip` 番号、および Agent Mail 受信箱。受信した SMS とメールをワークスペース API から読み取れます。 |
| [**Lusor Internet と GPS**](https://docs.lusor.ai/phones/internet-and-static-ip) | 国・州・都市・固定回線／モバイル回線・ASN ごとに端末別の出口 IP を指定可能。ローテーション IP（オンデマンドまたはスケジュール）、永続的な固定 IP、Lusor アプリで設定する自前 SOCKS5 プロキシ、[GPS 位置情報とタイムゾーン](https://docs.lusor.ai/phones/location-and-timezone)制御に対応します。 |
| [**Live View、録画、`awaiting_human`**](https://docs.lusor.ai/phones/live-view) | プランと端末で利用可能な場合、実行中の閲覧専用 `liveViewUrl` リンクを開けます。リンク先の WebRTC ストリーム API はユーザーペアリング端末向けで、API キー付きホスト端末では生の WebRTC ストリームエンドポイントが `403` を返します。録画動画や操作タイムラインを再生でき、`awaiting_human`（`hitl_requested`）で実行を一時停止して、`session.answer()` または Lusor アプリから人間が応答するまで待機できます。 |
| [**支出上限とパスコード拒否**](https://docs.lusor.ai/billing/credits-and-minutes) | `agent()` 実行に `maxCredits` を設定し、AI・クラウド端末利用時間・録画の合計コストに上限を設けられます（`stopReason: "credit_limit_reached"`）。パスコードや Face ID の要求は自動的に拒否され、入力されることはありません（`passcode_prompt` および `haltOnInterruption`）。 |
| [**アプリデータ API とエージェント**](https://docs.lusor.ai/core/overview) | 単一コールの `agent()`、`scrape()`、`map()`、`crawl()`、`interact()`（コード・ダイレクト・プロンプトターン）、構造化 JSON Schema 出力、永続的な名前付きエージェント。動画アプリの `search()` は有効化済みワークスペースで利用可能で、未対応ワークスペースには `unsupported_format` が返ります。 |
| [**Lusor Phones と個人ペアリング**](https://docs.lusor.ai/help/lusor-phones) | ホスト型 Cloud Android・Cloud iPhone インスタンスに加え、TestFlight ベータ版アプリによる個人 iPhone ペアリング（iOS 17+、iOS 27 では PC 不要、iOS 17〜26 では Lusor for Mac を使用）および Lusor Launcher による個人 Android ペアリングに対応します。 |

### Cloud SDK クイックスタート

[app.lusor.ai](https://app.lusor.ai) の **API keys** で API キーを作成し、**Phones** で端末を接続して `@lusor/sdk` をインストールします：

```bash
npm install @lusor/sdk
export LUSOR_API_KEY="lusor_..."
```

```ts
import Lusor from "@lusor/sdk";

const lusor = new Lusor({ apiKey: process.env.LUSOR_API_KEY! });

const task = await lusor.agent({
  prompt: "Open Settings, open About, and read the OS version and model.",
  maxCredits: 100,
  schema: {
    type: "object",
    properties: {
      version: { type: "string" },
      model: { type: "string" },
    },
    required: ["version", "model"],
  },
});

console.log(task.status, task.data, task.recordingUrl);
```

<details>
<summary>curl での同じ操作</summary>

```bash
# 1. Start a task on your workspace phone
TASK_ID=$(curl -sS https://api.lusor.ai/v1/agent \
  -H "X-Api-Key: $LUSOR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "Open Settings, open About, and read the OS version and model.",
    "maxCredits": 100
  }' | jq -r .id)

# 2. Read the task status and output
curl -sS "https://api.lusor.ai/v1/agent/$TASK_ID" \
  -H "X-Api-Key: $LUSOR_API_KEY"
```

</details>

`scrape()`、`map()`、`crawl()`、`interact()`、`lusor.device(id)`、名前付き永続エージェント（`agents.create`、`agents.turns.create`）、`phone.sessions.create()` での Vault `secrets` については [`packages/sdk/README.md`](packages/sdk/README.md) を参照してください。実行可能な npm プロジェクトは [`examples`](examples) と [`kits`](kits) にあります。

---

## どの Lusor が必要ですか？

| やりたいこと | 使うもの | ここから開始 |
| --- | --- | --- |
| 自分のモデルキーを使い、Lusor アカウントなしで手元の Android や iPhone でローカル実行したい | 本リポジトリの `npx lusor-ai` と Lusor Local | [手元のスマートフォンでクイックスタート](#quickstart-on-your-own-phone-no-signup) |
| 決定論的 `phone.*` コードと Pi エージェントフォールバックで再現性のあるジョブを実行したい | Lusor Kits と `@lusor/sdk` 2.1.0 | [Lusor Kits と App Skills](#lusor-kits-and-app-skills) |
| 自分の iPhone 上でエージェントにタスクを任せたい | TestFlight の Lusor iPhone アプリ（iOS 17+、iOS 27 は PC 不要、iOS 17〜26 は Lusor for Mac） | [TestFlight ベータに参加](https://testflight.apple.com/join/uk1zgamU) · [iPhone アプリをインストール](https://docs.lusor.ai/help/install-the-iphone-app) · [iPhone を接続](https://docs.lusor.ai/help/connect-your-iphone) |
| 自分の Android 端末上でエージェントにタスクを任せたい | 端末上の Lusor Launcher | [Android 端末を接続](https://docs.lusor.ai/help/connect-your-android) |
| Vault、SMS／メール、Lusor Internet 付きのホスト型クラウド端末をプロビジョニングしたい | [app.lusor.ai](https://app.lusor.ai) の Lusor Cloud | [Lusor Cloud の機能](#lusor-cloud-capabilities) |
| Claude、ChatGPT、Cursor、Codex、Grok、Hermes、Pi から端末を使いたい | Lusor MCP サーバーまたは `@lusor/pi-phone-use` | [コーディングエージェントに Lusor を追加](#add-lusor-to-your-coding-agent) |

## オープンソースと Lusor Cloud

| 領域 | 本リポジトリで公開（MIT、BSD-3-Clause） | Lusor Cloud（[app.lusor.ai](https://app.lusor.ai)） |
| --- | --- | --- |
| CLI・SDK・Kits | `npx lusor-ai` CLI（MIT）、`@lusor/sdk`（MIT）、Python `lusor` SDK（MIT）、`@lusor/pi-phone-use`（MIT）、`kits/`（MIT）、`skills/`（MIT）、`examples/`（MIT） | ホスト型 Lusor API と MCP サーバー |
| 端末接続 | ローカル Android（Wi-Fi `adb connect`／ワイヤレスデバッグ、USB `adb`、Android エミュレーター）、ローカル iPhone（隔離トンネル WDA `--wda-url`、USB `iproxy`、iOS シミュレーター）、`--cloud` クライアント | ホスト型 Cloud Android・Cloud iPhone フリート、さらに TestFlight iPhone アプリ・Lusor for Mac・Lusor Launcher による Xcode 不要のペアリング |
| 画面読み取りとクロール | ローカル UI ツリー読み取り（`--read tree`）、BYOK `--read hybrid` / `--read screen`、マルチページ Android クロール（`packages/local`）、中立的な公開画面チェック既定値 | チューニング済みハイブリッド画面読み取り、`map` アプリインデックス、動画アプリ横断 `search` |
| 動画と録画 | ローカルの `recording.mp4` と `steps.json`（`--record`）、iPhone ReplayKit H.264 およびアプリ音声ストリーム、単一端末での BYOK `scrape`・`crawl`・`interact --formats video` | ホスト型 WebRTC Live View、ホスト型動画リプレイ、大規模なリアルタイム複数端末動画スクレイピング |
| シークレット・メッセージング・ネットワーク | ローカル Chrome Playwright CDP（`lusor browser`）、Herdr Mod と Layout、Rex 端末ペイン（`lusor rex`） | Lusor Vault と 1Password `secrets`、米国実在非 VoIP SMS 番号、Agent Mail 受信箱、Lusor Internet（地域指定・ローテーション・固定 IP、BYOP SOCKS5）、GPS 制御、`maxCredits`、ワークスペース課金 |

---

## 手元の端末でローカル実行する（Android または iPhone）

Lusor Local は自分のコンピューターから手元のスマートフォン上でエージェント、スクレイピング、クロール、`interact` ターンを実行します。設定したモデルプロバイダーを自分の API キーで呼び出すため、Lusor アカウントは不要です。

要件：

- **ランタイム。** Node 22.19 以上、または [Bun](https://bun.sh)。Bun の場合は `bunx --bun lusor-ai` を実行します。`lusor` コマンドをグローバルに追加するには `npm install -g lusor-ai` を実行します。
- **Android。** `PATH` 上の `adb` と、Wi-Fi（`adb connect` またはワイヤレスデバッグ）、USB `adb`、もしくは Android エミュレーターで接続された Android 端末。
- **iPhone。** 隔離トンネル（`--wda-url`、暗号化 CoreDevice トンネルや SSH ループバック転送など）、USB `iproxy`、または iOS シミュレーター経由で [`apps/ios-wda`](apps/ios-wda) の Lusor WebDriverAgent ランナーを動かす Xcode 入り Mac。
- **エージェント実行用のモデルキー。** `run` と `interact --prompt` に必要です。デフォルトモデルは `deepseek/deepseek-flash`（`DEEPSEEK_API_KEY`）です。`ANTHROPIC_API_KEY` を使う `anthropic/claude-sonnet-4-6` など別プロバイダーを使う場合は `--model` を指定します。

```bash
export DEEPSEEK_API_KEY="sk-..."

# Run an agent task and record recording.mp4 and steps.json locally
npx lusor-ai run "Open Settings and tell me which Android version this phone runs." --record

# Send screenshots and the UI tree to your own vision model
export ANTHROPIC_API_KEY="sk-ant-..."
npx lusor-ai run "Which colour is the Settings icon?" --read hybrid --model anthropic/claude-sonnet-4-6

# Read an app page as Markdown with a saved screenshot
npx lusor-ai scrape app://settings --read hybrid --formats markdown,screenshot

# Crawl Settings and the pages its first two rows open
npx lusor-ai crawl app://settings --limit 3

# Watch five TikTok videos with your own vision model and Whisper-compatible transcriber
export OPENAI_API_KEY="sk-..."
npx lusor-ai crawl app://tiktok --formats video --limit 5

# Forward Chrome DevTools Protocol on an Android phone for Playwright
npx lusor-ai browser

# Keep the forward on a fixed local port instead of an ephemeral port
npx lusor-ai browser --port 9222
```

`devices` は接続中端末の JSON 配列を出力し、未接続の場合は `[]` を出力します。`adb` が見つからず iPhone ランナーも応答しない場合は構造化エラーを出力し終了コード 2 で終了します。`run`、`scrape`、`crawl`、`interact` はそれぞれ 1 つの JSON オブジェクトを出力し、完了時に 0、失敗時に 1、実行前の拒否時に 2 で終了します。端末が 1 台だけ接続されている場合は `--device` を省略できます。すべてのフラグ、動画スクレイピングオプション、ローカルの `interact --code` / `--direct` ターン、macOS 上の `lusor rex` ライブペインについては [`packages/cli/README.md`](packages/cli/README.md) を参照してください。

ローカル実行では `--record` を指定したときのみ動画を録画し、`./lusor-artifacts/sessions/<session id>/`（または `--artifacts <dir>`）配下に `recording.mp4` と `steps.json` を保存します。録画ファイルは自分のマシン内に留まり Lusor へアップロードされることはありません。一方、設定したモデル・ビジョン・文字起こしプロバイダーには、送信を選択した画面内容・動画フレーム・アプリ音声が送られます。

### iPhone と iOS シミュレーター

Lusor Local は [`apps/ios-wda`](apps/ios-wda) の Lusor WebDriverAgent ランナーを通じて iPhone または iOS シミュレーターを操作します。

1. Xcode 入りの Mac で [`apps/ios-wda/README.md`](apps/ios-wda/README.md) のコマンドに従いランナーをビルドし、`xcodebuild test-without-building` で起動します。
2. 隔離トンネル（暗号化 CoreDevice トンネルまたは SSH ループバック転送）、USB 上の `iproxy 8100 8100`（libimobiledevice 提供）、または iOS シミュレーター向けの `http://127.0.0.1:8100` 直接接続でランナーに到達します。共有 Wi-Fi LAN へのバインドは拒否されます。
3. `--wda-url` を渡すか `LUSOR_WDA_URL` をエクスポートします：

```bash
export LUSOR_WDA_URL=http://127.0.0.1:8100
npx lusor-ai devices --wda-url "$LUSOR_WDA_URL"
npx lusor-ai run "Open Settings and turn on dark mode" --wda-url "$LUSOR_WDA_URL" --record
npx lusor-ai scrape app://settings
```

フラグも環境変数も未指定の場合、ローカルコマンドは `http://127.0.0.1:8100` をプローブします。`iproxy` 経由で iPhone 録画や `--formats video` を使う場合は、8100 に加えてポート 9300、9301、9302 も転送し、`ffmpeg` を `PATH` に用意してください。ReplayKit Broadcast はアプリが音声を再生している間アプリ音声を運びます。Android の動画クリップは映像のみです。

### クローンから実行する

[Bun](https://bun.sh) でインストールし、`apps/agent-service` から `src/lusor-local.ts` を実行します：

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor
(cd packages/local && bun install) && (cd apps/agent-service && bun install)
cd apps/agent-service

bun run src/lusor-local.ts devices
bun run src/lusor-local.ts run "Open Settings and tell me which Android version this phone runs."
bun run src/lusor-local.ts crawl app://settings --limit 3
```

`runLocal` の組み込みや [`config.toml`](apps/agent-service/config.toml) でのカスタムモデル設定については [`apps/agent-service/README.md`](apps/agent-service/README.md) をご覧ください。

### ネイティブ Rust CLI とクレート

`crates/` 配下の Rust ワークスペースは 3 つの MIT パッケージを提供します。[`crates/lusor-format`](crates/lusor-format)（`wasm32-unknown-unknown` 対応の画面フォーマッター）、[`crates/lusor-drivers`](crates/lusor-drivers)（決定論的なローカル Android `adb` およびループバック iPhone WebDriverAgent ドライバーと世代管理スナップショット対話エンジン）、そして [`crates/lusor-cli`](crates/lusor-cli)（リリースビルドでストリップ後 3.75 MiB、コールド起動 1.17 ms の単体 `lusor` バイナリ）です。Android 制御は Wi-Fi（`adb connect` およびワイヤレスデバッグ）、USB `adb`、Android エミュレーターで動作します。iPhone 制御は隔離トンネル（`--wda-url`）、USB `iproxy`、または iOS シミュレーター経由でループバック（`http://127.0.0.1:8100`）上の Lusor WebDriverAgent に接続します。

```bash
git clone https://github.com/lusor-ai/lusor.git
cd lusor/crates
cargo build --release -p lusor-cli
cargo install --path lusor-cli

lusor --version
lusor devices
lusor doctor
lusor interact --direct '[{"type":"state"}]'
```

全サブコマンド、終了コード、環境変数については [`crates/lusor-cli/README.md`](crates/lusor-cli/README.md) を参照してください。

### 実験的な Blood 移植版

[`experimental/lusor-blood`](experimental/lusor-blood) は、決定論的な Lusor Local コアを [Blood](https://github.com/anomalyco/blood)（`0.0.22`）へ移植した MIT ライセンスの実験版です。Blood `0.0.22` は実験的なプレアルファソフトウェアであるため、本番用途には TypeScript の `lusor-ai` CLI または Rust の `lusor-cli` バイナリを使用してください。この移植版は決定論的ローカルコアのみを対象とし、Blood の TLS・暗号ライブラリを省略し、`std.Unsafe` を一切使用していません。

公式 Blood ツールチェーンをインストールします：

```bash
curl -fsSLO https://github.com/anomalyco/blood/raw/HEAD/tools/install/install.sh && sh install.sh
export PATH="$HOME/.blood/bin:$PATH"
```

`experimental/lusor-blood` 内でチェック、テスト、ビルド、ベンチマークを実行します：

```bash
cd experimental/lusor-blood
blood --all-errors check
blood test
blood build --release -o ./lusor-blood
./lusor-blood devices
bash bench/run.sh
```

[`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) の 3 実装比較におけるパリティと性能結果：

| 指標 | TypeScript (Bun) | Rust (`lusor-cli` / bench) | Blood (`lusor-blood`) |
| --- | ---: | ---: | ---: |
| バイナリサイズ（ストリップ後） | 102.34 MiB（Bun ランタイム） | 5.85 MiB CLI / 0.52 MiB bench | 1.25 MiB |
| `--version` コールド起動（中央値） | 22.16 ms | 1.41 ms CLI / 1.06 ms bench | 1.04 ms |
| 440 ノード `compact` 形式（`large_catalog.xml`） | 2.84 ms | 1.16 ms | 1.07 ms |
| 出力 SHA-256 パリティ（269 ゴールデンケース＋3 XML フィクスチャ） | ベースライン | 完全一致 | 完全一致 |

詳細な計測手法と注意点については [`experimental/lusor-blood/README.md`](experimental/lusor-blood/README.md) および [`experimental/lusor-blood/BENCHMARKS.md`](experimental/lusor-blood/BENCHMARKS.md) をご覧ください。

---

## このリポジトリの構成

| パス | 内容 |
| --- | --- |
| [`packages/sdk`](packages/sdk) | OpenAPI 仕様から型生成された Lusor API 用 TypeScript クライアント `@lusor/sdk`。MIT。 |
| [`packages/sdk-python`](packages/sdk-python) | スネークケースの Lusor API 用 Python クライアント `lusor`。MIT。 |
| [`packages/cli`](packages/cli) | ローカル端末および `--cloud` 実行用のコマンドラインツール `lusor-ai`（`npx lusor-ai`、`bunx --bun lusor-ai`、またはグローバル `lusor`）。MIT。 |
| [`packages/local`](packages/local) | ローカル Android `adb` ドライバー、iPhone WDA ドライバー、UI ツリーリーダー、`InteractEngine`、クロールウォーカー、画面チェック、ローカルレコーダーを含む `@lusor/local`。MIT。 |
| [`apps/agent-service`](apps/agent-service) | Pi ベースの Lusor 端末エージェントランナー、端末ツール、スクレイプ・クロールランナー、および `lusor-local`。MIT。 |
| [`packages/format`](packages/format) | 画面要素をモデル向けのコンパクトなテキストにシリアライズする `@lusor/format`。MIT。 |
| [`packages/pi`](packages/pi) | Lusor Cloud 経由で画面読み取り、アプリクロール、動画アプリ検索、端末エージェント実行を行う [Pi](https://pi.dev) 拡張機能 `@lusor/pi-phone-use`。MIT。 |
| [`apps/ios-wda`](apps/ios-wda) | Appium WebDriverAgent v16.5.0 からフォークされた Lusor WebDriverAgent ランナー。BSD-3-Clause。 |
| [`apps/shared-adb-lib`](apps/shared-adb-lib) | `apps/ios-wda` が実行する前にコマンドフィールドとテキストを拒否リストと照合する Rust ライブラリ。MIT。 |
| [`crates/lusor-format`](crates/lusor-format) | `@lusor/format` とバイト単位で一致する Rust 製画面フォーマッター（ネイティブおよび `wasm32` ターゲット対応）。MIT。 |
| [`crates/lusor-drivers`](crates/lusor-drivers) | Rust 製ローカル Android `adb` およびループバック iPhone WDA ドライバーと決定論的 `InteractEngine`。MIT。 |
| [`crates/lusor-cli`](crates/lusor-cli) | ローカル端末制御、診断、スキルインストール、直接操作のための単体 Rust `lusor` CLI バイナリ。MIT。 |
| [`experimental/lusor-blood`](experimental/lusor-blood) | 決定論的 Lusor Local コアの実験的プレアルファ Blood `0.0.22` 移植版と 3 実装比較ベンチマーク。MIT。 |
| [`kits`](kits) | `SKILL.md`、型付き `@lusor/sdk` ランナー、JSON Schema、検証済みサンプル出力を備えた結果重視の実行可能モバイル自動化ジョブ。MIT。 |
| [`skills`](skills) | 特定アプリの操作方法をエージェントに教えるコンパクトな Markdown ガイド（1 アプリ 1 フォルダー）。MIT。 |
| [`skills-unverified`](skills-unverified) | 実機での検証前のコミュニティ製・ドラフト版アプリスキル。MIT。 |
| [`examples`](examples) | `@lusor/sdk` 2.1.0 を用いたエージェント、構造化出力、直接制御の実行可能な TypeScript サンプル。MIT。 |
| [`integrations/herdr`](integrations/herdr) | 端末一覧表示、`lusor-ai` タスク起動、ターミナル横でのライブ画面表示を行う Herdr Mod および Layout。MIT。 |
| [`integrations/rex`](integrations/rex) | macOS 上の Superlogical Rex 内でローカル Android・iPhone・Lusor Cloud 画面を表示・操作する Rex 端末ペイン（`rexphone`）。MIT。 |
| [`integrations/raycast`](integrations/raycast) | 接続済み Lusor 端末でタスクを開始し、ステータス・閲覧専用ライブビュー・リプレイを確認できる macOS 向け Raycast 拡張機能。MIT。 |
| [`benchmarks/androidworld`](benchmarks/androidworld) | 2026 年 11 月 9 日の Lusor による AndroidWorld 実行の証跡。AndroidWorld テストアプリ用 6 件のアプリスキルを含む（ベンチマーク証跡として公開。Lusor のエージェントはこれらを読み込みません）。MIT。 |

## ベンチマークデータ

2026 年 11 月 9 日の AndroidWorld 実行における全タスクは、誰でもスコアを検証できるよう公開されています：

- [結果](https://lusor.ai/benchmarks/androidworld) では両採点器のスコア、所要時間、コストを確認できます。
- [全 116 タスク](https://lusor.ai/benchmarks/androidworld/tasks) では各タスクの結果、ステップ、動画を一覧できます。
- [生データ](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/index.json) では全タスクの `task.json`、`steps.json`、動画と [SHA256SUMS](https://data.lusor.ai/benchmarks/androidworld/2026-11-09/SHA256SUMS) を提供しています。
- [lusor-ai/androidworld](https://github.com/lusor-ai/androidworld) では手法、タスク別結果、ステップデータを 1 つのリポジトリで公開しています。

この 116/116 のスコアは、2026 年 11 月 9 日の本番 Lusor ビルドで DeepSeek V4.1 Flash（low effort）を用いて得られたものです。本リポジトリのオープンソース CLI およびローカルランナーは別リリースであり、ベンチマーク計測されていません。

## リソース

- [ドキュメント](https://docs.lusor.ai)
- [Built on Pi アーキテクチャ記事](https://lusor.ai/blog/built-on-pi)
- [API リファレンス](https://docs.lusor.ai/api-reference/introduction)
- [SDK 変更履歴](packages/sdk/CHANGELOG.md)
- [ヘルプセンター](https://docs.lusor.ai/help)
- 予備スマートフォンやモバイルラックのホスティング、および近日公開予定のホワイトラベル埋め込み向けの [Lusor Earn](https://lusor.ai/earn) ウェイトリスト

## コントリビューション

特に新しい Kits や App Skills の Issue や Pull Request を歓迎します。まず [CONTRIBUTING.md](CONTRIBUTING.md) をお読みください。脆弱性の報告については [SECURITY.md](SECURITY.md) をご覧ください。

## 責任ある利用

Lusor は利用権限のあるアカウントとアプリでのみ使用し、各アプリの利用規約を遵守してください。App Skills と Kits はナビゲーションおよび正当なアプリ利用を対象としており、アプリのセキュリティ、レート制限、または規約を回避する投稿は受け付けられません。

## ライセンス

リポジトリルート、`packages/cli`、`packages/local`、`apps/agent-service`、`apps/android-engine`、`apps/android-app`、`packages/sdk`、`packages/sdk-python`、`packages/pi`、`packages/format`、`apps/shared-adb-lib`、`crates/*`、`experimental/lusor-blood`、`integrations/*`、`plugins`、`examples`、`challenges`、`skills`、`kits`、`skills-unverified`、`benchmarks`、`docs` は MIT ライセンスの下で提供されます（[LICENSE](LICENSE) を参照）。`apps/ios-wda` は [`apps/ios-wda/LICENSE`](apps/ios-wda/LICENSE) の BSD 3-Clause License に基づく WebDriverAgent のフォークです。サードパーティコードを含むリポジトリ内の全ライセンスは [NOTICE](NOTICE) に記載されています。

---

[Website](https://lusor.ai) · [Docs](https://docs.lusor.ai) · [Earn](https://lusor.ai/earn) · [Discord](https://discord.gg/9tET4gQPV4) · [X](https://x.com/lusor_ai) · [プライバシー](https://lusor.ai/privacy) · [利用規約](https://lusor.ai/terms)
