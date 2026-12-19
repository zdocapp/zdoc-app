# Agent Memory

Agent Memory はコーディングエージェント向けのローカルファーストなメモリシステムです。メモリデータベースをホスト型サービスへ送信することなく、コンテキストのリセットや新しいセッション、別日の作業をまたいで持続するプロジェクトメモリをエージェントに提供します。

プロジェクトの規約、意思決定、既知の失敗、ユーザー設定、環境上の事実、調査結論をエージェントに記憶させ、将来の作業前にそのコンテキストを取得したい場合に利用します。

## 主な機能

- コンテンツ、要約、キー、タグ、ソース、信頼度、信頼性メタデータ、埋め込み状態を備えた構造化レコードとして永続メモリを保存します。
- 完全一致とベクトル検索の組み合わせでメモリを検索し、エージェントが現在のリポジトリの真実と照合すべき参考結果を返します。
- プロジェクトルートごとに 1 つの常駐サービスを実行し、埋め込み処理、Qdrant、IPC ステータス、ローカルプロセス検出を監視します。
- デフォルトでローカルの Qdrant ストレージを使用します。Docker は不要です。
- 安定した `bin/agent-memory` エントリポイントを持つ Codex スキルとしてインストールできます。
- 管理対象の `AGENTS.md` ブロックを挿入し、将来のエージェントが現在のリポジトリでメモリを検出・検索・記録する方法を把握できるようにします。
- 視覚的に確認するためのローカルゲートウェイと Qdrant ダッシュボードプロキシを提供します。
- GitHub Releases からのバイナリインストール、または Cargo によるローカルソースビルドをサポートします。

メモリはあくまで参考情報です。現在のユーザー指示、最新のリポジトリ内容、公式ドキュメント、直近のツール出力が常に保存済みメモリに優先します。

## インストール

このリポジトリをスキルディレクトリとしてクローンします：

```bash
git clone https://github.com/imoyakin/agent_memory ~/.codex/skills/agent-memory
~/.codex/skills/agent-memory/scripts/install-agent-memory.sh
```

インストーラーは 2 つのモードを提供します：

- バイナリインストールは GitHub Releases から `agent-memory-<platform>` を `bin/` にダウンロードします。
- ソースインストールはこのチェックアウトを Cargo でローカルビルドします。

どちらのモードも次のパスに集約されます：

```bash
~/.codex/skills/agent-memory/bin/agent-memory
```

選択したモード、リリースタグ、プラットフォーム、週次の更新確認時刻は `bin/install-state.json` に保存されます。このファイルはローカルの実行時メタデータであり、コミットされません。

スキルのインストールまたは更新後、更新された `SKILL.md` を読み込むために Codex を再起動してください。

## プロジェクトの初期化

メモリを導入したいリポジトリからセットアップを実行します：

```bash
agent-memory setup
```

生成された `memory.yaml` を編集し、使用する埋め込みプロバイダー、モデル、次元数、エンドポイントを設定します。その後、ランタイム状態を初期化して監視対象サービスを起動します：

```bash
agent-memory init --start-service
```

デフォルトでは、セットアップは `.agents/agent_memory/memory.yaml` を作成し、そのパスを管理対象の `AGENTS.md` ブロックに記録します。検出は以下の順序で確認されます：

1. `AGENTS.md` のメモリ設定ポインタ
2. `memory.yaml`
3. `.memory/memory.yaml`
4. `.agents/agent_memory/memory.yaml`

別のサポート対象パスに設定を置きたい場合は `--config` を使用してください。共有サンプルとして `assets/memory.example.yaml` をコミットし、プロジェクトが意図的に共有しない限り実際の `memory.yaml` ファイルはローカルに保持してください。

## エージェントの日常ワークフロー

有効な設定を検出する：

```bash
agent-memory --agent memory discover
```

履歴に依存する作業の前に検索する：

```bash
agent-memory --agent memory search "release packaging qdrant ownership"
```

根拠のある発見の後に永続メモリを追加する：

```bash
agent-memory --agent memory add \
  --content "Prefer repo truth over stale memory when answering code questions." \
  --type preference \
  --source-kind user \
  --source-ref "user instruction" \
  --keys "repo truth,stale memory,user preference" \
  --confidence 0.95
```

保留中のレコードを埋め込む：

```bash
agent-memory --agent service worker --once
```

デフォルトは人間向けの読みやすい出力です。エージェント、スクリプト、テスト、各種連携では端末テーブルをスクレイピングせず、`--agent` を渡して JSON をパースしてください。

## ランタイムモデル

`--root` または `memory_root` で別パスを指定しない限り、ランタイム状態はプロジェクトルート配下にローカル保存されます：

