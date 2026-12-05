<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents 本日の第1位リポジトリ" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents：エージェンティック金融リサーチに向けて</h1>

<p align="center">
  <img src="assets/demo.gif" alt="ターミナル上で質問を調査する TradingAgents のデモ" width="100%">
</p>

## クイックスタート

**1. API キーを取得**

- [Tauric Research](https://tauric.ai/signup) でアカウントを作成します。
- [Tauric API key](https://tauric.ai/settings/api-keys) を発行します。

**2. インストール**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

または npm を使用してインストールします：`npm i -g @tauric/tradingagents`

**3. 実行**

```bash
tradingagents
```

Tauric でエージェンティックな金融リサーチを始めましょう！

## モデル

| プロバイダー                                     | 必要なもの                                  |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | 各プロバイダーの API キー                    |
| セルフホストモデル（vLLM、Ollama）                | サーバーアドレスとモデル名                   |
| AI サブスクリプション（ChatGPT）                 | `tradingagents login chatgpt`              |

他のプロバイダーを利用している場合も、`/login` で Tauric API キーを追加することで開示書類、財務諸表、ニュースデータを利用できます。詳細は [docs/models.md](docs/models.md) を参照してください。

## 使い方

質問を入力して Enter キーを押します。回答内のすべての数値には出典が付与され、末尾に番号付きの出典一覧が表示されます。

| コマンド   | 機能                                                                |
| --------- | ------------------------------------------------------------------- |
| `/`       | コマンド一覧を開く                                                  |
| `/model`  | 使用するモデルと推論強度を選択する                                  |
| `/resume` | 以前のセッションを再開する                                          |
| `/export` | 直近の回答を PDF レポートとして、またはセッションを Markdown で保存 |
| `/copy`   | 直近の回答をコピーする                                              |
| `/help`   | すべてのコマンドとショートカットキーを一覧表示する                  |

Shift+Tab でプランモードに切り替えると、エージェントが最初にリサーチ計画を提案します。

## アーキテクチャ

<p align="center">
  <img src="assets/taxonomy.svg" alt="TradingAgents が呼び出せる機能構成：メインエージェントのツール、データ・計算ツール、専門エージェント、スキル" width="100%">
</p>

## エージェントとスキル

メインエージェントはリサーチ計画を立案し、データツールで質問に必要な情報を取得し、計算ツールで数値を分析します。さらに深掘りが必要な場合は、それぞれ独立したコンテキストで動作する専門エージェントに調査を依頼します。

| エージェント         | 担当領域                                                                |
| ------------------- | ----------------------------------------------------------------------- |
| エクイティリサーチ   | 企業の財務諸表、開示書類、業績予想、バリュエーション、株主構成、ニュース |
| マクロ戦略           | 経済成長、インフレ、金利とイールドカーブ、クレジット、セクター、クロスアセット動向 |
| クオンツリサーチ     | リターン、ボラティリティ、ドローダウン、相関とベータ、テクニカル指標     |
| リスク分析           | ポジションに損失をもたらし得る要因と、その早期警戒シグナル               |

定型的なリサーチには、対応するスキルが適用されます。

| 分野           | スキル                                                                         |
| -------------- | ------------------------------------------------------------------------------ |
| 企業分析       | 企業スナップショット、決算プレビュー・レビュー、開示書類レビュー、総合分析      |
| バリュエーション | DCF、相対バリュエーション、シナリオ分析                                        |
| マーケット     | マクロ見通し、マーケットブリーフ、パフォーマンス比較、セクターレビュー、テクニカル分析 |
| リスク         | ポートフォリオレビュー、リスク評価、投資仮説レビュー                            |

Markdown ファイルとして独自のエージェントやスキルを追加できます（[docs/usage.md](docs/usage.md)）。TradingAgents は調査と回答のみを行い、実際の取引発注は行いません。

## ドキュメント

- [インストール](docs/install.md)：インストーラー、npm、リリースファイル、アップデート手順。
- [使い方](docs/usage.md)：ターミナル操作、単発の質問、セッション、エージェントとスキル、出典、同期、制限事項。
- [モデル](docs/models.md)：プロバイダー、API キー、推論設定、OpenAI 互換サーバー。
- [設定](docs/configuration.md)：設定ファイルと環境変数。

不具合報告やプルリクエストの作成については [CONTRIBUTING.md](CONTRIBUTING.md) を、セキュリティ問題の報告については [SECURITY.md](SECURITY.md) を参照してください。

## 引用

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## ライセンス

Apache-2.0。詳細は [LICENSE](LICENSE) を参照してください。
