# Passenger

**デバッガー、プロファイラー、Hot Reload を内蔵。** C# と .NET のための無料 IDE です。どの停止位置からでもそこに至るまでの処理をさかのぼって確認でき、各行の値を読み取り、実行中にコードを変更し、時間とメモリーの使われ方を把握し、データベースのクエリと編集を行い、入力に合わせて XAML が組み上がる様子を確認し、Compose ファイルや Aspire アプリのあらゆるサービスをデバッグできます。コーディングエージェントからもこれらすべての機能を利用できます。.NET 11 上に構築されており、C# 15 を解釈し、ランタイム async を書かれたとおりにステップ実行できます（[.NET 11](#net-11-and-c-15)）。MIT ライセンスの無料オープンソースソフトウェアとして Windows、macOS、Linux に対応しており（[インストール](#installing)）、英語のほか 10 言語を利用できます（[対応言語](#in-your-language)）。

<p align="center">
  <a href="https://passenger-ide.net">ウェブサイト</a> •
  <a href="https://passenger-ide.net/#download">ダウンロード</a> •
  <a href="docs/release-notes/0.5.8.md">0.5.8 の新機能</a> •
  <a href="#what-it-does">主な機能</a> •
  <a href="#installing">インストール</a> •
  <a href="#your-coding-agent-using-the-ide-as-you-do">コーディングエージェント連携</a> •
  <a href="#building">ビルド</a> •
  <a href="CONTRIBUTING.md">コントリビュート</a>
</p>

<p align="center">
  <a href="https://www.star-history.com/zaneris/passenger">
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank"><img alt="Star History: GitHub トップリポジトリ、グローバルランク" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=rank&theme=dark"></picture>
    <picture><source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending"><img alt="Star History: 本日の GitHub トレンドリポジトリ" src="https://api.star-history.com/badge?repo=Zaneris/passenger&type=trending&theme=dark"></picture>
  </a>
</p>

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/step-back-light.webp">
  <img src="site/images/step-back-dark.webp" alt="C# メソッドの未処理例外で停止している Passenger：例外をスローした行の下に表示された例外カード（メッセージ、例外をスローした呼び出しへ戻る操作、スタックトレース）と、その下の Debug ウィンドウのタイムライン（メソッドの記録された 3 回の呼び出しと引数・結果、およびフレームと値）">
</picture>

こうしたツールは通常、有料の IDE やアドオンに含まれています。Passenger ではこれらが IDE の一部として組み込まれており、MIT ライセンスの無料オープンソースとして業務でも個人プロジェクトでも同様に利用できます。アカウント、ライセンスキー、テレメトリーは一切不要です。

- **初回セッションから有効なステップバックデバッグ：** デバッグするすべてのプログラムは実行中に記録されるため、未処理例外を含むどの停止位置からでも、そこに至る呼び出しとその値をさかのぼって確認でき、後続のコードのうち実行されない箇所を把握できます。
- **Hot Reload 対応デバッガー：** 実行中のプログラムへの編集の反映、メソッドの戻り値の表示、Smart Step Into、プログラムを停止しないスナップショットポイント、逆コンパイルされたライブラリの表示、複数プログラムの同時デバッグに対応しています。
- **CPU・メモリープロファイリング：** コールツリー、フレームグラフ、ヒープスナップショットの比較を行います。
- **データベースツール DB Deck：** SQLite、PostgreSQL、SQL Server、MySQL、MongoDB、Redis、DynamoDB、Azure や AWS の各種データベースなどに対応し、ライブスキーマからの補完付きクエリ実行、閲覧、単一トランザクションでの編集が行えます。
- **デザイナーとライブツリー：** Windows 上では Windows Forms 自身が描画する Windows Forms デザイナー、Avalonia・WPF・.NET MAUI の入力時リアルタイム XAML プレビュー、実行中アプリの Live Visual Tree（WinUI にも対応）、XAML Hot Reload を備えています。
- **カバレッジと継続的テスト：** テスト実行で到達した行と分岐をガターにマークし、編集の影響を受けるテストを保存時に再実行します。
- **AI エージェントが操作できる IDE：** Claude Code、Codex、GitHub Copilot、Antigravity などの MCP エージェントが Passenger を通じてビルド、テスト、デバッグ、プロファイリングを行い、作成したアプリやゲームを実際に試せます。
- **SQL 付きライブリクエストと EF Core マイグレーション：** N+1 クエリを検出し、`dotnet ef` を停止させる要因を事前に修正してマイグレーションを実行できます。
- **コンテナーおよび Aspire 上でのデバッグ：** Compose ファイル、Dockerfile、AppHost に含まれるすべての .NET サービスを実行中の場所でデバッグ、リロード、プロファイリングし、Aspire のメトリクスをグラフ化します。
- **ブラウザーでの Blazor WebAssembly デバッグ：** サーバー側コードと並べてデバッグでき、Hot Reload でページを保持します。
- **画像付きの失敗テスト：** 失敗した Avalonia ヘッドレステスト（xUnit v3）は当時の各ウィンドウの画像を保持します。Unit Tests ウィンドウは xUnit、NUnit、MSTest、TUnit に加え、Godot の GdUnit4、GUT、GoDotTest を実行できます。
- **ローカル履歴と 3 ウェイマージ：** Passenger が記録したファイルのあらゆるバージョンを確認でき、Git の競合をマージできます。
- **C# および GDScript による Godot 4 ゲーム開発：** ゲームの実行、デバッグ、プロファイリング、Hot Reload に対応し、C# をシーンと照合チェックし、GDScript とシェーダーを Godot と同様に解析し、実行中ゲームのツリーと値をコードの横に並べます。