- `.memory/config.json` は正規化されたランタイム設定を保存します。
- `.memory/service.json`、`.memory/service.lock`、`.memory/service.log` は常駐サービスを追跡します。
- `.memory/qdrant/<project>-<storage.instance_uuid>/` はローカルの Qdrant データを保存します。
- `.memory/qdrant-server.json` と `.memory/qdrant-server.log` はサービス管理下の Qdrant プロセスを追跡します。

レコードは設定済みのベクトルデータベース内にのみ存在します。ライブの JSONL、SQLite、またはアドホックなファイルデータベースはありません。新規レコードは `embedding_status: pending` で挿入され、ワーカーが同じポイントを `embedding`、`embedded`、または `failed` に更新します。

Qdrant は常駐の `agent-memory` サービスによってのみ起動されます。設定済みのエンドポイントが、このルート用サービスの子プロセスではない Qdrant プロセスによってすでに占有されている場合、誤ったデータベースを暗黙的に再利用せず起動に失敗します。

## サービスと UI

常駐サービスを起動または再利用する：

```bash
agent-memory service start
agent-memory service status
```

ローカルの Agent Memory プロセスを一覧表示する：

```bash
agent-memory ps
```

Agent Memory ゲートウェイ経由でローカルの Qdrant ダッシュボードを開く：

```bash
agent-memory service ui start
```

返される URL は次の形式です：

```text
http://127.0.0.1:19531/view/<root_hash>/dashboard
```

ゲートウェイは、SSH で明示的にフォワードされたリモートゲートウェイをアタッチすることもできます：

```bash
ssh -L 19532:127.0.0.1:19531 user@host
agent-memory gateway attach --name workbox --url http://127.0.0.1:19532 --token <token>
agent-memory gateway remotes
```

Agent Memory は SSH トンネルを作成せず、リモートホストからのコールバックも開始しません。

## 更新

スキルルートから週次のリリースチェックを実行します：

```bash
scripts/install-agent-memory.sh --check-updates
```

バイナリインストールは `bin/agent-memory` を置き換え、リリースに含まれるスキルファイルを更新することでサイレントにアップデートします。ソースインストールはサイレントに再ビルドしません。Cargo の再ビルドには時間がかかる場合があるため、スクリプトはエージェントに対してユーザーへ更新可否を確認するよう指示します。

更新チェックやリリースパッケージの再取得によって、対象リポジトリの `memory.yaml`、`.memory/`、`.agents/agent_memory/` 設定が上書きされることはありません。

## リリース

GitHub Releases はバージョンタグから CI によって生成されます：

```bash
git tag v0.1.0
git push origin v0.1.0
```

リリースワークフローは以下をビルドしてアップロードします：

- `agent-memory-darwin-arm64`
- `agent-memory-darwin-x64`
- `agent-memory-linux-x64`
- `agent-memory-windows-x64.exe`
- 対応する `.sha256` ファイル
- `agent-memory-skill.tar.gz`
- `agent-memory-skill.tar.gz.sha256`

リリース用スキルパッケージには、スキル本文、インストールスクリプト、Rust ソースコード、アセット、リファレンス、設計ドキュメントが含まれます。ローカルの `memory.yaml`、`.memory/`、`.agents/`、`bin/` ランタイム状態は含まれません。

リリースバイナリはこのリポジトリの Cargo リリースプロファイルを使用しており、`opt-level = "z"`、LTO、単一コード生成ユニット、シンボル削除、`panic = "abort"` によって小さなパッケージサイズを優先しています。

## 設定

デフォルトのローカル Ollama 埋め込み設定：

```yaml
embedding:
  provider: ollama
  model: qwen3-embedding:8b
  dim: 4096
  endpoint: http://localhost:11434
```

OpenAI 互換の埋め込み設定：

```yaml
embedding:
  provider: openai
  model: text-embedding-3-small
  dim: 1536
  endpoint: https://api.openai.com/v1/embeddings
```

OpenAI 互換プロバイダーでは、`OPENAI_API_KEY` などの環境変数を通じて認証情報を渡してください。`memory.yaml` に API キーを保存しないでください。

設定仕様の詳細は `references/configuration.md` を参照してください。

## アンインストール

プロジェクト連携を削除する：

```bash
~/.codex/skills/agent-memory/scripts/uninstall-agent-memory.sh --project-root <repo>
```

アンインストールスクリプトは、Agent Memory が生成した完全一致の管理対象 AGENTS ブロックのみを削除します。ユーザーがそのマーカーブロックを編集している場合、アンインストール時は変更せずに残します。

## 多言語 README

zdoc は現在、GitHub README を複数言語に翻訳して最新状態に保つ無料ツールとして提供されています：

```text
https://www.zdoc.app/en/imoyakin/agent_memory
```

このリポジトリに対して zdoc が無料で利用可能な間は、公開用の多言語 README エントリポイントとして使用してください。有料化されるかこのリポジトリの提供が停止された場合は、英語の README を唯一の真実（source of truth）として維持し、リポジトリ管理下の Markdown ファイルから翻訳を公開してください。
