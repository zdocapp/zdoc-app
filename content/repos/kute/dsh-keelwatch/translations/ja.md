<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/kute/dsh-keelwatch) | 
[Español](https://zdoc.app/es/kute/dsh-keelwatch) | 
[Français](https://zdoc.app/fr/kute/dsh-keelwatch) | 
[日本語](https://zdoc.app/ja/kute/dsh-keelwatch) | 
[한국어](https://zdoc.app/ko/kute/dsh-keelwatch) | 
[Português](https://zdoc.app/pt/kute/dsh-keelwatch) | 
[Русский](https://zdoc.app/ru/kute/dsh-keelwatch) | 
[中文](https://zdoc.app/zh/kute/dsh-keelwatch)

# dsh-keelwatch

![ダッシュボード](https://kute.github.io/dsh-keelwatch/images/dashboard.png)

> 上の画像はレイアウトを示すためにダッシュボードのサンプルデータモード（`?demo=1`）を使用しています。実運用ページでは自身のセッションが表示されます。

Keelwatch は、DeepSeek Harness（DSH）をアップグレードする前に現実的な疑問へ答えるためのツールです：**自分のセッションが依存しているツールは、アップグレード後も正しく動作するのか？** バージョン 2 では、リアルタイムのプラグイン監視と、検査・アップグレードリハーサル・復旧のためのローカル CLI を統合しています。

| 課題 | 起きている現象 | Keelwatch の働き |
|:---|:---|:---|
| プラグインが静かに動かなくなる | DSH は問題なく起動するが、ある機能が消えている | すべての bundle の読み込み結果を読み取り、失敗したパッケージを正確に報告する |
| アップグレード後にセッションからツールが消える | 以前成功していた呼び出しが消滅、または形式が変わる | 過去の直接呼び出しと、最新リクエストヘッダー内のツール名・入力スキーマを比較する |
| DSH が起動できない | GUI もチャットレポートも使えない | ローカルのマニフェストとパッチを検査し、チェックポイントと比較して、管理対象の Keelwatch 設定を復元できる |
| 上流が更新され、次回再インストール時に壊れる | 今日は動くが、アップグレード後に壊れる | 宣言された依存関係の範囲をレジストリと比較し、ドリフトを分類する（major / minor / patch） |
| 壊れた 1 つのツールが無限にリトライされる | トークンを消費し、ターンが遅くなる | セッション・ツール単位で任意にクールダウンを適用する。ユーザーによるキャンセルとブレーキ拒否は除外 |
| トークンコストの内訳が不明 | 請求は大きいが原因が分からない | サーフェストークンをソース別（`user` / `model` / `tool` / `plugin:xxx`）に帰属させ、最も高コストな個別メッセージを一覧表示する |

## まず、bundle とは？

DSH の **プロファイル**（`~/.dsh/profiles/<name>/`）は複数のプラグインを組み合わせたものです。インストールする単位が **bundle** で、1 つの npm パッケージと、プロファイルへ複数のプラグイン*行（row）*を挿入する設定パッチ（`cordis.patch.yml`）で構成されます。そのため「プラグインが壊れた」という状況には、パッケージの読み込み失敗と、特定の行の設定ミスの両方が考えられます。レポートの `bundles:` 行がパッケージ層、`row` が設定層を表します。

## インストール

```sh
# Choose one source. Use a separate profile for testing.
dsh plugin --profile keelwatch-verify add @kutebai/dsh-keelwatch

# Local tarball from npm pack or a release
dsh plugin --profile keelwatch-verify add ./kutebai-dsh-keelwatch-2.0.0.tgz

# Repository with prebuilt lib/
dsh plugin --profile keelwatch-verify add github:kute/dsh-keelwatch

# Local development (directory link; rebuild + restart after changes)
pnpm install --frozen-lockfile
pnpm build
dsh plugin --profile keelwatch-verify add "$PWD"
```

**DSH プラグインマーケットの場合**：中央インデックスはありません。「Plugins → Discover → Add index source」に次の URL を追加してください：

```
https://kute.github.io/dsh-keelwatch/index.json
```

対応 DSH バージョン範囲：`>=0.3.0-rc.2 <0.4.0-0 || >=0.4.0-rc.1 <0.5.0-0`。本パッケージには Node `>=22.19` が必要です。CI で使用している DSH ランチャーは `^24.22.3 || >=26.13.1` を必要とします。DSH 0.2.x には Keelwatch 0.4.3 を使用してください。

## CLI：アップグレードを確認する

ソースのチェックアウトから実行する場合は、以下の `keelwatch` を `node lib/cli.js` に置き換えてください。パッケージをインストール済みの npm プロジェクトでは `./node_modules/.bin/keelwatch` を使用します。既定のプロファイルは `web` です。別のプロファイルを扱う場合は `--profile` を明示してください。出力は JSON 形式です。`--out file.json` は新規ファイルを作成し、既存ファイルの上書きを拒否します。

```sh
keelwatch doctor --profile keelwatch-verify
keelwatch preflight --profile keelwatch-verify --target 0.4.0-rc.1 --candidate ./my-bundle
keelwatch sessions --profile keelwatch-verify
keelwatch incidents --profile keelwatch-verify
keelwatch impact --profile keelwatch-verify --bundle my-bundle
keelwatch simulate --profile keelwatch-verify --threshold 3
```

- `doctor`（エイリアス `inspect`）と `preflight` は、候補コードをインポートせずにファイルを検査します。ターゲット検査ではエンジン範囲、依存関係、パッチ行、および選定された互換性ヒントを確認します。`preflight` は静的検査で検出なしなら **0**、ブロッキングな非互換があれば **1**、リスク・証拠不足・入力不正があれば **2** で終了します。`doctor` も非ブロッキングな検出結果を JSON で報告し、終了コード 0 を返します。
- その他のコマンドには保存済みの観測データが必要です。`sessions --from-profile old --profile new` はプロファイル間で同一のセッション仮名を照合します。`missing` と `changed` は過去の成功した直接呼び出しと比較した結果であり、`unknown` は現在の証拠が利用できないことを示します。存在だけでは実行成功を証明できません。`impact` は観測されたプリセットと明示的な `toolToBundle` マッピングに依存します。
- `simulate` は記録された結果を、指定した連続エラーしきい値（2〜100）の既定ポリシーに対してリプレイします。`successes` は本来ブロックされていたはずの成功呼び出し件数を数えます。

### ローカルリハーサルを実行する

```sh
keelwatch rehearse --allow-exec --bin "$OLD_DSH_BIN" --repeat 2 --out before.json
keelwatch rehearse --allow-exec --bin "$NEW_DSH_BIN" --baseline before.json --with ./my-bundle
keelwatch isolate --allow-exec --bin "$NEW_DSH_BIN" --with ./bundle-a --with ./bundle-b
```

信頼できる DSH の `lib/bin.js` ファイルと、依存関係インストール済みのローカル bundle への絶対パスを使用してください。各試行はループバックのモックモデルを備えた一時的なヘッドレスプロファイル上でコードを実行します。**OS レベルのサンドボックスは提供されません。** モックモデルは `keelwatch_report` のステータスのみを要求します。`--tool` は宣言を確認するだけで、キャプチャ済みのツール呼び出しを再実行することはありません。`--profile` は観測された要件をヘッドレスヘッダーと比較するため、Web プリセットとは異なる場合があります。ベースライン比較では削除または変更されたツールを検出します。`isolate` には成功するベース構成と再現可能な失敗の組み合わせが必要で、宣言された依存関係はまとめて保持します。

### ベースラインの保存と復旧

```sh
keelwatch checkpoint --profile keelwatch-verify
keelwatch scenario --profile keelwatch-verify --tool read --out read.json
# After the change, exercise the tool in DSH and let observations flush.
keelwatch verify --profile keelwatch-verify --scenario read.json
keelwatch diff --profile keelwatch-verify
keelwatch recover --profile keelwatch-verify --dry-run
```

変更を加える**前**に、現在の実行でアクティブな行と成功した直接呼び出しを観測したうえでチェックポイントを作成してください。チェックポイントはプロファイルごとに 1 つ保持されます。`verify` は最新セッションまたは `--session <pseudonym>` について、起動以降のスキーマ一致と成功した直接呼び出し結果を確認します。証拠が不足しているか検証に失敗した場合は終了コード 1 を返します。

`configChanges` と `canRestoreRow` を確認してください。プレビューを適用するには、**現在の** `patch` 識別子を指定して `keelwatch recover --profile keelwatch-verify --confirm <patch>` を実行します。復旧処理はパッチをバックアップしたうえで、Keelwatch が管理する `config` のみを変更します。パッケージバージョン、その他の行、手書きの YAML はそのまま保持されます。再起動して再度検証してください。

## 設定

プロファイルの上書き管理方法を選択します：

1. **Web GUI** — Plugins → `@kutebai/dsh-keelwatch` → configuration。保存時に値が検証され、バックアップ作成後に行の `config` が 1 行の JSON マッピングに置き換えられます。
2. **YAML** — `~/.dsh/profiles/<profile>/cordis.patch.yml` を直接編集します。GUI では手書きのブロックマッピングは読み取り専用として扱われます。

```yaml
- id: keelwatch
  config:
    driftRadar:
      enabled: true
      checkIntervalHours: 24     # 0 = scan at startup only
      alertLevel: major          # major | minor | all
      whitelist: []
      registryUrl: ''            # empty = https://registry.npmjs.org
      requestTimeoutMs: 8000
    failureBrake:
      enabled: false             # enable with log to observe without blocking
      action: log                # log | brake
      maxConsecutiveErrors: 5
      thresholds: {}             # e.g. {read: 3}
      cooldownMinutes: 10
      windowSize: 0              # 0 = off; otherwise 5–200 results
      failurePercent: 80         # 10–100; applies to a full window
      maxBackoff: 1              # 1–32; failed probes double the cooldown up to this multiple
      tools: []
      exclude: []
      neverBrake: [ask_user_question]
    costAttribution:
      enabled: true
      captureRuntime: true       # session and incident timeline
      previews: false            # opt in to 100-character message excerpts
      retentionDays: 7
      topN: 10
      toolToBundle: {}
    dashboard:
      enabled: false        # opt-in: serves /keelwatch/dashboard
      refreshSeconds: 30    # 10-600
```

## ダッシュボード（オプトイン、既定でオフ）

プラグイン設定ページ、または YAML から有効にします：

```yaml
dashboard:
  enabled: true       # default false
  refreshSeconds: 30  # 10–600
```

設定ページから **打开仪表盘 ↗** を開くか、同じ DSH オリジン上で `/keelwatch/dashboard` にアクセスしてください。合成データを見るには `?demo=1`、英語表示にするには `?lang=en` を付けます。

8 つのタブで機能一覧、セッション、トレース、使用量、インシデント、変更、保護、アップグレード／復旧をカバーします。セッションやツールで絞り込み、タイムスタンプ・件数・イベント種別・コード・所要時間を含むインシデント要約をエクスポートできます。タブの下には bundle の健全性、ドリフト、ブレーキ状態、ツール所要時間、トークンソース、高コストメッセージ、7 日間の推移、直近の履歴が表示されます。

DSH はループバックにバインドした状態を維持してください。ホストが GUI トークンを公開している場合、ダッシュボード・ステータス・設定・履歴の各ルートにはそのトークンが必要です。そうでない場合は、`Origin` が存在する際にそのホストを `Host` と比較し、`Origin` のないリクエストは通過できます。ダッシュボードをオフにすると、ダッシュボードとステータスのルートのみが削除されます。

## 検出の実行タイミング

| チェック項目 | 実行タイミング |
|:---|:---|
| Bundle の健全性（読み込み失敗の有無） | 起動 5 秒後、有効化時はレーダーのスケジュールに従って定期実行 |
| 依存関係ドリフト | 起動時、その後 `checkIntervalHours` ごと |
| 障害ブレーキ | リアルタイム：各呼び出し後に集計し、次回呼び出し前に適用 |
| トークン／レイテンシ | リアルタイムに蓄積し、オンデマンドで集計 |

`checkIntervalHours`（既定 24、`0` は起動時のみ）で定期チェック間隔を設定します。レポートとダッシュボードのリクエストは短命のスキャンキャッシュを共有し、必要に応じて新規スキャンを実行する場合があります。

## 通知方法

1. **ログ** — 重大な検出結果は `stderr`（例：`~/Library/Logs/dsh-web.err.log`）にも出力されるため、セッションを開かなくても記録が残ります。
2. **プラグインページ** — 時刻、レベル、1 行のバイリンガル説明を備えた *recent detections* リストを表示します。
3. **チャット** — `keelwatch_report` で完全なレポートと結論を取得します。

監視ノイズを会話へ自動挿入することは一切ありません。プッシュはコンテキストを消費しますが、プルならクリーンに保てます。

## 履歴の保存場所

| 場所 | 内容 |
|:---|:---|
| プラグインページ → recent detections | 直近 20 件：時刻、レベル、ZH + EN |
| `$DSH_HOME/keelwatch/profiles/<profile>/history.jsonl` | 生レコード（`kind`/`level`/`en`/`zh`/`detail`/`at`） |
| `GET /keelwatch/history?limit=50` | 同じデータを HTTP 経由で取得 |

`DSH_HOME` の既定値は `~/.dsh` です。2.0 ではプロファイルごとに独立したディレクトリを持ち、旧バージョンの共有履歴やブレーキファイルは無視されます。履歴は 500 件および `retentionDays`（既定 7 日）で圧縮されます。`runtime.json` は最大 64 セッションと直近 512 件のイベントを保持します。ランタイムとブレーキの状態（`brake.json`）は 30 秒ごとおよび正常なアンロード時に書き出されます。明示的な `checkpoint.json` は置換または削除されるまで残ります。

レコーダーはセッションおよび呼び出しの仮名、名称、スキーマ指紋、使用量、結果のみを保存し、プロンプトやツール引数・実行結果は記録しません。ランタイムスナップショットの記録を止めるには `captureRuntime: false` を設定してください。レーダーやダッシュボードが有効な場合、コスト帰属だけをオフにしても記録は継続されます。既存ファイルは残ります。`previews: true` を設定すると、ライブレポートやダッシュボードにメッセージ抜粋が表示される場合があります。チェックポイント、設定バックアップ、エクスポートデータは機密情報として扱ってください。

## レポート

```
keelwatch_report                                    # status (default)
keelwatch_report action=capabilities                 # registry and row states
keelwatch_report action=sessions                     # recent session changes
keelwatch_report action=incidents                    # recent grouped errors
keelwatch_report action=impact bundle=<pkg name>     # affected rows, presets and sessions
keelwatch_report action=disable bundle=<pkg name>   # turn off a broken bundle
```

各セクションには `EN:` と `ZH:` の両方が記載され、レポート末尾には対応が必要かどうかを示す 1 つの `Conclusion` が付きます：

```
[1] Bundles 插件包            29 tracked, no load errors
[2] Dependency drift 依赖漂移 19 scanned, 2 findings (minor)
[3] Failure brake 失败刹车    disabled in configuration
[4] Tool time 工具耗时        per tool: calls, errors, total, p95
[5] Tokens 上下文成本          surface / total per session, by source kind
[6] Conclusion 结论           incomplete if coverage is insufficient
Runtime 运行诊断              profile, DSH version, pending rows, changes, incidents
```

読み方のポイント：

- `bundles` はパッケージ層（同梱されているが無効化済みの bundle を含む）であり、`drift` は実際にディスク上に `package.json` が存在するパッケージのみをスキャンするため、件数は異なります。
- `alertLevel: major` で `no findings` となるのはメジャーバージョン境界を越えたものがないという意味に過ぎません。マイナー更新も確認するには `all` を設定してください。
- `unattributed` は、起動前のメッセージや期限切れレコードなどによりソースが特定できないことを意味します。

## 意図的に行わないこと

タイムアウト、キャンセル、繰り返し呼び出しのリマインダーはホスト側の責務です。Keelwatch は実行中の呼び出しやプラグインのソースコードには手を加えません。

## 帰属の精度

| 指標 | 精度 |
|:---|:---|
| セッション合計、コンテキスト圧迫度 | 正確（ホストの `ctx.tokenMeter`） |
| メッセージソース種別ごとのトークン数 | Keelwatch 読み込み後に観測されたイベントについて正確 |
| ツール別のレイテンシとエラー率 | 実行と最終結果が対応付けられた呼び出しが対象。p95 は各ツール直近 200 サンプルを使用 |
| npm パッケージへの帰属 | 明示的なツールマッピングまたはプラグイン提供のソースラベルに基づく |

## 開発

```sh
pnpm install --frozen-lockfile
pnpm build      # tsc -> lib/ ; browser half src/client/index.js -> lib/client.js
pnpm typecheck
pnpm test
pnpm market:check
pnpm verify:host "$OLD_DSH_BIN" "$NEW_DSH_BIN"
pnpm verify:web "$NEW_DSH_BIN"  # requires Google Chrome
pnpm measure                    # synthetic tools/result observer timings
```

開発には pnpm 11 を使用してください。`test/e2e-cordis.test.mjs` は実際の Cordis を使ってプラグインをマウントします。静的に注入されるのは `tools` のみです。タイマーは `std:timer`、レガシー `timer` サービス、またはライフサイクルに紐づく Node タイマー経由で解決されます。

検証とロールバック：[VERIFY.md](VERIFY.md)、[scripts/rollback.sh](scripts/rollback.sh)。

## ライセンス

[MITNC-1.1](LICENSE)（MIT + No Capture License）— ソース公開型であり、OSI オープンソースではありません。