Visual Studio から移行される場合でも、そのキーバインドがデフォルトになっており、VS Code や IntelliJ IDEA のキーバインド（Rider のキーマップ準拠）も設定ひとつで切り替えられます。2024 年 8 月に Visual Studio for Mac が終了した Mac 環境において、Passenger は Apple Silicon および Intel Mac でネイティブに動作する本格的な .NET IDE です。

今後の計画は進行中のリリースを含め [milestones](https://github.com/Zaneris/passenger/milestones) で確認できます。本ページの画像はリポジトリに含まれるサンプルプロジェクトのもので、システムのライト／ダークテーマに合わせて表示されます。

## 主な機能

### .NET 11 と C# 15

Passenger は .NET 11 上に構築され、独自の .NET 11 ランタイムを同梱して動作します。対象プロジェクトは .NET 8 以降をターゲットにできます。C# 15 もネイティブに解釈され、union は宣言箇所で色分けされデバッガー上で保持値として表示され、コレクション式の `with(…)` 引数はプレビューエラーなしでビルドでき、プロジェクトファイルは `net11.0` と `LangVersion` 15 を補完します。.NET 11 のランタイム async でコンパイルされたコードは記述したとおりにステップ実行でき、`await` に対する Step Over はスレッドを問わず再開後にメソッドの次の行で停止し、Step Out は待機していた呼び出し元で戻り値を表示して停止します。ライブメトリクス、Requests ウィンドウ、エージェントのテレメトリーは .NET 11 プログラムを開始直後から読み取り（古いバージョンでは最初に数秒待機します）、メモリースナップショットはヒープを読み取ります。Hot Reload では .NET 11 SDK のブラウザーリフレッシュを通じてデバッグ中の Web アプリの開いているページに変更が反映され、Migrations ウィンドウは `.config/dotnet-ef.json` の既定値を使って EF Core 11 の `dotnet ef` を実行し、.NET 10 と .NET 11 の両方向けにビルドされたプロジェクトは各ランタイムでテストを実行します。SDK が未インストールの .NET 11 プロジェクトを開いた場合、Passenger は必要な SDK を案内し、インストール後すぐに認識します。

### デバッグ

デバッグするすべてのプログラムは特別な設定なしで実行中に記録されます。未処理例外を含むどの停止位置からでも、Step Back と Step Forward で引数・戻り値・例外とともにコードの呼び出しをたどることができ、スレッドをまたぐ非同期メソッドも追跡され、Timeline には現在のメソッドの各呼び出しが一覧表示されます。レコーダーはプログラム内で動作し実行を止めず、記録される呼び出し 1 回あたり約 0.27 µs のコストです。わずかなオーバーヘッドも気になる場合は Settings から無効化できます（[記録内容とコスト](docs/breakpoints.md#recorded-calls)）。停止時には現在の値から実行されないと判断される後続コードがグレーアウトされ、非同期メソッド内も含めてローカル変数の予定値が表示されます。スナップショットポイントを使えば、プログラムを停止させずに特定の行でスタックと値をキャプチャできます。

Passenger 独自のデバッガー（SharpDbg および ICorDebugSharp を出発点に ICorDebug 上で実装）は、条件・ヒットカウント・ログメッセージ付きブレークポイント、例外ブレークポイント、非同期コード（.NET 11 のランタイム async を含む）のステップ実行、Smart Step Into、メソッドの戻り値表示、Run to Cursor、Set Next Statement、ウォッチと式評価、各行で使用された値のインライン表示に対応しています。複数のプログラムをそれぞれ別のタブで同時にデバッグできます。シンボルがないライブラリのフレームでは逆コンパイルされたコードを表示します。ランタイムが対応する Windows x64 ではデータブレークポイントも利用できます。

デバッグ中にコードを編集すると、一時停止中でも実行中でも Hot Reload がプログラムに変更を反映します。適用できない編集は理由とともに Problems に表示され、既定ではプログラムを再起動して適用します。デバッガーなしでは `dotnet watch` 経由で Hot Reload が動作します。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/debugger-light.webp">
  <img src="site/images/debugger-dark.webp" alt="ブレークポイントで停止している様子：行の後ろに表示された値と、Debug ウィンドウのフレームおよび変数">
</picture>

Run | Attach to Process（Ctrl+Alt+P、Mac では ⌘⌥P）は、ローカルマシンと実行中のすべてのコンテナー内の .NET プログラムを一覧表示し、選択したプログラムを Passenger から起動したかのようにデバッグします。Reattach to Process（Alt+Shift+P）で直前のプロセスに再アタッチできます。Mac では Developer Tools へのアクセス権限、デバッガーのエンタイトルメント、署名などの事前設定は不要です。デバッガーは一時フォルダー内のパイプ経由でランタイムに接続するため、対象プログラムは同じユーザー、`TMPDIR`、`DOTNET_EnableDiagnostics` が 0 以外の状態で実行されている必要があります。.NET Framework と Mono には対応していません。

Blazor Web App の WebAssembly コンポーネントはサーバー側コードと同様にブラウザー内でデバッグできます。Chrome、Edge などの Chromium 系ブラウザーで .NET 独自のブラウザーデバッグプロキシを通じてブレークポイント、ステップ実行、フレーム、値を確認でき、Aspire 下やコンテナー内でも動作します。Hot Reload によりコンポーネントの編集は即座に反映され、保存されたスタイルシートはリロードなしで適用されます。

### プロファイリング

ランタイムの EventPipe を使ったサンプリングプロファイラーを、プログラムの最初の命令から開始するか実行中のプロセスにアタッチして利用できます。コールツリー、ホットスポット、フレームグラフ、割り当て、ガベージコレクションをタイムラインの任意の範囲に絞り込んで分析できます。メモリースナップショットは型ごとにヒープを集計し、各オブジェクトの保持サイズと生存させている最短パスを表示します。2 つのスナップショットを比較することで、新規生成・解放済み・生存中のオブジェクトを把握できます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/profiler-light.webp">
  <img src="site/images/profiler-dark.webp" alt="実行プロファイル：コールツリーの上部に配置されたタイムライン">
</picture>

### デザイナーと XAML

`.axaml` ファイルでは、プロジェクト自身のアセンブリと Avalonia のコンパイラー・プレビューアーを活用し、C# と同等の支援を受けられます。コントロール、プロパティ、値、リソース、セレクター、`x:DataType` に対して検証されるバインディングパスの補完、該当行への XAML コンパイラーエラー表示、C# への Go to Declaration、C# と XAML 間の双方向リネーム、Extract Resource、Extract Style、使用箇所からの不足プロパティ・コマンド・コンバーターの生成に対応しています。XAML Preview は入力に合わせてエディターの横にファイルを描画し、XAML ワークスペースではファイル・プレビュー・実行中アプリのツリーを並べて単一の選択状態を共有できます。保存された XAML ファイルは XAML Hot Reload で実行中の Avalonia または WPF アプリに反映されます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/xaml-light.webp">
  <img src="site/images/xaml-dark.webp" alt="Avalonia の .axaml ファイルで XAML 補完が開かれており、エディターの横に XAML Preview が描画されている様子">
</picture>

Avalonia アプリをデバッグすると、Live Visual Tree に現在のコントロール構造が表示され、Properties ウィンドウで選択した要素の各プロパティの値の由来と各スタイルの適用理由が確認できるほか、XAML の各行の後ろにバインディングの値が表示されます。要素・属性・プロパティの次の変更にブレークポイントを設定でき、失敗したバインディングは Problems に表示され、例外のようにデバッガーを停止させる修正も利用できます。プロファイラーは Avalonia アプリのフレームをグラフ化し、失敗した Avalonia.Headless テスト（xUnit v3）は当時の各ウィンドウの画像を保持します。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/live-tree-light.webp">
  <img src="site/images/live-tree-dark.webp" alt="Avalonia アプリのデバッグ中：要素の詳細を表示する Live Visual Tree と XAML 行の後ろに表示されたバインディング値">
</picture>

WPF プロジェクトでは、すべての OS でデザイン時データコンテキストに対するバインディングパス検証を含む同様の XAML 支援が受けられます。Windows では XAML Preview が WPF ファイルを描画し、デバッグ中の WPF アプリの Live Visual Tree が値の由来やスタイル・トリガー、Break When Value Changes、失敗したバインディングを表示します。他の OS では、コード支援のために WPF または Windows Forms プロジェクトをビルドし、実行は Windows のみである旨を表示します。

Windows では、Windows Forms フォームのデザインがコードの横に表示され、入力に合わせて Windows Forms 自身によって描画されます。Toolbox からコントロールをドラッグして配置・アンカー・ドックし、プロパティやイベントを編集すると、すべての変更が Windows Forms デザイナーと同様に `.Designer.cs` へ 1 回の Undo 単位で書き込まれます。WinUI の XAML は入力に合わせて補完・検証（コードに対する `{x:Bind}` を含む）され、パッケージ済み・未パッケージの両アプリが Hot Reload 付きで実行・デバッグできます。.NET MAUI のページはすべての OS でスマートフォン・タブレット・デスクトップとしてプレビューでき、含まれるビューを編集すると再描画され、Android デバイス／エミュレーター、iOS シミュレーター、Mac 上で実行中のアプリへ XAML Hot Reload が反映されます。詳細はウェブサイトの [デザイナーページ](https://passenger-ide.net/designers) をご覧ください。

### コンテナーと Aspire

ソリューションを開くと、すべての Compose ファイル（オーバーライド含む）、Dockerfile を持つプロジェクトまたは .NET SDK にイメージ生成を指定するプロジェクト、`.dcproj`、Aspire AppHost が実行構成として登録され、含まれるすべての .NET サービスがデバッガー・Hot Reload・プロファイラーのもとで動作します。Passenger はユーザー環境の `docker` コマンドとそのコンテキスト（Docker Desktop、Colima、OrbStack、Rancher Desktop、Podman、リモートエンジン）を使用します。既定では .NET サービス自身をビルドしてビルド出力から実行するため、コード変更時にイメージを再ビルドする必要がなく、Rerun は変更されたサービスのみを再起動します。Debug は各サービスを起動時に一時停止してコンテナー内にアタッチするため、他のサービスを動かしたまま 1 つのサービスだけをデバッグ・再起動・プロファイリングできます。New Solution と New Project は新規サービス用の Dockerfile、Compose ファイル、AppHost をそのまま実行・デバッグ可能な状態で生成します。

Containers ウィンドウには Compose プロジェクトとそのサービス、その他のコンテナー、イメージ、ボリューム、ネットワークが一覧表示され、ログ、統計情報、ファイル、詳細を確認できます。Dockerfile と Compose ファイルは入力に合わせて言語サーバー、BuildKit チェック、Compose 自身の解析を利用できます。Publish は複数タグ・複数プラットフォームで SDK コンテナーイメージを出力し、要求に応じて Docker Scout 経由で既知の脆弱性を表示します。

Aspire のオーケストレーターは AppHost の各プロジェクトリソースの起動を Passenger に依頼します。Aspire ウィンドウでは各リソースの状態・ヘルス・アドレス、コンソール・ログ・トレース、双方向の参照と待機関係、リソースごとのメトリクスグラフ、AppHost 全体のグラフを表示でき、作成されたコンテナーも実行に合わせて管理されます。AppHost から提供されない接続文字列を参照しているサービスは警告され、`WithReference` を追加するクイックフィックスが提示されます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/aspire-light.webp">
  <img src="site/images/aspire-dark.webp" alt="Passenger でデバッグ中の Aspire AppHost：ブレークポイントで停止し行の後ろに値を表示している API サービス、各サービスの Debug タブ、両サービスの稼働状態と API の詳細を表示する Aspire ウィンドウ">
</picture>

### Web アプリとデータ

Requests ウィンドウには、実行中の Web アプリが処理する各リクエストと実行されたデータベースコマンド（所要時間と行数付き）が表示され、N+1 クエリやスロークエリがマークされます。Run、Debug、Profile、Compose 実行、AppHost のサービスに対応しており、Passenger は表示している間だけ ASP.NET Core と EF Core のイベントを読み取ります。Migrations ウィンドウは各 DbContext のマイグレーションと指定環境（実行環境、Staging、任意の入力名）への適用状況を表示し、実行前に `dotnet ef` を止める要因（ツール、Design パッケージ、古いプロバイダー）を修正します。Endpoints ウィンドウは `.http` ファイルのリクエストと各 Web プロジェクトのルート（ビルドなしでコードから読み取り）を一覧表示し、OpenAPI ドキュメントからリクエストを生成します。Collect logs and traces を有効にすると、実行時の OpenTelemetry ログとトレースがコンソールの横に表示されます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/requests-light.webp">
  <img src="site/images/requests-dark.webp" alt="Aspire アプリの ASP.NET Core API を追跡する Passenger の Requests ウィンドウ：plants をループする minimal API ハンドラーの下で、各 GET /plants/thirsty リクエストが N+1 としてマークされ、繰り返される SQL クエリが読み取り回数と時間とともに ×6 と表示されている様子">
</picture>

### DB Deck

DB Deck は Passenger のデータベースツールです。SQLite、PostgreSQL、SQL Server、MySQL / MariaDB、DuckDB、ClickHouse、Snowflake、Redshift、IBM Netezza、Entra ID 対応の Azure データベース、IAM または Secrets Manager 対応の AWS データベース、Cosmos DB、MongoDB、Redis、DynamoDB、Cassandra に、Passenger 同梱ドライバーで対応しています。アプリ、user secrets、Compose や Aspire の実行環境がすでに使用している接続情報を自動検出し、明示的に操作したときのみ接続します。Passenger 内で動作する SQLite と DuckDB は開いているフォルダー外のファイルにはアクセスしません。スキーマの閲覧、ライブデータベースからの補完付き SQL 作成、グリッド上での行編集と単一トランザクション送信、実行プランの閲覧、スキーマ比較、図の描画、SSL や SSH トンネル経由の接続が可能です。詳細はウェブサイトの [DB Deck ページ](https://passenger-ide.net/databases) をご覧ください。

Azure SQL の場合は SQL Server を選択し、Cloud sign-in で Microsoft Entra ID を選びます。Connect や Test Connection を実行すると、サインインが必要な場合にサーバーのテナント向けのブラウザーが開き、認証後は自動的に続行します。認証情報はファイルではなくシステムの資格情報ストアに保存されます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/db-deck-light.webp">
  <img src="site/images/db-deck-dark.webp" alt="Passenger の DB Deck：appsettings.json の接続文字列から検出された API の SQLite データベースが右側のツリーに Plants・Waterings テーブルとともに開かれ、エディターのタブ内では追加・削除・フィルター・送信ツール付きのグリッドに Plants テーブルの行が表示されている様子">
</picture>

### Godot 4

C# または GDScript 単体の Godot 4 ゲームを、Settings | Languages and Frameworks | Godot で指定した Godot または自動検出された Godot で実行、デバッグ、プロファイリング、Hot Reload できます。C# や GDScript のブレークポイントでゲームを停止でき、保存したスクリプトがゲーム内でリロードされます。Run Current Scene で開いているシーンを再生し、Run Another Copy でマルチプレイヤー向けに最大 16 インスタンスを起動でき、Windows・macOS・X11 環境の Linux ではコードの横のペインにゲームを描画できます。New Project でゲームを作成し、Publish でプリセットからエクスポートでき、`project.godot` は設定ページとして開きます。

ゲームの C# はシーンと照合され、`GetNode<T>` のパスと型、`res://` / `uid://` パス、`[Export]` の値、シグナルとそのハンドラー、Godot が受け付ける各種文字列（入力アクション、グループ、アニメーション、オートロード、シェーダーパラメーター、翻訳、レイヤー、テーマ項目）の補完・検査・リネームに対応し、Godot が読み込めないシーンには修正案付きで警告が付きます。GDScript は Passenger による Godot パーサー・アナライザーの移植版で解析され、Godot を起動せずにほぼすべての警告・エラーと修正、補完、ホバー、Find Usages、C# やシーンにまたがるリファクタリング、Godot スタイルガイドに沿った Reformat Code が利用できます。シェーダーは Godot コンパイラーと同様に検査され、すべてのエラーと警告をまとめて表示します。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/gdscript-light.webp">
  <img src="site/images/gdscript-dark.webp" alt="Godot エディターを起動していない状態で、コード補完が開き Godot と同じ文言の警告が表示されている Passenger 上の GDScript">
</picture>

ゲーム実行中、Live Visual Tree はシーンツリーと値を表示し、実行中に調整した値をシーンに保持したり、ゲーム内のクリックでノードを選択したりできます。メンバーの値は行の後ろに表示され、エラーは実行後も該当行にピン留めされます。プロファイルでは GDScript の関数と Godot のフレーム時間を C# と同じコールツリーに統合して表示します。GdUnit4、GUT、GoDotTest のテストは Unit Tests ウィンドウで実行・デバッグできます。Godot エディター向け Passenger アドオンにより、Godot 側の Play から起動したゲームを Passenger でデバッグでき、1 ステップで Passenger を Godot のスクリプトエディターに設定できます。詳細はウェブサイトの [Godot ページ](https://passenger-ide.net/godot) をご覧ください。

### エディターと C#

イミュータブルな rope 上に構築された独自のテキストコントロールを採用し、マルチキャレット、折りたたみ、ソフトラップ、Extend Selection、ライブ／ポストフィックス／サラウンドテンプレート、インレイヒント、別ウィンドウへの分割とタブ移動に対応しています。1 回のキー入力のコストはファイルサイズではなく変更量に比例します。C# の機能は Roslyn により提供され、診断、補完、電球アイコンからのクイックフィックス、リファクタリング（Change Signature、Extract Interface、Move、Pull Members Up、Safe Delete など）、Go to Declaration / Implementation / Base Symbols、Find Usages、コール階層・型階層、逆コンパイルされたライブラリソースに対応し、Problems はビルドなしでソリューション全体の問題を一覧表示します。C#、XAML、CSS の色の前にあるスウォッチをクリックすると別の色を選べます。ファイルベースプログラム（`dotnet run app.cs`）は独立したプロジェクトとして開き、ソリューションフィルター（`.slnf`）は指定されたプロジェクトだけを読み込みます。Vim モードは設定ひとつで切り替えられます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/editor-light.webp">
  <img src="site/images/editor-dark.webp" alt="Passenger の C# エディター：ドットの後ろで開いた補完、インレイヒント、未コミット行の変更バー">
</picture>

Razor と Blazor ファイルでは C# と HTML の両方の支援が受けられ、`class` 属性はページが使用するすべてのスタイルシートから補完されます。プロジェクトファイルではプロパティ、項目、パッケージバージョンが各プロパティの評価済み値とともに補完され、Reformat Code が `.editorconfig` に従ってプロジェクトファイルや `NuGet.config` などの XML を整形します。JavaScript、TypeScript、HTML、CSS、JSON、Dockerfile、YAML は Node.js または Bun 上の言語サーバー経由で処理され、プロジェクトの ESLint、Prettier、Oxlint、Oxfmt、Biome による検査・修正・整形が行われます。Passenger には 13 種類の独自テーマがあり、3 種類を除いてダーク／ライト双方を備え、各ファイルのアイコンもテーマの配色に合わせられます。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/themes-light.webp">
  <img src="site/images/themes-dark.webp" alt="2 秒ごとにテーマが切り替わる Passenger のウィンドウ。タイトルバーに各テーマ名（Passenger、Cubicle、Harbour、Sorbet、Nocturne、Saffron、Bonbon、Ledger、Slate、Orbit、Nightjar、Moss、Phosphor）が表示され、ライトページはダーク専用の Nocturne、Slate、Nightjar を通過する様子">
</picture>

### 対応言語

Passenger は英語のほか、ドイツ語、フランス語、スペイン語、イタリア語、ブラジルポルトガル語、トルコ語、簡体字中国語、日本語、ヒンディー語、パンジャブ語に対応しています。システム言語または Settings | General | Language の設定に従い、再起動なしで即座に切り替わります。数値、日付、並べ替え、検索も言語に合わせられ、よくある .NET のエラーもその言語で表示されます。翻訳は機械翻訳で、その言語を話す人が確認するまでその旨が明記されます（現在ドイツ語で確認が進んでいます）。改善方法は [docs/translating](docs/translating/README.md) を参照してください。

### その他の機能

- **Git：** Commit ウィンドウ、ブランチグラフ付きログ、変更単語が強調表示される並列差分、blame、変更を元に戻せるチェンジバー、ファイル／フォルダー／選択範囲の履歴、stash、3 ウェイマージによる競合解決、SSH・GPG・X.509 署名付きコミット（ログに各署名を表示）。
- **検索：** Search Everywhere、Go to File、Go to Symbol、Find Action、Find and Replace in Files、Find Usages / Show Usages、Recent Files / Recent Locations、ブックマーク、File Structure。修飾キー付きクリックや専用マウスボタンに任意のアクションを割り当て可能。
- **ビルド・実行・公開：** MSBuild の評価どおりの Solution ビュー、Problems へのビルドエラー表示、起動プロファイルからの実行構成、スタックフレームが該当行にリンクするコンソール、フォルダー／コンテナーイメージ／Aspire AppHost 独自のパブリッシャーおよびデプロイステップへの Publish。
- **単体テスト：** VSTest または Microsoft.Testing.Platform 経由の xUnit、NUnit、MSTest、TUnit、および Godot ゲームの GdUnit4、GUT、GoDotTest をビルド前にコードから検出し（`.razor` ファイル内の bUnit も含む）、どのテストもデバッグ可能で前回結果を再起動後も保持。Run with Coverage は到達行をマークし、継続的テストは保存時に影響を受けるテストを再実行。
- **NuGet：** `nuget.config` のフィード、パッケージのインストール・更新・削除、セントラルパッケージ管理、修正可能な最小バージョン付きの脆弱性警告。
- **ローカル履歴、ターミナル、テーブル、プレビュー：** Passenger が記録したファイルの全バージョン、内蔵ターミナルエミュレーター、CSV・TSV・Excel・`.resx`・XLIFF のテーブル表示、画像・フォント・SVG・HTML のプレビュー。
- **自動アップデート：** Windows、macOS、Linux 上で自動インストールされ、その後新機能を表示。

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/git-light.webp">
  <img src="site/images/git-dark.webp" alt="ブランチグラフとコミット詳細を表示する Git ウィンドウのログ">
</picture>

## インストール

各 OS 向けのダウンロードは [passenger-ide.net](https://passenger-ide.net/#download) で提供されています。

- **macOS：** Apple Silicon Mac 用および Intel Mac 用のディスクイメージがあります。Passenger を Applications にドラッグしてください。コマンドを有効にするには Tools | Add the passenger-ide Command… を選びます。管理者権限なしで `~/.local/bin/passenger-ide` にリンクを作成し、シェルの `PATH` に `~/.local/bin` がない場合は確認前に変更対象ファイルを案内したうえでスタートアップファイル（zsh なら `~/.zshrc`）に追記します。Tools | Remove the passenger-ide Command… でリンクを削除できます。Homebrew を使う場合は `brew install passenger-ide` で `passenger-ide` コマンドも `PATH` に追加されます。
- **Windows：** x64 または Arm64 用のインストーラーは、管理者権限なしで現在のユーザー向けにインストールし、`passenger-ide` コマンドを `Path` に追加します（アンインストール時に削除）。インストール後に開いたターミナルから利用できます。既に開いているターミナルは古い `Path` を保持するため、新しく開き直してください。WinGet では `winget install PassengerIDE.Passenger` で同じインストーラーを実行できます。
- **Linux：** x64 または Arm64 用のアーカイブを展開し、個人用ならそのまま、全体向けなら `--system` を付けて `install.sh` を実行すると、`~/.local/bin`（全体向けは `/usr/local/bin`）に `passenger-ide` のリンクが作成されます。必要なライブラリは [Linux ページ](https://passenger-ide.net/linux) を参照してください。フォントが見つからない場合は `install.sh` がディストリビューションのフォントパッケージ名を案内し、必要に応じて fontconfig のキャッシュを更新します。
- **ポータブル版：** Windows（x64 / Arm64）または macOS（Apple Silicon / Intel）の zip、または Linux のアーカイブを USB メモリなど任意の場所に展開し、Passenger フォルダー内に `data` フォルダーを作成します。このコピーは設定・レイアウト・信頼済みフォルダー・履歴をユーザーフォルダーではなく `data` 内に保存し、新リリースを通知しますが自動置換は行いません。

ターミナルで `passenger-ide [folder, solution or file]` を実行すると Passenger で開き（既に起動中ならそちらに渡します）、`passenger-ide . --file Program.cs --caret 12:5` でフォルダー内のファイルを指定行で開けます。Git リポジトリ内で `passenger-ide --worktree NAME` を実行すると、Open Worktree… と同様に、そのリポジトリのウィンドウが表示中のソリューションで、ブランチ名またはフォルダー名 NAME の worktree を開きます。コマンド名はどの OS でも共通で、Phusion Passenger のものである `passenger` ではありません。

インストーラー、ディスクイメージ、`install.sh` で配置したコピーは自動更新後に新機能を表示します。Passenger の動作要件は次のとおりです。

- **任意の .NET SDK**（.NET 8 以降）：開いたプロジェクトのビルドと実行に使用します。不足している場合は Passenger が必要な SDK を案内します。なお Passenger 自身の言語サーバー、プロジェクトホスト、デバッガーは同梱の .NET 上で動作します。
- **Git**：バージョン管理用。
- **Node.js**（または該当フォルダーが使用する場合は **Bun**）：JavaScript、TypeScript、HTML、CSS、JSON、Dockerfile、YAML 用。C#、XAML、GDScript、シェーダーはこれらなしで動作します。
- Godot ゲーム向けには **Godot 4**（C# の場合は .NET 版）：`GODOT`、`PATH`、アプリケーションフォルダーから自動検出されるか、Settings | Languages and Frameworks | Godot で指定します。Passenger は Godot 4.7 および 4.8 でテストされています。
- Blazor の WebAssembly デバッグ向けには **Chrome、Edge、または他の Chromium ブラウザー**。
- コンテナー向けには **Linux コンテナーを実行するコンテナーエンジン**（Docker Desktop、Colima、OrbStack、Rancher Desktop、Podman、リモートエンジン）。


## コーディングエージェントから IDE をそのまま使う

<picture>
  <source media="(prefers-color-scheme: light)" srcset="site/images/agent-light.webp">
  <img src="site/images/agent-dark.webp" alt="Passenger のターミナル内のエージェントが MCP 経由で開発中の Avalonia アプリを操作している様子：デバッガーでアプリを起動し、Water ボタンを見つけてクリックし、植物の水分量を読み取っており、Live Visual Tree にはクリックされてフォーカスされたボタンが表示されている">
</picture>

Claude Code、Codex、GitHub Copilot、Antigravity などの AI コーディングエージェントを Passenger に接続すると、エージェントはファイルだけでなく IDE を通じて作業できます。宣言や参照箇所の検索、警告の読み取り、リネーム・修正・フォーマットを IDE と同じように行い、ビルド・実行・テスト、ブレークポイント設定、ステップ実行、変数の読み取り・変更、Hot Reload の適用、プロファイリングを実行します。Compose サービスや Aspire リソースの起動・デバッグ・停止とログ・トレース・メトリクスの取得、Web アプリのルートとライブリクエストの確認、EF Core マイグレーション実行、コミット、競合解決、パッケージ追加も行えます。対象が Avalonia アプリ、Godot ゲーム、または Windows 上の WPF アプリの場合は、ユーザーのフォーカスやポインターを奪うことなく人間のテスターと同じように画面を見て操作でき、Passenger アドオン経由で Godot エディター上のシーンを変更することもできます（各変更は Godot の Undo 1 ステップとして記録されます）。接続時に Passenger がどのツールが何をするかを伝えるため、説明する必要はありません。

接続方法は 2 通りあり、どちらも Passenger の実行ファイルに対するフラグで指定します。

- **`--mcp-attach`** は、エージェントが作業中のフォルダー、またはその中のフォルダーを開いているウィンドウに接続します（`--mcp-attach PID` で特定ウィンドウを選択）。ブレークポイントや停止位置はエディターに、実行結果は Run ウィンドウに表示されます。ウィンドウを前面に出すことはありません。初回呼び出しで対象フォルダーを Passenger で開き（必要なら起動）、無関係なフォルダーのウィンドウには接続しません。

  Settings | Agents | Enable MCP Server を有効にしていない限り、エージェント接続前に許可を確認します（Allow、Don't allow、Always for this folder）。変更を伴うツール呼び出しの前にも、ユーザーの言語で毎回確認します（その呼び出しのみの Allow Once、ウィンドウを閉じるか別フォルダーを開くまでの Allow until Close、このフォルダーでそのツールを常に許可する Allow Always。Allow Always は Settings | Agents で取り消せます）。複数の変更を行うエージェントは全ツールに対してまとめて 1 度だけ許可を求めることもでき、Allow Once なら切断まで有効になり、Deny ならツールごとに確認します。2 分以内に応答がない質問は未応答としてエージェントに返されます。
- **`--mcp FOLDER`** はウィンドウなしの専用 Passenger をフォルダーまたはソリューション上で起動し、エージェントが単独で作業するためのモードです。確認プロンプトを出さないため、離席中に自律作業を任せるエージェントに適しています。

同じ接続を共有する 1 つのエージェントのヘルパーは、それぞれ独自の Git worktree で作業できます。リポジトリの別 worktree にあるファイルやフォルダーを名指しする質問には、その worktree のコードについて答えます。応答するのは、しばらく誰も問い合わせなくなると終了するウィンドウなしの Passenger、またはそこにウィンドウを開いている場合はユーザー自身のウィンドウです。ユーザーの横で動作する場合は読み取り専用で、その worktree への変更には、確認を求めるためのユーザーのウィンドウが必要です。ビルドやテスト実行は常に開いているフォルダーに対して行われ、その旨が表示されます。

Passenger はコンピューターにインストール済みの AI エージェントを検出し、プロジェクト向けまたは全体向けにワンクリック接続を一度提案します。Settings | Agents では各エージェントの Connect / Disconnect と変更内容を事前に確認できます。手動設定する場合は、同じページで実行パス入力済みの設定と Copy ボタンを確認でき、ウェブサイトの [エージェントページ](https://passenger-ide.net/agents#setup) でも Claude Code、Claude Desktop、Codex、GitHub Copilot、Antigravity、Grok Build、OpenCode、Pi、T3 Code 向けの設定を掲載しています。Passenger のパスは Mac では `/Applications/Passenger.app/Contents/MacOS/Passenger`、Windows では `%LOCALAPPDATA%\PassengerIDE\current\Passenger.exe`、Linux では `~/.local/bin/passenger-ide`（システム全体インストール時は `/usr/local/bin/passenger-ide`）です。リポジトリの `.mcp.json` に次のように記述すれば、Claude Code や GitHub Copilot を使う全員に共有できます。

```json
{
  "mcpServers": {
    "passenger": {
      "command": "/Applications/Passenger.app/Contents/MacOS/Passenger",
      "args": ["--mcp-attach"]
    }
  }
}
```

個人向けに追加する場合は次のコマンドを使います。

```sh
# Claude Code
claude mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
# Codex CLI
codex mcp add passenger -- /Applications/Passenger.app/Contents/MacOS/Passenger --mcp-attach
```

時間のかかる呼び出し（ビルド、テスト実行、停止待ちのデバッグセッション）では、エージェントが進捗を要求した場合に 10 秒ごとに状況を通知します。Settings | General | Diagnostics | Trace protocol messages を有効にすると、ログフォルダー内の `mcp.log` に各呼び出し内容と待機対象・時間が記録されます。

本リポジトリ自身の [`.mcp.json`](.mcp.json) は、`just mcp` と同じく [`tools/mcp.sh`](tools/mcp.sh) を実行します。最新の Debug ビルドを `--mcp` 付きでこのフォルダーに対して実行する際、ビルドのクローンから起動するため、Passenger を再ビルドしてもエージェント側 IDE のファイルが上書きされることはありません。

## ビルド

ビルドには .NET 11 SDK（[`global.json`](global.json) で指定されている 11.0.101 以降の 11.0 SDK）とコマンドランナー `just` が必要です。テスト実行にはさらに以下が必要です。

- **`.NET 10 SDK`**：デバッガーテストがデバッグするプログラム（[`tests/Debuggees`](tests/Debuggees)）やテストが生成するほとんどのプロジェクトが .NET 10 で動作するため。
- **Git**：IDE の Git 機能とテストで使用します。
- Linux では **X11 および fontconfig ライブラリ**（[Passenger の Linux ページ](https://passenger-ide.net/linux) 参照）。ヘッドレステストでのテキスト描画にも使用します。
- **Node.js**：Web 言語のテスト用（未インストールの場合は理由を表示してスキップします）。
- **Linux コンテナーを実行するコンテナーエンジン**（Docker Desktop、Docker Engine、Colima、OrbStack）：コンテナーテスト用（未インストールの場合は理由を表示してスキップします）。

**Python 3** は `just test` や生成ファイルの書き出し・検証レシピ（`just icons`、`just file-icons`、`just themes`、`just unicode-widths`、`just notices`、`just test-times`）、および一部の macOS 用レシピ（`just app-icon`、`just package-mac`、`just site-shots`）で使用します。ビルドしたバイナリを使う際の要件はリリース版と同じです（[インストール](#installing)）。

```sh
just build                 # Debug build; warnings are errors
just run [PATH]            # run it on a folder or solution (--theme dark|light, --look passenger, cubicle, harbour… or SOURCE::NAME)
just test [FILTER]         # every test, the IDE driven whole on Avalonia's headless platform, or those matching;
                           # the results in artifacts/test-results
just screenshot shell.png  # draw the main window to a PNG off-screen (--size 1600x1000 --scale 2)
just mcp [FOLDER]          # Passenger as an MCP server over a folder, from a clone of the last build
just publish osx-arm64     # a self-contained Release build (osx-x64, win-x64, win-arm64, linux-x64, linux-arm64 too)
just package-mac           # the macOS disk image, Apple Silicon (or osx-x64, Intel); signed with
                           # PASSENGER_SIGN_IDENTITY, else ad hoc
just package-win win-x64   # the Windows installer (or win-arm64), unsigned unless tools/package-win.sh's variables sign it
just package-linux         # the Linux archive with its install.sh (linux-x64, or linux-arm64), as site/linux.html uses it
just container-tools       # the tools Passenger debugs and profiles with inside a Linux container, where a build finds them
just notices               # fail naming any package THIRD_PARTY_NOTICES.md does not name
```

すべてのレシピで `AVALONIA_TELEMETRY_OPTOUT=1` が設定されます。これを設定しない場合、Avalonia のビルドタスク（すべての Avalonia パッケージに含まれる Avalonia.BuildServices）がビルドごとにマシン ID、マシン名・ユーザー名・プロジェクト名のハッシュ、OS、IDE、CI 環境を AvaloniaUI へ送信します。このオプトアウトは環境変数からのみ読み取られるため、`just` 以外（`dotnet build` や IDE など）でビルドする場合はご自身で設定してください。

パッケージは nuget.org（`nuget.config`）のみから、各プロジェクトの `packages.lock.json` に固定されたバージョンと内容で取得し、Windows と Linux では nuget.org により署名されたものだけを使用します（macOS では NuGet は署名検証を行いません）。パッケージを追加・変更してローカルでリストアするとロックファイルが更新されるため、CI がロックファイルの内容のみをリストアできるよう変更と一緒にコミットしてください。

ウェブサイトは [`site/`](site) にあり、`just site` が [`site-src/`](site-src)（Svelte コンポーネントとして 1 度だけ記述された Astro ページと `tools/site-words` の各言語テキスト）から生成するシンプルな HTML/CSS です。Site ワークフローを手動実行すると [passenger-ide.net](https://passenger-ide.net) にデプロイされます。

## コントリビュート

問題の報告が最も役に立ちます。報告方法、プルリクエストを歓迎している Issue（`help wanted`）、および Passenger の開発に必要な環境については [`CONTRIBUTING.md`](CONTRIBUTING.md) を参照してください。

## ライセンス

MIT（`LICENSE`）。サードパーティのコードおよびアセットには `THIRD_PARTY_NOTICES.md` に記載されたそれぞれのライセンスが適用されます。
