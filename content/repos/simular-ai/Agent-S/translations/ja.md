<h1 align="center">
  <img src="images/agent_s.png" alt="ロゴ" style="vertical-align:middle" width="60"> Agent S:
  <small>Open Computer Use</small>
</h1>

<p align="center">
  <b>完全にプライベートなオンデバイスモードを備えたオープンソースのコンピュータ操作エージェントです。</b><br>
  「この Mac 上のサンドボックス」とローカルの Ollama モデルを選択すると、Mac 上でエージェントとモデル推論を実行できます。
</p>

<p align="center">
  <a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/Agent-S-macOS-0.3.13-arm64.dmg">
    <img src="https://img.shields.io/badge/Download%20for%20macOS-0969da?style=for-the-badge&amp;logo=apple&amp;logoColor=white" alt="macOS 版 Agent S をダウンロード">
  </a>
  &nbsp;
  <a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Setup-v0.3.13.exe">
    <img src="https://img.shields.io/badge/Download%20for%20Windows-0969da?style=for-the-badge" alt="Windows 版 Agent S をダウンロード">
  </a>
  <br>
  Apple Silicon · macOS 14 以降 &nbsp;·&nbsp; Windows 10/11 x64 — インストーラー <code>.exe</code>、または<a href="https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Portable-v0.3.13.zip">ポータブル版 <code>.zip</code></a>
</p>

<p align="center">
  🏆 <a href="https://www.sai.work/">Sai</a> が <a href="https://www.simular.ai/articles/sai-tops-osworld-2-0">OSWorld 2.0 でトップ</a>となり、より低いコスト（73%）で GPT と Opus を上回りました &nbsp;·&nbsp;
  🏆 <a href="./gui_agents/s3/README.md">Agent S3</a> は <a href="https://www.simular.ai/articles/agent-s3">OSWorld で初めて人間のパフォーマンスを超えた</a>エージェントです（72.60%）
</p>

<p align="center">&nbsp;
<a href="https://trendshift.io/repositories/13151" target="_blank"><img src="https://trendshift.io/api/badge/repositories/13151" alt="simular-ai%2FAgent-S | Trendshift" style="width: 250px; height: 55px;" width="250" height="55"/></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/OS-Windows-blue?logo=windows&logoColor=white" alt="Windows">
  <img src="https://img.shields.io/badge/OS-macOS-black?logo=apple&logoColor=white" alt="macOS">
  <img src="https://img.shields.io/badge/OS-Linux-yellow?logo=linux&logoColor=black" alt="Linux">
  <a href="https://discord.gg/E2XfsK9fPV">
    <img src="https://dcbadge.limes.pink/api/server/https://discord.gg/E2XfsK9fPV?style=flat" alt="Discord">
  </a>
  &nbsp;&nbsp;
  <a href="https://pepy.tech/projects/gui-agents">
    <img src="https://static.pepy.tech/badge/gui-agents" alt="PyPI ダウンロード数">
  </a>
</p>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/simular-ai/Agent-S?lang=zh">中文</a>
</div>

