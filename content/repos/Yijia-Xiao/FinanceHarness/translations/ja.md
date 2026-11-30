<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness：自律型金融ディープリサーチフレームワーク

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="FinanceHarness スタック：オーケストレーション、ケイパビリティ、ツール、ランタイム、モデルサービング" width="100%">
  </a>
</p>

## 概要

**FinanceHarness は自律型の金融ディープリサーチフレームワークです。** 質問を投げかけるだけで、FinanceHarness が計画を立て、根拠を収集し、分析を実行して、引用付きのレポートを作成します。

- **調査と計算。** Web 検索と読解、企業・市場データの取得に加え、バリュエーションやリスクを推測ではなく収集データから計算します。
- **参照チェーン。** あるツールの出力を参照（`prev:<call_id>.<path>`）で次のツールへ渡すため、価格系列を再入力なしで相関係数へ変換できます。
- **段階的開示（Progressive disclosure）。** コアループのみをプロンプトに保持し、その他はカタログに待機させて要求時に読み込むため、使うまで幅広さによるコストは発生しません。
- **コード不要で拡張可能。** `SKILL.md` ファイルにより既存のツールを再利用可能なワークフローへと組み立てられます。配置するだけで自動的に認識されます。
- **根拠に基づく出力。** すべての数値は、その取得元となったツールまたはソースへ遡ることができます。

## はじめに

### 前提条件

