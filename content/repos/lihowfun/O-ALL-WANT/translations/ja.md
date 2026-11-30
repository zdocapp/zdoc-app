# 🍲 O-ALL-WANT (OAW) フレームワーク

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![GitHub stars](https://img.shields.io/github/stars/lihowfun/O-ALL-WANT?style=social)](https://github.com/lihowfun/O-ALL-WANT/stargazers)
[![Last commit](https://img.shields.io/github/last-commit/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/commits/main)
[![Issues](https://img.shields.io/github/issues/lihowfun/O-ALL-WANT)](https://github.com/lihowfun/O-ALL-WANT/issues)
[![test](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml/badge.svg)](https://github.com/lihowfun/O-ALL-WANT/actions/workflows/test.yml)

</div>

<div align="center">
  <a href="README.md">English</a> |
  <a href="README.zh.md">中文</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ja">日本語</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=ko">한국어</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=de">Deutsch</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=fr">Français</a> |
  <a href="https://www.readme-i18n.com/lihowfun/O-ALL-WANT?lang=es">Español</a>
</div>

> すべて手に入るのに、なぜ選ぶ必要があるのでしょう？
> 子どもは選びます。ビルダーはスタック全体を望みます。

<p align="center">
  <img src="docs/assets/oboi_meme.png" width="400" alt="ハーネス工学：全部欲しい">
</p>

> **v2.0.1 は V2 ラインの最初のリリースです。2.0.0 はリリースされていません。** [アップグレードガイド](docs/UPGRADING.md) · [CLI リファレンス](docs/CLI_Reference.md) · [実行計画](docs/plans/v2.0.1-release-path.md)

**OAW v2 には EGM**、プロジェクト証拠、任意の wiki、改善ゲートが含まれます。
デフォルトのレシピでは、ピン留めされた 7 つの EGM スキルに加えて `oaw-add`、`oaw-codemap`、`oaw-evidence`、`oaw-review` が公開されます。
ユーザーは独自のレシピを選択できます。EGM は上流の仕様どおり明示的に呼び出されます。ワークフローを同梱しても、品質やトークン優位性が証明されるわけではありません。
[Codex の結果と制約](docs/validation/egm-oaw-codex-2026-10-30.md) ·
[Codex/Claude 共通受け入れプロトコル](docs/SHARED_ACCEPTANCE_PROTOCOL.md)。

M1（セッション終了時の保存）、M2（空リコール時のホストガイダンス）、R2（1 回の深いコードレビューラウンド）は実装されましたが、唯一の FIXCHECK チェックで事前登録された回帰しきい値を満たさず、差し戻されました。M3（権限のみの保留メモリ）、R1（明示的なクロスファミリーコマンドを伴うネイティブな同ファミリー Codex レビュー）、#18 リテラルパス監査修正が出荷されます。

FIXCHECK は凍結された H1 診断タスク、O アーム、タスクごとに 1 つのカウント対象回答を使用します。24 行すべてがカウントされ、凍結された計算機は `fail` を報告します。2 つの小変更トークン上限（`codex/t01`、`claude/t12`）と、両セルのメモリしきい値です。タスクごとに 1 回答では、これらの失敗も逆方向で測定された差も、実行ごとのばらつきから分離できません。これは有効性の判定ではなく、回帰ゲートです。
[結果記録](https://github.com/lihowfun/O-ALL-WANT/blob/e05c4d5a9238fe3ef4529552a27ce9095ead6a3b/records/v2.0.1-experiments/FIXCHECK/RESULT.md) ·
[処置と検証](docs/validation/v2.0.1-final.md)。

## 20 秒ピッチ

OAW は、コーディングエージェントがコードだけから再構築できないものを追加し、それ以外はすべてエージェントに任せます。

- **プロジェクト証拠**：決定、外部制約、実験を、タスクで必要なときに出典とともにリコールします。
- **ネイティブスキル**：Claude Code と Codex 向けの標準 `SKILL.md` パッケージを、単一ソースからインストールします。
- **任意の wiki**：生のメモを検索可能な知識ページにレンダリングします。
- **証拠ゲート付き改善**：ルールやスキルの変更には、具体的な diff と一致した A/B 証拠が必要で、その後にあなたが受け入れます。

Claude Code または Codex が、エージェントループ、セッション、コンパクション、個人メモリ、権限、スキル発見を引き続き担います。

```bash
git clone https://github.com/lihowfun/O-ALL-WANT.git OAW
python3 OAW/scripts/oaw.py init --target /path/to/project --host both
python3 OAW/scripts/oaw.py doctor --target /path/to/project
```

## なぜここにいるのですか？

これは、遠慮なく貪欲なエージェントコーダーのためのハーネスです。

AI コーディングプラットフォームを行き来し、トークン効率を競技のように扱うなら、その心の痛みをご存じでしょう。チャットは長くなり、エージェントは愚かになり、セッションはリセットされ、本格的な作業が始まる前にリポジトリを再説明するためだけにプレミアムトークンを支払うことになります。難しい部分に到達する前に `You have hit your limit` が表示されることすらあります。

OAW は、その無駄に対する私の答えです。

Claude Code と Codex を、まともな同僚なら耐えられないほど夜遅くまで追い込み、他者の公開成果から最も鋭い部分——Context Hub、MemPalace、Karpathy 流 LLM Wiki パターン、Garry Tan の thin-harness / fat-skills フレーミング——を取り出し、それらを遠慮なく過負荷な鍋に煮込んだことから生まれました。

**v2 は、徹底的な清掃後の同じ鍋です。** Claude Code と Codex が基本のだしを自分で煮ます。セッション、コンパクション、メモリ、スキル発見はネイティブです。そのため OAW はそれらを再調理するのをやめ、ホストが知り得ないこと——プロジェクトがなぜ現在の形なのか、そして「改善」が定着する前の証拠——だけを追加します。

目標はシンプルです。**高価なトークンを本物の推論と本物の出力に使う**ことです。完了した作業の再生や、セッションが死ぬたびにプロジェクトを教え直すことではありません。

> **一部だけ欲しいですか？** その唯一のことを最もよく行う元のプロジェクトをフォークしてください（下の「出典系譜」を参照）。このリポジトリは鍋全体を望む人向けです。簡単な位置づけマップは [OAW の違い](docs/COMPARISON.md) をご覧ください。

---

## 🍲 鍋の中身は？（v2.0.1）

| | 材料 | v2 での役割 | 入手方法 |
|---|---|---|---|
| 🧭 | **ネイティブファーストのコア** | 自明でない制約と実際の検証コマンドを記した短い `AGENTS.md`。`CLAUDE.md` はそれをインポートするだけです。ルーターや必須の起動時読み込みはありません | デフォルト |
| 🧾 | **証拠リコール（Context Hub）** | `context_hub.py memory recall` は、ソース位置、切り詰め、継続カーソルを伴う有限の JSON またはテキストを返します。メモは現在のコードと照合するための証拠であり、あなたを上書きする指示ではありません | デフォルト |
| 🧩 | **ネイティブスキル** | 7 つの EGM と 7 つの OAW `SKILL.md` パッケージ、明示的に選択可能なアクティブレシピ付き。`--host codex\|claude\|both` は単一の執筆ソースから `.agents/skills` および/または `.claude/skills` をインストールします | デフォルトは 7 EGM + 4 OAW エントリポイント；bugbash/wiki/improve は任意 |
| 📚 | **LLM Wiki** | `wiki_sync.py` は `docs/raw/` を決定論的に `docs/knowledge/` へレンダリングし、リンク、メタデータ、鮮度を lint します。LLM 要約器ではなくレンダラーです | `--profile knowledge` |
| 🔬 | **証拠駆動の自己改善** | 仮説 + 具体的な diff → 一致したベースライン/候補実行上の固定ケース → あなたの明示的な承認または拒否。回帰、欠落、変更された証拠は承認をブロックし、何も自動適用されません | `--with-improve` |
| 🛟 | **安全なライフサイクル** | `init` は既存コンテンツを保護；`migrate` はデフォルトでプレビューのみ、`--apply` はバックアップ、受領書、ロールバック、競合提案を保持；`doctor` は健全性を報告 | 常時 |
| 🔒 | **安全な書き込み** | ロック付き読み取り-変更-書き込み、アトミック置換、シンボリックリンク/ジャンクションやパス脱出の拒否 | 常時 |
| 📉 | **コンパクトな出力** | `search --compact` と `--max-chars` 予算がツール出力を短く保ちます | デフォルト |
| ✅ | **証拠ゲート** | `harness_check.py`：9 つのチェックグループ、必要な各テストモジュール、最小テスト数、[予期しないスキップなし](docs/CLI_Reference.md#repository-validation)；Python 3.10 と 3.13 で Ubuntu、macOS、Windows 上の CI | このリポジトリ |

### 🥄 v2 で鍋からすくい出されたもの

| 削除されたもの | 理由 |
|---|---|
| `CLAUDE.md` マスタールーターとそのチャネル | ホストが何を読むかを自ら決め、ネイティブスキルを自ら発見します |
| プレースホルダーの `AI_CONTEXT.md`、`ROADMAP.md`、ルート `VERSION.json` | 状態ミラーが陳腐化しました。作成されなくなり、既存ファイルは保持されます |
| `do_not_rerun` 状態機械 | 歴史的メモは歴史であり、永続的な実行時制限ではありません |
| フラットなトリガースキャンスキルとキーワード "Skills-First" ディスパッチ | ネイティブ `SKILL.md` 発見に置き換えられました |
| 必須メモリ書き込み、まとめレポート、スキルレビューリマインダー | 個人メモリはネイティブになりました。再利用可能なプロジェクト証拠だけを記録します |
| Copilot / Cursor / Windsurf / Gemini ポインタファイル | v2 は Claude Code と Codex を対象とし、変更されていない古いアダプタは migrate 時にバックアップへ退役します |
| 「起動コンテキスト 86–87% 削減」の見出し | 選択した Markdown と全読み込みを比較した v1 の結果であり、v2 ベンチマークではなく歴史として保持します |

---

## 🏗️ アーキテクチャ

**稼働時**：ホストがエージェントを実行します。OAW は短いポリシー、ピン留めされた EGM ランタイム、選択可能なネイティブスキル、プロジェクトファイルを読み書きする小さな標準ライブラリツールを提供します。

```mermaid
flowchart TB
    subgraph HOST["Claude Code / Codex — agent loop, sessions, compaction, personal memory, permissions"]
        CL["CLAUDE.md<br/>@AGENTS.md"] --> AG["AGENTS.md<br/>short project policy"]
        SK["Native skill discovery<br/>.agents/skills · .claude/skills"]
    end
    SK --> E["oaw-evidence<br/>default"]
    SK --> W["oaw-wiki<br/>--profile knowledge"]
    SK --> I["oaw-improve<br/>--with-improve"]
    E --> CH["context_hub.py<br/>memory recall · add · get · search"]
    CH --> MEM[".agents/memory.md"]
    CH --> KN["docs/knowledge/"]
    W --> WS["wiki_sync.py<br/>build · refresh · lint"]
    RAW["docs/raw/<br/>source notes"] --> WS --> KN
    I --> IM["improvement.py<br/>propose · compare · decide"]
    IM --> IR[".oaw/improvements/<br/>hypothesis · diff · A/B evidence"]
    CH & WS & IM -.-> COM["oaw_common.py<br/>locks · atomic writes · path boundaries"]
```

**インストールとアップグレード時**：すべての書き込みはプレビュー、バックアップ、または拒否されます。

```mermaid
flowchart LR
    NEW["New project"] --> INIT["oaw.py init<br/>--profile · --host · --with-improve"]
    OLD["v1 or older v2 project"] --> MIG["oaw.py migrate<br/>preview only"]
    MIG -->|"--apply"| APPLY["backups · receipts · rollback<br/>conflict proposals"]
    INIT --> MAN[".oaw/install.json<br/>managed file hashes"]
    APPLY --> MAN
    MAN --> DOC["oaw.py doctor<br/>healthy · unhealthy"]
```

### 🛡️ 3 つの支えとなる原則（v2）

| 原則 | 実装 | 解決する問題 |
|---|---|---|
| **ネイティブファースト** | 短い `AGENTS.md`；スキルはオンデマンド読み込み；2 つ目のエージェントランタイムなし | セッション、メモリ、起動コンテキストをめぐる 2 システムの争い |
| **指示ではなく証拠** | リコールは出典とリビジョンを返す；メモは現在のコードと照合；取得テキストがユーザーを上書きしない | 陳腐化または注入されたメモがエージェントを誘導すること |
| **昇格前の証拠** | 改善には diff と一致した A/B 証拠が必要；インストーラ変更はゲートを通過；何も自動適用されない | ルールを積み上げるだけの「自己改善」 |

---

## 🔁 OAW がネイティブホストの上に追加するもの

v1 は、コーディングエージェントがセッション間ですべてを忘れていた時代に構築されました。今日では Claude Code と Codex はプロジェクト指示ファイルを読み、独自のメモリを保持し、ネイティブにスキルを発見します。したがって正直な比較は「OAW あり/なし」ではなく、「ネイティブホストのみ」対「ネイティブホスト + OAW」です。

| エージェントが必要とするとき… | ネイティブホストのみ | ネイティブホスト + OAW v2 |
|---|---|---|
| プロジェクトルールと実際の検証コマンド | 独自の指示ファイルを読む（Codex は `AGENTS.md`、Claude Code は `CLAUDE.md`） | 両ホスト共有の短い `AGENTS.md` 1 つ；`CLAUDE.md` はそれをインポートするだけ |
| セッションをまたぐ個人設定 | ホスト自身のメモリ（有効な場所） | ホストに委ねる；OAW は意図的にここへ何も追加しない |
| プロジェクトがその決定をした理由 | 個人メモリまたはチャット履歴：リポジトリになく、チームや他ホストと共有されない | 出典、リビジョン、範囲を伴うリポジトリ内のプロジェクト証拠；`memory recall` は有限の抜粋を返す |
| 古いメモを信頼すること | エージェントの判断次第 | 証拠スキルが現在のコードと照合し、置き換えられた結論をマークするよう指示 |
| 両ホストで同じスキル | ホストごとに別フォルダとコピー | 単一の執筆ソースが `.agents/skills` と `.claude/skills` をインストール；`doctor` が検査 |
| 新しいルールやスキル | 誰かが書いたときに追加 | 任意の `oaw-improve`：diff、一致した A/B 証拠、あなたの明示的な承認 |

> OAW の凍結 H1 比較は、1 つの Python リポジトリで 12 タスクを使用し、Claude Code + Opus 5.5 と Codex CLI + gpt-6.1-sol を組み合わせました。総合判定は結論不明でした。Codex 条件は H1 の利益基準を満たし、Claude 条件は利益を確立しませんでした。キャッシュ読み取りとサブエージェントを含む総論理トークンは、Claude でネイティブ平均の 2.58 倍、Codex で 1.92 倍で、主に大きな変更によるものです。これらは H1 測定であり、一般的なトークン節約主張ではありません。[H1 結果](https://github.com/lihowfun/O-ALL-WANT/blob/268429d/records/v2.0.1-experiments/H1/RESULT.md)。
>
> D45 は製品決定としてデフォルトを保持します。上記の FIXCHECK 処置は M3/R1 を保持し、M1/M2/R2 を差し戻します。FIXCHECK は診断タスクで修復を 1 回検査するだけで、独立した有効性判定を確立できません。ネイティブ発見と権限はホスト/バージョン依存のままです。[修復計画](docs/plans/v2.0.1-release-path.md)。

---

## ⚡ クイックスタート

Python 3.10+ が必要です。ランタイムは標準ライブラリのみを使用します。OAW チェックアウトから：

```bash
python3 scripts/oaw.py init --target /path/to/project            # Codex skills (default)
python3 scripts/oaw.py init --target /path/to/project --host both
python3 scripts/oaw.py doctor --target /path/to/project
```

デフォルトインストールでは、短い `AGENTS.md`、Claude 互換インポート、7 つのネイティブエントリポイントを伴う完全なピン留め EGM ランタイム、上記 4 つの OAW エントリポイント、共有ヘルパー付き Context Hub を配置します。メモリログ、プレースホルダーアーキテクチャ、必須セッションワークフローは作成しません。既存の異なるコンテンツは保護されます。

プロジェクト外の任意のチェックアウトロケータは `--remember-checkout` でのみ書き込まれます。その宛先と同意は [CLI リファレンス](docs/CLI_Reference.md#optional-checkout-locator) に記載されています。デフォルトインストールでは変更しません。

任意の機能は既存インストールへ追加的に適用されます：

```bash
python3 scripts/oaw.py init --target /path/to/project --profile knowledge   # wiki renderer + wiki skill
python3 scripts/oaw.py init --target /path/to/project --with-improve        # proof-gated improvements
```

ターゲットプロジェクトから実行する Bash ショートカットは `bash /path/to/O-ALL-WANT/install.sh` です。例：[最小](example/minimal-project/) · [知識と改善](example/public-hybrid-demo/)

### 📂 既存の OAW プロジェクトをアップグレード

```bash
python3 scripts/oaw.py migrate --target /path/to/project           # preview only
python3 scripts/oaw.py migrate --target /path/to/project --apply   # backups + proposals
```

変更されていない既知のフレームワークファイルは更新されます。カスタムポリシーとスキルは提案になり、決して上書きされません。メモリ、知識、生メモ、`AI_CONTEXT.md`、`ROADMAP.md`、ルート `VERSION.json` はあなたのもののままです。移行完了とみなす前に未解決の提案を確認してください。[UPGRADING](docs/UPGRADING.md) を参照。

### ➕ 独自のスキルを追加

```bash
python3 scripts/oaw.py add <GitHub URL | folder | name> ... --target /path/to/project   # one question, then installs
python3 scripts/oaw.py list --target /path/to/project                                   # what is installed, tested or not, how to remove
python3 scripts/oaw.py remove <name> --target /path/to/project                          # back to how it was before
```

ターミナルがない場合、`add` はその 1 つの質問と回答コマンドを印刷します。フック、MCP サーバー、同梱スクリプトはあなたの同意なしにはインストールされず、取得されたものは実行されません。[CLI リファレンス](docs/CLI_Reference.md#your-own-skills-add-list-remove) を参照。

### 🔌 ホスト

| ホスト | ポリシーファイル | スキルフォルダ |
|---|---|---|
| **OpenAI Codex** | `AGENTS.md` | `.agents/skills/`（`--host codex`、デフォルト） |
| **Claude Code** | `CLAUDE.md` → `@AGENTS.md` | `.claude/skills/`（`--host claude`） |
| 両方 | 同じ共有ポリシー | 単一ソースから両フォルダ（`--host both`） |

OAW はホスト設定を静かに編集しません。`doctor` はサポート対象と有効化済みを別々に報告します。ローカルスキーマテストは、どちらのホストでもライブのスキル発見を証明しません。[スキルガイド](docs/Skill_Guide.md) を参照。

---

## 🔧 直接 CLI

インストール済みプロジェクトから次を実行します：

| コマンド | 目的 |
|---|---|
| `python3 scripts/context_hub.py memory recall "cache decision" --json --max-chars 12000` | 出典と継続を伴う有限リコール |
| `python3 scripts/context_hub.py memory add "[DECISION] Keep the cache local — evidence: docs/experiment.md"` | 永続的な証拠を記録 |
| `python3 scripts/context_hub.py get Cache_Decision` | 知識ページを 1 つ読む |
| `python3 scripts/context_hub.py search "keyword" --compact` | 1 行のトピック検索 |
| `python3 scripts/oaw_mode.py suggest` · `show deep` | diff から light、standard、deep を選択（デフォルト light；EGM は deep のみ） |
| `python3 scripts/wiki_sync.py refresh Topic` · `lint` | wiki をレンダリングして検査（knowledge プロファイル） |
| `python3 scripts/improvement.py --help` | 改善を提案、比較、決定（`--with-improve`） |

完全リスト：[CLI リファレンス](docs/CLI_Reference.md) · [自己改善ガイド](docs/SELF_IMPROVEMENT.md)

---

## 🧪 intake パイプライン経由でスキルを追加（プロトタイプ v0）

OAW が今後受け入れるすべてのスキルは、公式プロセスに従います。毎週のスカウトまたはあなたが指名したリポジトリ、プロジェクト外の実行されない封印スナップショット、無料の静的チェック、テスト計画、コンポーネントごとの判定（吸収、排出、保留）、あなたの承認、1 ステップで復元できる名前付きビルドです。ローカルページがそのパイプラインをアニメーション表示し、各段階のアクションをその上に配置します。

```bash
python3 scripts/catalog.py ui --target /path/to/project     # the animated pipeline on 127.0.0.1
python3 scripts/catalog.py menu --target /path/to/project   # the same stages and actions in a terminal
```

v0 は有料テストとゼロコンテキスト Goldfish レビューを計画しますが実行せず、そのためこれらの段階は planned とマークされ、品質は常に「未測定」と表示されます。モデル向けスキルテキストは吸収前に行動 A/B が必要なため、v0 はすべてのフードスキルを判定段階で保持します。プロセス、現在自動化されている内容、操作方法、安全ルール、データの場所：[SKILL_INTAKE](docs/SKILL_INTAKE.md)（繁体中国語）。

---

## 🐕 セルフホスティング：リポジトリは最初のユーザー自身

ルートの `AGENTS.md` と `CLAUDE.md` は OAW チーム自身の作業コピーであり、あなたがインストールするテンプレートではありません。インストール可能なバージョンは `templates/` にあり、生成された例はインストーラとバイト単位で照合されます。

```bash
python3 scripts/harness_check.py
python3 scripts/sync_examples.py --write
```

OAW がハーネスまたはスキルを測定する 4 つの方法と、それらが共有するルールは、
[測定ルール](docs/EVAL_PROTOCOL.md)（繁体中国語）を開きます。
ソースチェックアウトから、[評価台帳](docs/EVAL_LEDGER.md) は
計画カバレッジ、失敗試行コスト、欠落した研究オーバーヘッドを報告し、既存のペア比較器への任意のブリッジを備えます。モデルを実行せず、インストール済みの起動ルールも追加しません：

```bash
python3 scripts/eval_ledger.py report bundle.json --format markdown
```

[CONTRIBUTING](CONTRIBUTING.md) と [CHANGELOG](CHANGELOG.md) を参照。

---

## 出典系譜（巨人の肩の上に立つ）

正確なバージョンと使用状況：[v2.0.1 ソース台帳](docs/releases/2.0.1-sources.md)。
EGM **0.1.0** は [`f0ba151b252c9abf1318d9fe857a43265d06de89`](https://github.com/google/elephant-goldfish-model/tree/f0ba151b252c9abf1318d9fe857a43265d06de89) にあり、
V2 に同梱され、レシピが EGM スキルを選択したときに `.oaw/integrations/egm/` へインストールされます。上流ランタイムファイルは
正確なバイト、Apache-2.0 ライセンス、個別ハッシュを保持します。ネイティブエントリポイント
アダプタはソース台帳に別途文書化されています。
[レビューと置換の決定](docs/reviews/2026-10-29-pr4-egm.md) を参照。

ピン留めソースと同梱された EGM ガイド：[入門](vendor/egm/docs/getting_started.md)、[Codex](vendor/egm/docs/codex.md)、[Claude](vendor/egm/docs/claude.md)、[サポート環境](vendor/egm/docs/harnesses.md)。インストール済みプロジェクトはこれらを `.oaw/integrations/egm/docs/` の下に保持し、そのディレクトリから上流ガイドリンクを解決します。

**v2 で保持された歴史的概念的影響**（上流バージョンは記録されていません。これらのリンクは読書ポインタであり、ピン留めされたランタイム依存ではありません）

- 📉 **[andrewyng/context-hub](https://github.com/andrewyng/context-hub)** — `context_hub.py` のアーキテクチャ：検索可能な知識、注釈、検索
- 🧠 **[MemPalace](https://github.com/MemPalace/mempalace)** — `.agents/memory.md` のタグ付きエントリ形式
- 📚 **[Karpathy 流 LLM Wiki](https://gist.github.com/karpathy/442a6bf555914893e9891c11519de94f)** — `docs/raw/` → `docs/knowledge/` の背後にある生メモとコンパイル済み wiki の分割
- ⚡ **[thin harness / fat skills（Garry Tan）](https://x.com/garrytan/status/2042925773300908103)** — 短いポリシーとスキルへ押し出された作業、現在はネイティブ `SKILL.md` パッケージ
- 🤝 **[RTK（rtk-ai/rtk）](https://github.com/rtk-ai/rtk)** — ツール出力短縮（`--compact`）の概念参照。OAW は RTK を同梱しません
- 🧰 **[Pi](https://github.com/earendil-works/pi)**、**[Deep Agents](https://docs.langchain.com/oss/python/deepagents/overview)**、**[Hermes](https://hermes-agent.nousresearch.com/docs/)** — 有限のツール出力とライフサイクル境界。それらのランタイムは埋め込まれていません

**v2 では使用されなくなったもの**

- 🔄 **[self-improving-agent / ClawHub](https://clawhub.ai/skills/self-improver)** — v1 の `do_not_rerun`、セッション終了レポート、失敗ログはこのパターンに由来します。v2 は証拠ゲート付き改善に置き換えました
- 🧠 MemPalace のまとめ規律 — 必須セッションワークフローとともに削除。エントリ形式のみ残ります

深い読書：[アーキテクチャの起源](docs/Architecture_Origins.md) · [設計原則](docs/Design_Principles.md)

## ライセンス

MIT ライセンス。