**Agent S** は [Simular](https://www.simular.ai) が提供するオープンソースのコンピュータ操作エージェントフレームワークです。平易な英語でタスクを指示するだけで、画面を見て、一般的なデスクトップアプリや Web アプリ上でクリック、入力、スクロールを行い、タスクを完了します。macOS、Windows、Linux で動作します。

## 🥳 更新情報
- [x] **2026/11/27** — **[macOS 版 Agent S v0.3.8](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.8)** をリリース。チャット添付ファイル、コンテキストを引き継ぐハンドオフ下書き、リデザインされたフローティングチャットを追加しました。
- [x] **2026/11/27** — **[macOS 版 Agent S v0.3.7](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.7)** をリリース。エージェントのハンドオフ、インライン共有承認、パスワードメニュー、セキュリティ修正を追加しました。
- [x] **2026/11/26** — **[macOS 版 Agent S v0.3.6](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.6)** をリリース。モデル価格、OpenRouter の利用額、展開可能なプロンプト、サンドボックス終了の修正を追加しました。
- [x] **2026/11/26** — **[macOS 版 Agent S v0.3.5](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.5)** をリリース。サンドボックスの VPN サポートを追加しました。
- [x] **2026/11/25** — **[macOS 版 Agent S v0.3.4](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.4)** をリリース。サイドバーの並べ替え、アプリ内アップデート確認、同梱の DeepSeek Harness を追加しました。
- [x] **2026/11/24** — **[Agent S v0.3.3](https://github.com/simular-ai/Agent-S/releases/tag/v0.3.3)** をリリース。公証済みデスクトップインストーラーと、ローカルサンドボックスとローカル Ollama モデルによる完全にプライベートなオンデバイスコンピュータ操作を実現しました。
- [x] **2026/10/20**: **[Agent S4](./agent_s4/README.md)** とその論文 ["Evolving Agent Interfaces"](https://arxiv.org/abs/2610.28601) を公開しました。これは、タスク経験からエージェントが作業するインターフェース自体を進化させる自律型コンピュータ操作科学者です。Qwen3.8-27B を用いた Agent S4 は、OSWorld V2 でオープンソースの新たな SOTA となる **21.3%** を達成しました。これは固定インターフェースの同一モデルの 3.8 倍であり、わずかなコストで GPT-5.5（13.0%）と Claude Opus 4.8（20.6%）を上回っています。*（OSWorld V2 は部分点のない厳格な二値の合格/不合格で採点されるため、21.3% は信頼性の低さではなくベンチマークの難易度を反映しています。詳細は [Agent S4 README](./agent_s4/README.md) をご覧ください。）*
- [x] **2026/10/01**: **[Simular API](https://platform.simular.ai/)** が稼働開始しました。1 分で常時稼働するコンピュータエージェントを構築できます。Simular Platform は、ニーズに合った常時稼働エージェントを構築するための自律型コンピュータ API です。世界をリードするエージェントインフラストラクチャにより、トークンを 90% 節約できます。[API キーを取得 →](https://platform.simular.ai/)

<details>
<summary>過去の更新</summary>

- [x] **2026/08/28**: [Sai が OSWorld 2.0 でトップとなり、より低いコスト（73%）で GPT と Opus を上回りました](https://www.simular.ai/articles/sai-tops-osworld-2-0) — 当社の本番用コンピュータ操作エージェントが、最も難しいデスクトップベンチマークで現在 SOTA となっています！
- [x] **2026/07/30**: [Agent S3 論文 "Scaling Agents for Computer Use"](https://arxiv.org/abs/2510.02250) が TMLR 2026 に採択されました！
- [x] **2025/12/15**: Agent S3 は OSWorld で **初めて**人間レベルのパフォーマンスを超え、印象的な **72.60%** のスコアを記録しました！
- [x] **2025/10/02**: Agent S3 とその[技術論文](https://arxiv.org/abs/2510.02250)をリリースし、OSWorld で **69.9%** の新 SOTA（人間の 72% のパフォーマンスに接近）を達成。WindowsAgentArena と AndroidWorld でも強い汎化能力を示しました。よりシンプルで高速、柔軟でもあります。
- [x] **2025/08/01**: Agent S2.5 をリリース（gui-agents v0.2.5）。よりシンプルで、より良く、より高速に！[OSWorld-Verified](https://os-world.github.io) で新たな SOTA を達成しました！
- [x] **2025/07/07**: [Agent S2 論文](https://arxiv.org/abs/2504.00906)が COLM 2025 に採択されました！モントリオールでお会いしましょう！
- [x] **2025/04/27**: Agent S 論文が ICLR 2025 Agentic AI for Science Workshop で最優秀論文賞 🏆 を受賞しました！
- [x] **2025/04/01**: [Agent S2 論文](https://arxiv.org/abs/2504.00906)をリリースし、OSWorld、WindowsAgentArena、AndroidWorld で新たな SOTA 結果を発表しました！
- [x] **2025/03/12**: Agent S2 と [gui-agents](https://github.com/simular-ai/Agent-S) v0.2.0 をリリース。コンピュータ操作エージェント（CUA）の新たな SOTA であり、OpenAI の CUA/Operator や Anthropic の Claude 3.7 Sonnet Computer-Use を上回ります！
- [x] **2025/01/22**: [Agent S 論文](https://arxiv.org/abs/2410.08164)が ICLR 2025 に採択されました！
- [x] **2025/01/21**: [gui-agents](https://github.com/simular-ai/Agent-S) ライブラリ v0.1.2 をリリース。Linux と Windows をサポートしました！
- [x] **2024/12/05**: [gui-agents](https://github.com/simular-ai/Agent-S) ライブラリ v0.1.0 をリリース。Agent-S を Mac、OSWorld、WindowsAgentArena で手軽に使えるようになりました！
- [x] **2024/10/10**: [Agent S 論文](https://arxiv.org/abs/2410.08164)とコードベースを公開しました！

</details>

## 🚀 クイックスタート

- **[Agent S デスクトップアプリ](./app/README.md)** は、自分のマシンまたはクラウドコンピュータ上でコンピュータ操作エージェントを実行します。[GitHub Releases](https://github.com/simular-ai/Agent-S/releases/latest) から署名済みデスクトップアプリをインストールしてください — Apple Silicon（macOS 14 以降）向けの [macOS `.dmg`](https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/Agent-S-macOS-0.3.13-arm64.dmg) または [Windows x64 インストーラー `.exe`](https://github.com/simular-ai/Agent-S/releases/download/v0.3.13/AgentS-Windows-x64-Setup-v0.3.13.exe) — または [Mac アプリをソースからビルド](./app/macos/README.md) できます。
  - **この Mac 上のサンドボックス（Sandbox on This Mac）** は Linux VM でツールを実行します。ローカルモデルによるオンデバイス推論には Ollama、ホステッド推論には OpenRouter を選択できます。
  - **この Mac（This Mac）** は、アクションの承認を伴いながら、アプリ、ターミナル、ファイルで動作します。オンデバイス推論には、ローカル Ollama モデルと組み合わせて Claude Code または DeepSeek を選択できます。
  - **クラウドコンピュータ（Cloud Computer）** は Sai コンピュータまたは Simular Box で動作します。
- **セットアップ不要：** [Simular API](https://platform.simular.ai/) を通じて、クラウドコンピュータ上で本番用エージェント [Sai](https://www.sai.work/) を実行します。[API ドキュメント](https://platform.simular.ai/documentation)と[ワークフローテンプレートギャラリー](https://www.simular.ai/workflow-templates)をご覧ください。
- **自分のコンピュータ上で：** [Agent S3 README](./gui_agents/s3/README.md) に従ってください。

## 📚 Agent S のバージョン

| バージョン | 内容 | ドキュメント | 論文 |
|---|---|---|---|
| **Agent S4** | コンピュータ操作エージェントが利用するツールインターフェースを、自身のタスク経験から進化させます。OSWorld V2 のオープンソース SOTA（Qwen3.8-27B で 21.3%）。 | [README](./agent_s4/README.md) | [arXiv 2026](https://arxiv.org/abs/2610.28601) |
| **Agent S3** | 現在の `gui-agents` に含まれるエージェント。OSWorld で初めて人間のパフォーマンスを超えました（72.60%）。 | [README](./gui_agents/s3/README.md) | [TMLR 2026](https://arxiv.org/abs/2510.02250) |
| **Agent S2.5** | よりシンプルで高速な Agent S2。 | [README](./gui_agents/s2_5/README.md) | — |
| **Agent S2** | 構成可能な汎用-専門家フレームワーク。 | [README](./gui_agents/s2/README.md) | [COLM 2025](https://arxiv.org/abs/2504.00906) |
| **Agent S** | 最初のバージョン。エージェント-コンピュータインターフェースを通じて、人間のようにコンピュータを使用します。 | [README](./gui_agents/s1/README.md) | [ICLR 2025](https://arxiv.org/abs/2410.08164) |

## 💬 引用

このコードベースが役立つ場合は、以下を引用してください。

```
@misc{Agent-S4,
      title={Evolving Agent Interfaces}, 
      author={Saaket Agashe and Yuzhe Yang and Gonzalo Gonzalez-Pumariega and Bhuvan Chandra Koduru and Chih-Lun Lee and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2026},
      eprint={2610.28601},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2610.28601}, 
}

@misc{Agent-S3,
      title={The Unreasonable Effectiveness of Scaling Agents for Computer Use}, 
      author={Gonzalo Gonzalez-Pumariega and Vincent Tu and Chih-Lun Lee and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2025},
      eprint={2510.02250},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2510.02250}, 
}

@misc{Agent-S2,
      title={Agent S2: A Compositional Generalist-Specialist Framework for Computer Use Agents}, 
      author={Saaket Agashe and Kyle Wong and Vincent Tu and Jiachen Yang and Ang Li and Xin Eric Wang},
      year={2025},
      eprint={2504.00906},
      archivePrefix={arXiv},
      primaryClass={cs.AI},
      url={https://arxiv.org/abs/2504.00906}, 
}

@inproceedings{Agent-S,
    title={{Agent S: An Open Agentic Framework that Uses Computers Like a Human}},
    author={Saaket Agashe and Jiuzhou Han and Shuyu Gan and Jiachen Yang and Ang Li and Xin Eric Wang},
    booktitle={International Conference on Learning Representations (ICLR)},
    year={2025},
    url={https://arxiv.org/abs/2410.08164}
}
```

## Star 履歴

[![Star History Chart](https://api.star-history.com/svg?repos=simular-ai/Agent-S&type=Date)](https://star-history.com/#simular-ai/Agent-S&Date)