FinanceHarness には [`uv`](https://docs.astral.sh/uv/) が必要です：

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### インストール

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

ソースチェックアウトからは、`uv sync` で環境を構築し、`uv run python main.py ...`（または `uv run fh ...`）でインストールなしに同じ CLI を実行できます。

### バックボーンの設定

バックボーンは、それを提供するプロバイダーまたはランタイムにちなんで命名されています。デフォルトは `gemini`（API キーのみを必要とするクラウドバックボーン）です。お使いのマシンに適したものを設定してください：

| バックボーン | 提供モデル | インフラ | 必要な設定 |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | クラウド | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | クラウド | `OPENAI_API_KEY` |
| `qwen` | Qwen（オープンウェイト） | GPU サーバー | ローカルの vLLM スタック |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

実行ごとに `--profile NAME` でバックボーンを選択するか、`FH_PROFILE` または `providers.json`（下記）でデフォルトを設定します。

### 設定ファイル

デフォルト値は組み込まれているため、ファイルがなくても動作します。変更したい場合は、どちらかのファイルを `~/.financeharness/`（または `FH_CONFIG_DIR` で指定したディレクトリ）に配置してください。インストール版でもソースチェックアウトでも同じように動作します。各設定は次の順序で読み込まれ、後のものが優先されます：組み込みデフォルト、ファイル、環境変数。

`providers.json` はデフォルトのバックボーンを設定し、プロファイルを変更または追加します：

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` は実行上限とページ読み取りを設定します。変更したいキーのみ記述すれば十分です：

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`：リーダーに送信する 1 ページの文字数。`null`（デフォルト）の場合、リーダーのコンテキストウィンドウ（プロファイルの `context_window`、なければ `recovery.context_window`）に合わせて調整されます。
- `fetch.sec_user_agent`（または `FH_SEC_USER_AGENT`）：sec.gov へ送信する User-Agent。SEC は自動化クライアントに対し名称と連絡先メールアドレスの提示を求めています。

使用できない `runtime.json` は丸ごと無視されます。無効なプロファイルはスキップされ、組み込みプロファイルを上書きしている場合は組み込みのものが維持されます。いずれの場合も stderr に警告が 1 回出力されます。`runtime.json` の各セクションとデフォルト値は [`financeharness/runtime/config.py`](financeharness/runtime/config.py) のモデルで定義されています。

### 実行

単発リサーチ。引用付きレポートは stdout、進捗状況は stderr に出力されるため、stdout をそのままパイプ処理できます：

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

オプション：`--mode {auto|research|analytical}`、`--profile NAME`、`--reader NAME`、`--save PATH`、`--quiet`。エージェントが回答を生成した場合の終了コードは `0`、それ以外は `1` です。

### モード

モードは一定のツールレジストリに対するプロンプトのバリエーションであるため、切り替えても軌跡が途切れることはありません。`--mode` で指定します。

| モード | 重点 |
|---|---|
| `auto` | 全ツールキットを使用；エージェントが判断 |
| `research` | Web 優先のディープリサーチ |
| `analytical` | 数値優先：データ・バリュエーションツールを中心に、Web はコンテキスト補完に使用 |

`-p` による単発実行のデフォルトは `research` です。

## ツール

7 つのツールは常に表示されており、残りはカタログに格納され必要に応じて `load_tool` で読み込まれます。

| グループ | ツール |
|---|---|
| **Web リサーチ** | `search`、`visit`、`compose_citations` |
| **コア** | `calc`、`update_plan`、`load_tool`、`load_skill` |
| **株式データ** | `data_equity_reference`、`data_equity_prices`、`data_equity_fundamentals`、`data_equity_ratios`、`data_equity_comps`、`data_equity_estimates` |
| **市場データ** | `data_market_rates`、`data_market_indices` |
| **オプションデータ** | `data_options_chain` |
| **バリュエーション** | `compute_valuation_dcf`、`compute_valuation_dcf_sensitivity`、`compute_valuation_wacc` |
| **リスク** | `compute_risk_correlation`、`compute_risk_var`、`compute_risk_beta` |
| **オプション** | `compute_options_black_scholes`、`compute_options_implied_vol` |

企業、市場、オプションチェーンのデータは `yfinance` から取得されます。オプション気配値は遅延データでありグリークスを含まないため、オプションツールが計算を行います。`data_equity_prices` は取引時の `close` と配当調整済みの `adj_close` を返します。リスクツールはその `bars` 全体を受け取り、日付で系列を対応付けて `adj_close` を読み取ります。

## スキルによる拡張

**スキル**は既存のツールを再利用可能なワークフローへとオーケストレーションする `SKILL.md`（YAML フロントマター + Markdown 本文）であり、コードは不要です。モデルはタスクに適していると判断した際に `load_skill` で読み込みます。同梱スキル：

| スキル | 機能 |
|---|---|
| `ticker-snapshot` | 単一銘柄の迅速で構造化された概要（基本情報、各種比率、価格・トレンド）。 |
| `dcf-valuation` | DCF による本源的価値：ファンダメンタルズ → CAPM/WACC → 将来予測と割引計算。 |
| `relative-valuation` | 同業他社の中央値マルチプルを適用してインプライドレンジを算出。 |
| `consensus-check` | Web 上の情報と照合されたセルサイドの見解（目標株価、予想値、レーティング）。 |
| `equity-deep-dive` | フルワークフロー：定性分析 + ファンダメンタルズ + DCF + マルチプル比較 + コンセンサス。 |
| `options-pricing` | オプションチェーン、無リスク金利、実現ボラティリティから Black-Scholes 価格、グリークス、インプライドボラティリティを算出し、市場価格と比較。 |

探索は次の優先順位で行われます：同梱 `financeharness/skills/` → プロジェクトの `./skills/` → `FH_SKILLS_DIR`。プロジェクトスキルは同名の組み込みスキルを上書きし、形式が不正なスキルは致命的エラーにせずスキップされます。

## HTTP + SSE サービス（オプション）

このパッケージには、リモートクライアントやプログラムからの利用に向けた HTTP+SSE サービスも同梱されています。CLI とは完全に独立しています：

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## ベンチマーク

**FinanceGym** ベンチマークおよびリーダーボードは [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness) で管理されています。

## 引用

*FinanceHarness* がお役に立ちましたら、ぜひ以下の論文を引用してください。

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
