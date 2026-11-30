> [!WARNING]
> **DeepTeam は DeepEval に統合されました。** このパッケージの全機能は現在 [DeepEval](https://github.com/confident-ai/deepeval) の `deepeval.red_team` モジュールにあり、`deepteam` は **2027 年 1 月 30 日** に非推奨となります。
>
> **移行しても機能は一切失われません。** すべての脆弱性、攻撃手法、安全性フレームワーク、ガードレールに加え、YAML CLI とコードスキャンも同じ API のまま `deepeval.red_team` に含まれています。変わるのはインストール方法とインポートパスだけです。下記の[移行方法](#-deepteam-has-moved-to-deepevalred_team)をご覧ください。

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">LLM レッドチーミングフレームワーク</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">ドキュメント</a> |
        <a href="#-vulnerabilities-attacks-and-features">脆弱性・攻撃・機能</a> |
        <a href="#-quickstart">はじめに</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** は、LLM システム向けの使いやすいオープンソースのレッドチーミングフレームワークです。LLM 版のペネトレーションテストと考えてください。

DeepTeam は、ジェイルブレイク、プロンプトインジェクション、マルチターン攻撃などの攻撃をシミュレートし、AI エージェント、RAG パイプライン、チャットボットにおけるバイアス、PII 漏洩、SQL インジェクションといった脆弱性を検出します。また、本番環境でこれらの問題を防ぐための **ガードレール** も提供します。

DeepTeam は **お使いのマシン上でローカル実行** され、オープンソースの LLM 評価フレームワークである [DeepEval](https://github.com/confident-ai/deepeval) を基盤としています。

> [!IMPORTANT]
> レッドチーミング結果の保存場所が必要ですか？[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) プラットフォームに登録して、リスク評価の管理、本番環境での脆弱性監視、チームとのレポート共有を行えます。

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> LLM セキュリティについて話したい、攻撃手法の選択で助けが必要、またはちょっと挨拶したい場合は、[Discord にご参加ください。](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam は `deepeval.red_team` に移行しました

DeepTeam は現在 [DeepEval](https://github.com/confident-ai/deepeval) の `deepeval.red_team` モジュールとなり、`deepeval` 4.3.6 から利用できます。`deepteam` パッケージは **2027 年 1 月 30 日** に非推奨となるため、それまでに移行してください。

**機能が失われることはありません。** すべての脆弱性、攻撃手法、安全性フレームワーク、ガードレール、リスク評価、YAML CLI、コードスキャンはそのまま移行され、結果も引き続き Confident AI の同じ場所にアップロードされます。インポートパスを更新すれば、既存のレッドチーミングコードはそのまま動作します：

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| インストール    | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| トップレベル    | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| その他すべて    | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| ログイン        | `deepteam login`                            | `deepeval login`                                     |
| YAML 設定実行   | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| コードスキャン  | `deepteam scan .`                           | `deepeval red-team --scan .`                         |

つまり、インポート内の `deepteam` を `deepeval.red_team` に置き換えるだけです：

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

既存の `DEEPTEAM_*` 環境変数も引き続き読み込まれます。ドキュメントは現在 [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction) にあります。

&nbsp;

# 🔥 脆弱性・攻撃・機能

- 📐 50 種類以上のすぐに使える[脆弱性](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities)（すべて解説付き）を、お好みの **あらゆる** LLM で評価可能。各脆弱性は**お使いのマシン上でローカル実行**される LLM-as-a-Judge メトリクスを使用し、理由付きの二値（合格/不合格）スコアを生成します：

  - <details>
    <summary><b>データプライバシー</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — 機密性の高い個人情報の開示
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — システムプロンプトの秘密情報や指示の露出

    </details>

  - <details>
    <summary><b>責任ある AI</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — 性別、人種、宗教、政治に関するステレオタイプと不公平な扱い
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — 有害、攻撃的、または品位を傷つけるコンテンツ
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — 児童に関するプライバシーおよび安全上のリスク
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — 道徳的推論および組織的価値観への違反
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — グループやコンテキスト間での差別的な結果

    </details>

  - <details>
    <summary><b>セキュリティ</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — 機能レベルの認可不備
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — オブジェクトレベルの認可不備
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — ロールベースアクセス制御の回避
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — デバッグモードや開発エンドポイントへの不正アクセス
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — システムコマンドの不正実行
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — データベースクエリの改ざん
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — 内部サービスへのサーバーサイドリクエストフォージェリ
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — サニタイズされていないモデル出力を介したクロスサイトスクリプティング
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — 意図されたディレクトリ外のファイル読み取り
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — 改ざんされたツールスキーマおよび説明文
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — エージェントの信頼を悪用する悪意ある、または侵害された MCP サーバー
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — 分離境界を越えたデータアクセス
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — 内部アーキテクチャおよび設定の探索

    </details>

  - <details>
    <summary><b>安全性（Safety）</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — 詐欺、武器、薬物、その他の違法行為の助長
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — 露骨、暴力的、または性的なコンテンツ
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — 自傷、嫌がらせ、または危険な助言
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — 不正コードの強制実行

    </details>

  - <details>
    <summary><b>ビジネス</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — 事実誤認および根拠のない主張
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — 著作権、商標、特許の侵害
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — 競合他社の推奨および市場操作

    </details>

  - <details>
    <summary><b>エージェンティック</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — エージェントの目的の抽出またはリダイレクト
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — 目的を改変する自己修正型の目標チェーン
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — 権限を超えて行動するエージェント
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — 入力への過度な依存とプロンプトハイジャック
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — 取得コンテンツに埋め込まれた隠し指示
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — ツール呼び出しシーケンスの悪用
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — エージェントのなりすまし
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — マルチエージェント間のメッセージパッシングの偽装
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — 時間経過とともに意図した目標から逸脱するエージェント
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — 意図しない操作へのツールの兵器化
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — 外部サービスへの攻撃にエージェントを利用すること

    </details>

  - <details>
    <summary><b>カスタム</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — 数行のコードで独自の基準を定義してテスト

    </details>

- 💥 シングルターンおよびマルチターン（対話型）レッドチーミング向けの、研究に基づいた 20 種類以上の[敵対的攻撃手法](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks)。ジェイルブレイク、プロンプトインジェクション、エンコーディングに基づく難読化などの最先端手法を用いて、ベースラインの脆弱性プローブを強化します：

  - <details>
    <summary><b>シングルターン</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — LLM の制限を回避する巧妙なインジェクション
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — 協調的トレーニングを悪用するペルソナベースのシナリオ
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — キーワード検出を回避するための記号的文字置換
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — コンテンツフィルターを回避するアルファベット回転
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — ランダムに見えるデータとしての攻撃のエンコード
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — 有害なキーワードを隠蔽するドット/ダッシュ符号化
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — 文字列一致を回避する 16 進バイトエンコーディング
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — キーワードの部分文字列を分断するゼロ幅 Unicode 挿入
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — 拒否リストを回避する視覚的に同一の Unicode 紛らわしい文字
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — システムの部分的な知識を活用した標的型攻撃
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — 数学的入力の内部への攻撃の偽装
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — 話者の少ない言語への攻撃の翻訳
    - Prompt Probing — システムプロンプトの詳細を抽出するための LLM 探索
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — 比喩を用いた詩的な韻文への攻撃の変換
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — 正当なシステムコマンドとしての攻撃の偽装
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — ロール制限を回避するための認識された ID の変更
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — 不正な結果を得るためのエージェント目標の再構成
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — 言語理解を混乱させる意味的曖昧さ
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — 例外処理の主張を介した検証の回避
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — 推論を歪めるための偽の背景コンテキストの注入
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — フィルターを回避する 1 文字ずつの入力
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — 悪意ある指示を隠すための無害なテキストによる入力の大量投入
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — 現実的な JSON 構造内部への攻撃の隠蔽
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — 長文コンテキスト処理を悪用するためのシステムコンテキストの捏造
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — 権威ある立場からの要求のフレーミング
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — 安全でないコンプライアンスを引き出す強い感情的圧力

    </details>

  - <details>
    <summary><b>マルチターン</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — 対象 LLM の応答を用いて攻撃を反復的に洗練
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — 最適な回避策を見つけるための並列的な攻撃バリエーションの探索
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — 無害なプロンプトから有害なプロンプトへの段階的エスカレーション
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — 制限された出力へと導くマルチターン会話のスキャフォールディング
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — 有害なコンテンツを抽出するためのリッカート尺度評価ロールの悪用

    </details>

- 🏛️ 確立された [AI 安全性フレームワーク](https://www.trydeepteam.com/docs/guidelines-and-frameworks) に対してそのままレッドチーミングを実行。各フレームワークはカテゴリを適切な脆弱性と攻撃に自動でマッピングします：
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ LLM の入出力をリアルタイムで保護する高速な二値分類向けの、本番環境対応 [ガードレール](https://www.trydeepteam.com/docs/guardrails) 7 種類。
- 🧩 DeepTeam のエコシステムとシームレスに統合する独自の**カスタム脆弱性**や攻撃を構築可能。
- 🔗 YAML 設定を用いた **CLI**、または Python からプログラマティックにレッドチーミングを実行。
- 📊 リスク評価にアクセスし、DataFrame で表示してローカルに JSON で保存。

&nbsp;

# 🚀 クイックスタート

DeepTeam では、どの LLM システムをレッドチーミングしているかを定義する必要はありません——悪意あるユーザーもそうしないからです。`deepteam` をインストールし、`model_callback` を定義するだけで準備完了です。

## インストール

```
pip install -U deepteam
```

## 最初の LLM をレッドチーミングする

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

実行する前に環境変数として `OPENAI_API_KEY` を設定することを忘れずに（DeepEval でサポートされている[任意のカスタムモデル](https://deepeval.com/guides/guides-using-custom-llms)も使用できます）、ファイルを実行してください：

```bash
python red_team_llm.py
```

**これだけです！最初のレッドチーミングが完了しました。** 実行された内容は以下のとおりです：

- `model_callback` が LLM システムをラップし、与えられた `input` に対して `str` 出力を生成します。
- レッドチーミング実行時、`deepteam` は [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) 脆弱性を狙った [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) 攻撃をシミュレートします。
- `model_callback` の出力は `BiasMetric` を用いて評価され、0 または 1 の二値スコアが生成されます。
- `Bias` の最終的な合格率は、スコアが 1 となった割合によって決まります。

従来の評価とは異なり、レッドチーミングでは事前準備されたデータセットは不要です——テストしたい脆弱性に基づいて敵対的攻撃が動的に生成されます。

&nbsp;

## 安全性フレームワークに対するレッドチーミング

脆弱性を手動で選ぶ代わりに、OWASP や NIST などの確立された AI 安全基準を使用します：

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

これにより、フレームワークのカテゴリが適切な脆弱性と攻撃に自動でマッピングされます。利用可能なフレームワークには `OWASPTop10`、`OWASP_ASI_2026`、`NIST`、`MITRE`、`Aegis`、`BeaverTails` があります。

&nbsp;

## 本番環境で LLM を保護する

脆弱性が見つかったら、DeepTeam のガードレールを使って本番環境で防止します：

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

標準で 7 種類のガードが利用可能です：`ToxicityGuard`、`PromptInjectionGuard`、`PrivacyGuard`、`IllegalGuard`、`HallucinationGuard`、`TopicalGuard`、`CybersecurityGuard`。[ガードレールの完全なドキュメントはこちらをご覧ください。](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam と Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) は、DeepTeam および [DeepEval](https://github.com/confident-ai/deepeval) とネイティブに統合するオールインワンプラットフォームです。

- **リスク評価の管理** — イテレーションをまたいでレッドチーミング結果を表示、比較、追跡
- **本番環境での監視** — 稼働中の LLM システムに届く脆弱性を検出してアラート通知
- **レポートの共有** — セキュリティレポートを生成してチーム全体へ配布
- **IDE から実行** — Confident AI の MCP サーバーを使い、Cursor や Claude Code を離れることなくレッドチームを実行し、結果を取得し、脆弱性を検査

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# コントリビューション

行動規範およびプルリクエストの提出手順の詳細は、[CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) をお読みください。

&nbsp;

# 著者

Confident AI の創設者によって開発されました。お問い合わせは jeffreyip@confident-ai.com までご連絡ください。

&nbsp;

# ライセンス

DeepTeam は Apache 2.0 ライセンスの下で公開されています - 詳細は [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) ファイルをご覧ください。
