<div align="center">
  <img src="assets/banner.jpg" alt="Awesome Harness Evolution" width="100%">
  <h1>Awesome Harness Evolution</h1>
  <p>エージェントハーネスと、それを自動化する研究に関するリーディングリストです。</p>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="LICENSE"><img src="https://img.shields.io/badge/License-CC0-lightgrey.svg" alt="License: CC0"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/stargazers"><img src="https://img.shields.io/github/stars/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Stars"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/network/members"><img src="https://img.shields.io/github/forks/wannabeyourfriend/awesome-harness-evolution?style=social" alt="GitHub Forks"></a>
    <a href="https://github.com/wannabeyourfriend/awesome-harness-evolution/commits/main"><img src="https://img.shields.io/github/last-commit/wannabeyourfriend/awesome-harness-evolution" alt="Last Commit"></a>
  </p>
  <p>
    <a href="https://zdoc.app/de/wannabeyourfriend/awesome-harness-evolution">Deutsch</a> |
    <a href="https://zdoc.app/en/wannabeyourfriend/awesome-harness-evolution">English</a> |
    <a href="https://zdoc.app/es/wannabeyourfriend/awesome-harness-evolution">Español</a> |
    <a href="https://zdoc.app/fr/wannabeyourfriend/awesome-harness-evolution">Français</a> |
    <a href="https://zdoc.app/ja/wannabeyourfriend/awesome-harness-evolution">日本語</a> |
    <a href="https://zdoc.app/ko/wannabeyourfriend/awesome-harness-evolution">한국어</a> |
    <a href="https://zdoc.app/pt/wannabeyourfriend/awesome-harness-evolution">Português</a> |
    <a href="https://zdoc.app/ru/wannabeyourfriend/awesome-harness-evolution">Русский</a> |
    <a href="https://zdoc.app/zh/wannabeyourfriend/awesome-harness-evolution">中文</a>
  </p>
</div>

**エージェントハーネス（Agent Harness）** とは、言語モデルを取り囲むランタイムスキャフォールドのことです。プロンプトの組み立て、ツールインターフェース、コンテキスト管理、制御ループ、サブエージェントのオーケストレーション、メモリ、出力パースを含みます。モデルを固定した場合、エンドツーエンドのエージェント性能に対するより大きなレバーとなることが多く、[変数としてのハーネス](#the-harness-as-a-variable)ではモデルを固定してハーネスを変化させるベンチマークを収集しています。2025 年まで、これはほぼ完全に手作業で設計されていました。

---

## 研究タイムライン

<p align="center">
  <a href="assets/research-timeline.svg"><img src="assets/research-timeline.png" alt="2022 年から 2026 年 9 月までの厳選されたハーネス進化研究（初回投稿時期と研究方向別に分類）" width="100%"></a>
</p>

<p align="center"><em>ハーネス進化研究のタイムライン：上段に基礎・訓練・評価、下段にハーネス進化手法を配置しています。</em></p>

<details>
<summary>機関ロゴと出典メモ</summary>

[論文の所属機関ソース](assets/timeline-affiliations.json) · [ロゴのソース](assets/institutions.json)。ロゴの権利はそれぞれの所有者に帰属します。

</details>

---

## 目次

- [🗺️ 研究タイムライン](#research-timeline)
- [🏛️ 基礎研究](#foundations)
  - [♾️ 自己参照的系譜](#self-referential-lineage)
- [🧬 ハーネス進化](#harness-evolution)
  - [🔍 事前探索と最適化](#ahead-of-time-search--optimization)
  - [🔄 テスト時およびオンライン進化](#test-time--online-evolution)
  - [🌀 メタハーネスと再帰的進化](#meta-harness--recursive-evolution)
  - [🛠️ 修復・診断・帰属](#repair-diagnosis--attribution)
- [🔗 モデル–ハーネス共進化](#modelharness-co-evolution)
- [🎓 ハーネスエンジニアリングのためのモデル訓練](#training-models-for-harness-engineering)
  - [✏️ ハーネス編集ポリシー](#harness-editing-policies)
  - [🛠️ ハーネスネイティブ RL インフラ](#harness-native-rl-infrastructure)
  - [⚖️ ハーネス–重み統合最適化](#joint-harnessweight-optimization)
  - [🧭 学習型オーケストレーションとトポロジー](#learned-orchestration--topology)
  - [🏗️ 自動エージェント設計とスキャフォールド書き換え](#automated-agent-design--scaffold-rewriting)
- [🧩 ハーネスプリミティブ](#harness-primitives)
  - [🔄 エージェントループと制御](#agent-loop--control)
  - [📦 コンテキスト配信と圧縮](#context-delivery--compaction)
  - [🧠 メモリと状態](#memory--state)
  - [🔧 ツールインターフェース](#tool-interfaces)
  - [🔌 スキル（Skills）](#skills)
  - [⚙️ オーケストレーションとサブエージェント](#orchestration--sub-agents)
- [📐 アーキテクチャと実証研究](#architecture--empirical-studies)
- [📊 ベンチマークと評価](#benchmarks--evaluation)
  - [🔬 変数としてのハーネス](#the-harness-as-a-variable)
  - [🛠️ ハーネスエンジニアリング能力](#harness-engineering-capability)
  - [🧪 エージェントタスクベンチマーク](#agentic-task-benchmarks)
- [⚖️ エビデンスと批判的検証](#evidence--critique)
- [🌍 環境と環境進化](#environments--environment-evolution)
- [🏭 実世界のハーネスとインフラ](#real-world-harnesses--infrastructure)
- [🔭 サーベイ](#surveys)
- [✍️ ポジションペーパーと技術ブログ](#position-papers--technical-blogs)
  - [📜 基盤的テキスト](#founding-texts)
  - [🔧 実践におけるハーネス進化](#harness-evolution-in-practice)
  - [🧱 コンテキストとツールエンジニアリング](#context-and-tool-engineering)
  - [📄 ポジションペーパー](#position-papers)
- [📚 関連 Awesome リスト](#related-awesome-lists)
- [🤝 貢献](#contributing)
- [📄 ライセンス](#license)

---

## 基礎研究

定義的・系譜的研究：ハーネスとは*何か*、そして自らのスキャフォールドを初めて改善したプログラム群です。

1. What makes a harness a harness: necessary and sufficient conditions for an agent harness. [[Paper]](https://arxiv.org/abs/2606.10106) `arXiv 2026-06`
1. Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems. [[Paper]](https://arxiv.org/abs/2609.00006) `arXiv 2026-09`
1. ReAct: Synergizing Reasoning and Acting in Language Models. [[Paper]](https://arxiv.org/abs/2210.03629) `arXiv 2022-10`
1. Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation. [[Paper]](https://arxiv.org/abs/2310.02304) `arXiv 2023-10`
1. Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents. [[Paper]](https://arxiv.org/abs/2505.22954) `arXiv 2025-05`
1. Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering. [[Paper]](https://arxiv.org/abs/2604.08224) `arXiv 2026-04`
1. Code as Agent Harness. [[Paper]](https://arxiv.org/abs/2605.18747) `arXiv 2026-05`
1. Natural-Language Agent Harnesses. [[Paper]](https://arxiv.org/abs/2603.25723) `arXiv 2026-03`
1. Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics. [[Paper]](https://arxiv.org/abs/2603.01209) `arXiv 2026-03`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **What makes a harness a harness: necessary and sufficient conditions for an agent harness** — Macedo, 2026-06。「ハーネス（harness）」が多義的になっている（出荷された製品を指す場合も、評価用スキャフォールドを指す場合もある）ことを指摘し、Claude Code、Codex CLI、Aider、Cline、OpenHands、SWE-agent に照らして検証された 4 つの必要十分条件を提案しています。現時点で最も直接的な包含判定基準です。
- **Harness Engineering: Anatomy, Architecture, and Evolution of Coding Agents — A Source-Code Study of Eleven Systems** — Barbaste et al., 2026-09。11 の本番コーディングエージェントをリバースエンジニアリングし、共通のハーネス解剖構造（ループ、ツール、コンテキスト管理、安全制御、オーケストレーション、拡張サーフェス）へと整理しています。あらゆる進化手法が作用すべき*編集可能サーフェス*の実態に関する最良の実証的根拠です。
- **ReAct: Synergizing Reasoning and Acting in Language Models** — Yao et al., 2022-10。ほぼすべてのハーネスが実装している Thought/Action/Observation ループです。歴史的位置づけとして、このループこそが現在のハーネス進化が編集対象とする固定基盤となっています。
- **Self-Taught Optimizer (STOP): Recursively Self-Improving Code Generation** — Zelikman et al., 2023-10。自身のスキャフォールドを改善するスキャフォールドプログラムであり、この研究系譜全体における最古の直接的先駆研究です。
- **Darwin Gödel Machine: Open-Ended Evolution of Self-Improving Agents** — Zhang et al., 2025-05。モデルを凍結したままハーネスを自己編集する、アーカイブベースのオープンエンド自己改変手法です。ハーネス進化で最も多く引用される祖先であり、自己改変される成果物が重みではなくスキャフォールドであることを最も明確に示しています。
- **Externalization in LLM Agents: A Unified Review of Memory, Skills, Protocols and Harness Engineering** — Zhou et al., 2026-04。エージェントの進歩を「重みからコンテキストへ、そしてハーネスへ」の移行として捉え、ハーネスエンジニアリングをメモリ、スキル、プロトコルと並ぶ外在化軸として位置づけています。
- **Code as Agent Harness** — Ning et al., 2026-05。コードを単なる出力ではなく、エージェントの推論・行動・検証のための運用基盤として位置づけ、共有コード成果物上の「インターフェース → メカニズム → スケーリング」として体系化しています。実行可能ハーネスがプロンプトのみのスキャフォールドにはない進化可能性を持つ*理由*を最も明快に論じています。
- **Natural-Language Agent Harnesses** — Pan et al., 2026-03。制御ロジックを共有ランタイムで実行される可搬な自然言語成果物として外在化し、ハーネス設計を特注コントローラコードに埋め込むのではなく、検査・バージョン管理・移植できるようにします。
- **Agents Learn Their Runtime: Interpreter Persistence as Training-Time Semantics** — May et al., 2026-03。インタープリタ状態の永続性を分離した対照実験です。デプロイ時の永続性がモデルの訓練時セマンティクスと不一致になると、約 80% の未定義変数エラーまたは約 3.5× のトークンオーバーヘッドが生じます。一部のハーネス選択は自由パラメータではなく、尊重すべき学習済みセマンティクスであることの証左です。

</details>

### 自己参照的系譜

1. Language Agents as Optimizable Graphs. [[Paper]](https://arxiv.org/abs/2402.16823) `arXiv 2024-02`
1. Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2410.04444) `arXiv 2024-10`
1. SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification. [[Paper]](https://arxiv.org/abs/2510.10232) `arXiv 2025-10`
1. The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators. [[Paper]](https://arxiv.org/abs/2606.26294) `arXiv 2026-06`
1. Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution. [[Paper]](https://arxiv.org/abs/2608.07645) `arXiv 2026-08`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Language Agents as Optimizable Graphs** — Zhuge et al., 2024-02。GPTSwarm はエージェントを計算グラフとしてモデル化し、ノードのプロンプト*と*グラフ接続構造の両方を最適化します。トポロジーを探索対象として扱う出発点です。
- **Gödel Agent: A Self-Referential Agent Framework for Recursive Self-Improvement** — Yin et al., 2024-10。事前定義された最適化ルーチンなしに、高レベルのプロンプティングのみに導かれてエージェントが自身のロジックを改変します。
- **SGM: A Statistical Gödel Machine for Risk-Controlled Recursive Self-Modification** — Wu et al., 2025-10。ゲーデル機械の形式的証明を信頼区間検定とグローバル誤差バジェットに置き換え、優位性が統計的に保証された場合にのみ自己編集を採択します。「自己編集を保持して安全なのはいつか」に対する形式的回答です。
- **The Red Queen Gödel Machine: Co-Evolving Agents and Their Evaluators** — Iacob et al., 2026-06。他のあらゆる自己改善ループが依存する「固定検証器」の仮定を、評価器をエージェントと共進化させることで覆します。固定レビューアが過剰受理する直接的なエビデンスを含みます。
- **Mendel Gödel Machine: Recursive Self-Improving Coding Agents via Comparative Evolution** — Liu et al., 2026-08。クローン的自己改変にマルチタスク変異と系譜間交雑を追加し、加法的適応度地形の下での収束証明を与えています。

</details>

---

## ハーネス進化

### 事前探索と最適化

デプロイ前に、探索または外側の最適化ループによってハーネスを発見します。

1. JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2608.25593) `arXiv 2026-08`
1. Meta-Harness: End-to-End Optimization of Model Harnesses. [[Paper]](https://arxiv.org/abs/2603.28052) `arXiv 2026-03`
1. AutoHarness: improving LLM agents by automatically synthesizing a code harness. [[Paper]](https://arxiv.org/abs/2603.03329) `arXiv 2026-03`
1. Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.25850) `arXiv 2026-04`
1. HARBOR: Automated Harness Optimization. [[Paper]](https://arxiv.org/abs/2604.20938) `arXiv 2026-04`
1. HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.01918) `arXiv 2026-08`
1. StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments. [[Paper]](https://arxiv.org/abs/2608.24804) `arXiv 2026-08`
1. DarwinX: Evolving Agent Harnesses Through Natural Selection. [[Paper]](https://arxiv.org/abs/2608.07545) `arXiv 2026-08`
1. HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.13683) `arXiv 2026-07`
1. AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces. [[Paper]](https://arxiv.org/abs/2608.23041) `arXiv 2026-08`
1. Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents. [[Paper]](https://arxiv.org/abs/2609.11677) `arXiv 2026-09`
1. HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry. [[Paper]](https://arxiv.org/abs/2606.14249) `arXiv 2026-06`
1. Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation. [[Paper]](https://arxiv.org/abs/2607.08938) `arXiv 2026-07`
1. Scaling Laws for Agent Harnesses via Effective Feedback Compute. [[Paper]](https://arxiv.org/abs/2605.29682) `arXiv 2026-05`
1. Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification. [[Paper]](https://arxiv.org/abs/2608.27311) `arXiv 2026-08`
1. AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation. [[Paper]](https://arxiv.org/abs/2609.35530) `arXiv 2026-09`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **JIT-Agent: Scaling Harness Intelligence via Just-in-Time Harness Evolution** — Zhang et al., 2026-08。固定の 4 モジュールプロトコルの下でハーネスを機械生成可能な成果物として定式化し、任意の既製エージェント LLM 向けにタスク適応型ハーネスをオンザフライで合成するハーネスモデルを訓練します。DeepSearchQA、PinchBench、OdysseyBench での性能向上と、成熟したランタイムに匹敵するハーネスを報告しています。
- **Meta-Harness: End-to-End Optimization of Model Harnesses** — Lee et al., 2026-03。既存のテキスト最適化手法がこの設定ではフィードバックを過度に圧縮してしまうという観察に基づき、何を保存・検索し、モデルに何を提示するかを決定するコードに対する外側ループ最適化を行います。
- **AutoHarness: improving LLM agents by automatically synthesizing a code harness** — Lou et al., 2026-03。具体的な失敗データ（Kaggle GameArena チェス大会における Gemini-2.5-Flash の敗北の 78% が不正な手によるもの）を動機として、ツールスキーマとタスク仕様から実行時制約コードを合成します。制約適用を静的スキーマ検証から合成コードガードへと移行させました。
- **Agentic Harness Engineering: Observability-Driven Automatic Evolution of Coding-Agent Harnesses** — Lin et al., 2026-04。コーディングエージェントのハーネスを進化させる閉ループを提案し、自動化を困難にする 3 つの障壁（編集可能コンポーネント間の異種アクション空間、責任帰属には膨大すぎる軌跡、効果の切り分けが困難な編集）を挙げています。オブザーバビリティがその解決策として提示されています。
- **HARBOR: Automated Harness Optimization** — Sengupta & Wang, 2026-04。長期エージェントではコード行数と運用複雑性の面でハーネスが支配的であることから、ハーネス設計（コンテキスト圧縮、ツールキャッシュ、セマンティックメモリ、軌跡再利用、投機的ツール予測）は第一級の機械学習問題であると論じています。
- **HarnessCompass: Guiding Automatic Harness Evolution toward Generalizable and Effective Agent Harnesses** — Zhang et al., 2026-08。既存の自動ハーネス進化における 2 つの失敗モード（進化用タスクへの過学習、および軌跡由来シグナルのみへの依存）を特定し、それらを抑えるガイダンスを導入しています。
- **StarHarness: Evolving Harnesses with Stratified Search for Enterprise Environments** — Esakkiraja et al., 2026-08。ベースラインの失敗モードによって探索を層別化し、モデルの重みを固定したまま、提案者可視・提案者不可視・ホールドアウトのタスクセットを厳密に分離します。この系譜で最も厳格な訓練／ホールドアウト分離です。
- **DarwinX: Evolving Agent Harnesses Through Natural Selection** — Zhang et al., 2026-08。単一系譜ではなく集団ベースのハーネス探索であり、保持・拡張コントラクトと組換えアーカイブを備えます。ループ内プロキシスコアとホールドアウト性能とのギャップを明確な動機としています。
- **HarnessBank: Semantic Gene-Bank Search with Gated Verification for Agent-Harness Self-Evolution** — Luo et al., 2026-07。毎ラウンド一から提案するのではなく、ゲート付き検証を伴う再利用可能なハーネス編集バンクを用いた「検索＋検証」としてハーネス進化を扱います。
- **AutoSaddler: Automatic Harness Optimization with Durable Updates from Agent Execution Traces** — Park et al., 2026-08。失敗のミニバッチに対するオフライン学習（トレース診断、構造化コードパッチ、検証ゲート付き選択）としてハーネス改善を定式化し、場当たり的ではなく持続的な更新を実現します。
- **Ecdysis: Efficient and Effective Training of Runtime Harnesses for LLM Agents** — Yue et al., 2026-09。インスタンス横断の失敗のバッチ集約を用いてモデル固有の欠陥とハーネスレベルの問題を切り分けます。これはすべてのハーネス訓練者が直面する帰属問題です。
- **HarnessX: A Composable, Adaptive, and Evolvable Agent Harness Foundry** — Chen et al., 2026-06。単一手法ではなくファウンドリとして、合成＋適応＋進化を統合し、新しいモデルやタスクのたびに特注のスキャフォールドが必要となり実行トレースが改善に還流されない現状に対処します。
- **Better Harnesses, Smaller Models: Building 90% Cheaper Agents via Automated Harness Adaptation** — Yang et al., 2026-07。失敗モードをハーネス適応戦略にマッピングし、最高精度ではなくコストを最適化対象とします。ハーネス選択がモデル規模を部分的に代替できることを示す最も強いコスト面のエビデンスです。
- **Scaling Laws for Agent Harnesses via Effective Feedback Compute** — Zhang et al., 2026-05。生のテスト時支出では有用なフィードバックと冗長な対話を区別できないと論じ、計測可能な量として有効フィードバック計算量（effective feedback compute）を提案しています。
- **Verify Smarter, Evolve Further: Efficient Harness Evolution through Behavior-Aware Verification** — Xu et al., 2026-08。この分野の主要な計算ボトルネックである、候補ハーネス編集の検証コストを標的としています。
- **AutoRef: Harness Optimization for Agentic Multi-Reference Image Generation** — Oshima et al., 2026-09。画像生成器を再訓練する代わりに、その周囲のエージェントハーネスを自動最適化します。プロンプティング、多様なドラフト作成、失敗診断、修正、選択を改善することで、凍結モデルのままマルチリファレンス画像生成を大幅に向上させます。
</details>

### テスト時およびオンライン進化

1. TTHE: Test-Time Harness Evolution. [[Paper]](https://arxiv.org/abs/2607.08124) `arXiv 2026-07`
1. Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams. [[Paper]](https://arxiv.org/abs/2606.01770) `arXiv 2026-06`
1. Self-Harness: Harnesses That Improve Themselves. [[Paper]](https://arxiv.org/abs/2606.09498) `arXiv 2026-06`
1. Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference. [[Paper]](https://arxiv.org/abs/2606.05922) `arXiv 2026-06`
1. EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.04968) `arXiv 2026-08`
1. Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.08466) `arXiv 2026-08`
1. Continual Harness: Online Adaptation for Self-Improving Foundation Agents. [[Paper]](https://arxiv.org/abs/2605.09998) `arXiv 2026-05`
1. Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents. [[Paper]](https://arxiv.org/abs/2605.22166) `arXiv 2026-05`
1. Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.05458) `arXiv 2026-07`
1. PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.26530) `arXiv 2026-08`
1. Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.24876) `arXiv 2026-08`
1. Harness Continual Learning: Continual Adaptation Beyond Model Parameters. [[Paper]](https://arxiv.org/abs/2608.19013) `arXiv 2026-08`
1. Living-Harness Is an Interactive-Agent Evolver. [[Paper]](https://arxiv.org/abs/2607.26598) `arXiv 2026-07`
1. EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses. [[Paper]](https://arxiv.org/abs/2608.28363) `arXiv 2026-08`
1. DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations. [[Paper]](https://arxiv.org/abs/2605.24539) `arXiv 2026-05`
1. DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution. [[Paper]](https://arxiv.org/abs/2607.26722) `arXiv 2026-07`
1. HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution. [[Paper]](https://arxiv.org/abs/2609.00829) `arXiv 2026-09`
1. RobustSGPO: Search-Space Control for Agent Harness Evolution. [[Paper]](https://arxiv.org/abs/2609.09646) `arXiv 2026-09`
1. From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis. [[Paper]](https://arxiv.org/abs/2608.25661) `arXiv 2026-08`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **TTHE: Test-Time Harness Evolution** — Nie et al., 2026-07。デプロイ前にハーネスを最適化して凍結すると適応性が制限されると論じ、テスト時に実行可能ハーネスを進化させます。AOT 対テスト時の対比を最も明快に示す論文の一つです。
- **Adaptive Auto-Harness: Sustained Self-Improvement for Agentic System Deployment on Open-Ended Task Streams** — Liu et al., 2026-06。A-Evolve、GEPA、Meta-Harness などの自動ハーネスシステムが固定オフラインベンチマークで評価されている一方、実運用では履歴が増大し要件が異質なオープンエンドのタスクストリームに直面することを指摘しています。
- **Self-Harness: Harnesses That Improve Themselves** — Zhang et al., 2026-06。有効なハーネス設計はモデル固有であり手作業ではスケールしないという動機から、人間のエンジニアもより強力な監督エージェントも介さずに、弱点発掘 → ハーネス提案 → 提案検証の反復ループを実行します。
- **Evolving Agents in the Dark: Retrospective Harness Optimization via Self-Preference** — Pan et al., 2026-06。ほぼすべてのハーネス最適化手法が前提とする正解付き検証セットを排し、過去の軌跡に対する自己選好を用います。対象タスクのラベル付きデータが存在しないあらゆる場面で有効です。
- **EvolveNet: Collaborative Harness Evolution for Agent Self-Improvement** — Nie et al., 2026-08。すべての実行経験を単一の最適化器に集約すべきだという仮定に異議を唱え、代わりにハーネスのネットワークを協調的に進化させます。
- **Hierarchical Self-Improvement: A Framework for Task-Specific Evolvable Agent Harnesses** — Zhou, 2026-08。モデルを常に凍結したまま、固定の注入シームを通じてホットスワップし環境フィードバックから書き換える形で、タスクファミリーごとに専用のハーネスを持たせます。
- **Continual Harness: Online Adaptation for Self-Improving Foundation Agents** — Karten et al., 2026-05。長期の部分観測性に直面する身体性エージェント向けに、*単一エピソード内*でリセットなしのオンラインハーネス適応を行います。「実行間ではなく実行中に適応する」ことを最も明確に示した論文です。
- **Adapting the Interface, Not the Model: Runtime Harness Adaptation for Deterministic LLM Agents** — Xu et al., 2026-05。実行時インターフェース適応を、モデル中心のエージェント訓練に対する低コストな補完手段として位置づけます。
- **Learning to Control LLM Agent Harnesses with Offline Reinforcement Learning** — Yi & Song, 2026-07。ハーネス運用を有限ホライズンの Harness MDP として定式化し、LLM を凍結したまま軽量コントローラが構造的実行アクションを選択します。ハーネス運用の最も明示的な制御理論的定式化です。
- **PILOT in the Loop: Live Self-Improvement for Long-Horizon Agents** — Xiao et al., 2026-08。エピソード終了後だけでなく、実行中の経験からリアルタイムに改善します。
- **Recursive Experiential-Working Memory Evolution for Long-Horizon Agent Harnesses** — Yu et al., 2026-08。履歴の増大によってタスク状態が曖昧になりスキル呼び出しがずれる問題を動機として、メモリおよびコンテキスト管理コンポーネントを特に対象とします。
- **Harness Continual Learning: Continual Adaptation Beyond Model Parameters** — Kang et al., 2026-08。継続学習を重みではなくハーネス内で起こるものとして再定義します。リスト全体にとって有用な概念的アンカーです。
- **Living-Harness Is an Interactive-Agent Evolver** — Du et al., 2026-07。経験がハーネスに還元されないためにエピソード後の失敗が再発するという観察に対処し、進化をラウンドベースではなく連続的に行います。
- **EvoUndo: Recoverability-Constrained Self-Evolution for LLM Agent Harnesses** — Sah et al., 2026-08。有害なハーネス編集を取り消せるよう回復可能性制約を追加した、同じループの安全性側の定式化です。
- **DemoEvolve: Overcoming Sparse Feedback in Agentic Harness Evolution with Demonstrations** — Che et al., 2026-05。ハーネス進化をサンプル効率の良い高速適応として研究し、疎なスカラーフィードバックに対処するためデモンストレーションを注入します。
- **DREvo: Distilling Recalibrated Historical Experience for Harness Self-Evolution** — Guo et al., 2026-07。すべてのトレースをファイルシステムに生保存するデフォルト手法への対案として、過去の経験を圧縮・再較正して活用します。
- **HarnessEvolve: Learning from Reference Trajectories for Reliable Agent Self-Evolution** — Jiang et al., 2026-09。自己進化ループを悩ませる信頼性の低い無根拠な編集を対象に、ハーネス編集を参照軌跡にグラウンディングします。
- **RobustSGPO: Search-Space Control for Agent Harness Evolution** — Zhao et al., 2026-09。提案ポリシーではなく*探索空間*を制約することで、編集範囲や操作選択をセマンティック勾配最適化ほど無制約にしないようにします。
- **From General Agents to RCA Experts: A Self-Evolving Harness for Root Cause Analysis** — Huang et al., 2026-08。本番ドメインへの垂直応用：根本原因分析向けの自己進化ハーネスであり、重みではなくハーネスを進化させることで汎用エージェントを専門化させます。

</details>

### メタハーネスと再帰的進化

進化ループそのものが最適化の対象となります。

1. The Last Harness You'll Ever Build. [[Paper]](https://arxiv.org/abs/2604.21003) `arXiv 2026-04`
1. SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering. [[Paper]](https://arxiv.org/abs/2607.27994) `arXiv 2026-07`
1. Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable. [[Paper]](https://arxiv.org/abs/2607.13285) `arXiv 2026-07`
1. AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design. [[Paper]](https://arxiv.org/abs/2608.13560) `arXiv 2026-08`
1. MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems. [[Paper]](https://arxiv.org/abs/2605.22794) `arXiv 2026-05`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **The Last Harness You'll Ever Build** — Seong et al., 2026-04。内側のハーネス進化ループを外側のメタ進化ループの内部にネストさせます。再帰的定式化の最も明快な提示であり、「本当に複利的に累積するのか？」という批判を最も直接的に招く論文です。
- **SKIMIX: Multi-Agent Harness-Time Scaling with Skill Mixture for Dynamic Harness Engineering** — Luo, 2026-07。ハーネスエンジニアリングを、複数の編集エージェントにわたるスキル混合を用いたテスト時スケーリング問題として定式化します。
- **Harness Handbook: Making Evolving Agent Harnesses Readable,Navigable, and Editable** — Wang et al., 2026-07。自動編集のボトルネックとしてハーネスの*可読性*を扱い、オブザーバビリティによるアプローチを補完します。
- **AutoDesign: Meta-Harness Optimization for Long-Horizon Agentic Design** — Luo et al., 2026-08。メタハーネス最適化をコーディングや QA を超えて、長期マルチモーダル設計タスクへと拡張します。
- **MOSS: Self-Evolution through Source-Level Rewriting in Autonomous Agent Systems** — Cai et al., 2026-05。デプロイされたエージェントシステムは静的なままで人間がアップデートを出すまで同じ失敗が繰り返されるという根拠から、エージェントシステム全体をソースレベルで書き換えます。

</details>

### 修復・診断・帰属

進化したハーネスは壊れます。直す前に、何が壊れているのかを知る必要があります。

1. From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws. [[Paper]](https://arxiv.org/abs/2606.06324) `arXiv 2026-06`
1. Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories. [[Paper]](https://arxiv.org/abs/2608.02276) `arXiv 2026-08`
1. Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures. [[Paper]](https://arxiv.org/abs/2607.28802) `arXiv 2026-07`
1. Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality. [[Paper]](https://arxiv.org/abs/2607.03691) `arXiv 2026-07`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **From Failed Trajectories to Reliable LLM Agents: Diagnosing and Repairing Harness Flaws** — Chen et al., 2026-06。実行時ステップをそれを形成した成果物に結びつけるハーネス認識型トレース表現を構築し、リグレッションを考慮した検証付きのスコープ限定修復オペレータを適用します。既存手法はどのコンポーネントに欠陥があるかを診断せずにハーネスを改変していると論じています。
- **Harness-R1: Learning to Edit Executable Runtime Harnesses from Agent Failure Trajectories** — Shao et al., 2026-08。失敗条件付き・ライフサイクル認識型のハーネス編集：モデルが自身の生成した失敗から実行可能ハーネスを編集する方法を学習します。プロンプティングではなくハーネスエンジニアを*訓練*する最も明確な事例です。
- **Model or Harness? An Interaction-Centric Taxonomy for Localizing Agent Failures** — Raj et al., 2026-07。失敗がモデルとハーネスのどちらに属するかを判定するための帰属タクソノミーであり、進化ループ全体が依存する診断レイヤーです。
- **Don't Blame the Large Language Model: How Agent Harness Evolution Shapes Coding Agent Quality** — Sghaier et al., 2026-07。コーディングエージェントの品質分散のうち、モデルではなくハーネスによって駆動される割合を定量化した実証研究です。批判セクションとあわせて読むことを推奨します。

</details>

---

## モデル–ハーネス共進化

モデルを固定することを拒む研究群です。ハーネスはモデルがどの軌跡から学ぶかを決定するため、訓練時の対象となります。

1. Recursive Harness Self-Improvement. [[Paper]](https://arxiv.org/abs/2607.15524) `arXiv 2026-07`
1. WHALE: A Simple Recipe for Joint Harness-Weight Optimization. [[Paper]](https://arxiv.org/abs/2609.00196) `arXiv 2026-09`
1. HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01779) `arXiv 2026-06`
1. HELIX: Model-Harness Co-evolution for Recursive Self-Improvement. [[Paper]](https://arxiv.org/abs/2608.13951) `arXiv 2026-08`
1. Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails. [[Paper]](https://arxiv.org/abs/2609.09134) `arXiv 2026-09`
1. SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment. [[Paper]](https://arxiv.org/abs/2609.02786) `arXiv 2026-09`
1. Harnesses for Inference-Time Alignment over Execution Trajectories. [[Paper]](https://arxiv.org/abs/2605.21516) `arXiv 2026-05`
1. Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding. [[Blog]](https://ornith.ai/ornith_1_0.html) `Blog 2026-06`
1. Ornith-1.5: From Self-Scaffolding to Self-Improvement. [[Blog]](https://ornith.ai/ornith_1_5.html) `Blog 2026-08`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Recursive Harness Self-Improvement** — Lee et al., 2026-07。harness-in-the-loop 学習を導入します。ハーネスは将来の基盤モデルを形作るトレースを生成するコンポーネントであるため、即時性能だけでなくトレース品質についても最適化されるべきだと論じます。
- **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09。どちらか一方の単独最適化は性能を取りこぼすとして、ハーネスとモデル重みを統合最適化します。Meta-Harness と著者を共有しており、その後継方向として位置づけられています。
- **HarnessForge: Joint Harness and Policy Evolution for Adaptive Agent Systems** — Chen et al., 2026-06。ハーネスとポリシーを共同で進化させ、ハーネスのみ・ポリシーのみのベースラインを上回る向上を報告し、ハーネスとポリシーの互換性自体が不可欠であると論じています。
- **HELIX: Model-Harness Co-evolution for Recursive Self-Improvement** — Fan & Huang, 2026-08。共進化を再帰的自己改善として明示的に定式化しています。
- **Co-Evolving Harnesses and Models: On-Policy Correction Helps Weaker Models Catch Up Where Imitation Fails** — Yu et al., 2026-09。ハーネス共進化におけるオンポリシー補正が弱いモデルに対して不均衡に大きく寄与することを見出しており、ハーネス軸におけるスケーリング則的な結果です。
- **SafeEvolve: Harness-Policy Co-Evolution from Agent Experience for Safety Alignment** — Mao et al., 2026-09。安全性アライメントを目的とした共進化であり、共進化がモデルとハーネスの双方に新たなリスクを露出させることを指摘しています。
- **Harnesses for Inference-Time Alignment over Execution Trajectories** — Wang et al., 2026-05。ハーネス設計を実行軌跡上の推論時アライメントに結びつけ、ハーネスを長期的な振る舞いの整合性を保つメカニズムとして扱います。
- **Ornith-1.0: Self-Scaffolding LLMs for Agentic Coding** — Ornith Team, 2026-06。スキャフォールドをポリシーと共進化する学習可能オブジェクトとして扱うオープンウェイトのエージェントコーディングモデル（9B/31B dense、35B/397B MoE）です。各 RL ステップでタスクと以前にそのタスクで使われたスキャフォールドに条件づけて改良スキャフォールドを提案し、そのスキャフォールド下で解を生成し、ロールアウト報酬を両段階へ逆伝播させます。非同期パイプラインロールアウト上の staleness-weighted トークンレベル GRPO で訓練され、スキャフォールドレベルの報酬ハッキングは 3 層で抑止されます：環境・ツールサーフェス・テスト分離を覆う不変の外側信頼境界、境界違反をゼロ化しアドバンテージから除外する決定論的モニタ、および検証器の上位で拒否権を行使する凍結 LLM ジャッジです。公開時のベンダー報告値：397B が Terminal-Bench 2.1 で 77.5、SWE-bench Verified で 82.4。
- **Ornith-1.5: From Self-Scaffolding to Self-Improvement** — Ornith Team, 2026-08。訓練タスク自体も生成することで Ornith-1.0 を拡張します。各サイクルで現在のフロンティアを超えるタスクを提案し、タスク固有のスキャフォールドを構築し、解をロールアウトし、3 段階すべてを個別の報酬の下で GRPO により最適化します。タスク報酬は妥当性（ハードゲート — 無効なタスクはゼロ点）、フロンティア難易度（ロールアウト成功率に対するガウス関数、目標 0.2）、および過去タスクバッファに対する新規性の積であり、ハーネス報酬はタスク整合性、報酬忠実度、ハック耐性の積です。ベンダー報告値：397B が Terminal-Bench 2.1 で 86.1、DeepSWE で 56.0（同規模の 1.0 モデルは DeepSWE で 8.0）。

</details>

---
## ハーネスエンジニアリングのためのモデル訓練

### ハーネス編集ポリシー

モデルのアクション空間そのものがハーネスの改変です。

1. **Harness-R1** — Shao et al., 2026-08。[修復・診断・帰属](#repair-diagnosis--attribution)に全文掲載。自身の失敗から実行可能ハーネスを編集するよう訓練されたモデルの最も明確な事例です。
1. EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2608.05446) `arXiv 2026-08`
1. Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions. [[Paper]](https://arxiv.org/abs/2607.03935) `arXiv 2026-07`
1. ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation. [[Paper]](https://arxiv.org/abs/2602.07883) `arXiv 2026-02`
1. SkillMaster: Toward Autonomous Skill Mastery in LLM Agents. [[Paper]](https://arxiv.org/abs/2605.08693) `arXiv 2026-05`
1. PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2607.21419) `arXiv 2026-07`
1. ExecCritic: Learn to Test, Test to Improve for Coding Agents. [[Paper]](https://arxiv.org/abs/2609.09133) `arXiv 2026-09`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **EvoHarness-RL: Learning Self-Evolving Runtime Harness for Long-Horizon LLM Agents** — Ning et al., 2026-08。2 段階構成です：教師ありハーネスファインチューニングでハーネスアクション空間を教え、続いてコスト認識型 GRPO によりエージェント状態を読み取り・更新・統合する*タイミング*を学習します。反復するハーネス構造が重みへと再吸収される「ハーネスアニーリング（harness annealing）」を報告しており、共進化の議論に対する具体的メカニズムとなっています。
- **Harness-Aware Self-Evolving: Co-Evolving Model Weights, Harness, and Task Solutions** — Luo et al., 2026-07。単一モデルが同じマルチターンアクション空間内でタスク解決またはハーネスコンポーネント編集を行うエージェント RL です。ハーネス編集を別パイプラインではなく RL アクションとして組み込む最も直接的な試みです。
- **ToolSelf: Unifying Task Execution and Self-Reconfiguration via Tool-Driven Emergent Adaptation** — Zhou et al., 2026-02。実行時の設定変更（サブゴール、ツールボックス、コンテキスト管理モード）をポリシー自身のアクション空間内のツールとして抽象化し、リジェクションサンプリング SFT とそれに続く軌跡レベル RL で訓練します。
- **SkillMaster: Toward Autonomous Skill Mastery in LLM Agents** — Yang et al., 2026-05。タスク解決とスキル*編集*の意思決定に別個のアドバンテージ推定を用い、エージェントが自身のスキルを作成・洗練・選択できるよう訓練します。
- **PATS: Policy-Aware Training Scaffolding for Agentic Reinforcement Learning** — Shi et al., 2026-07。*訓練用*スキャフォールドがポリシーの成功統計からオンラインで適応し、微分可能な目的関数の外側に意図的に保たれます。デプロイ時ではなく訓練時にスキャフォールドが進化する稀有な事例です。
- **ExecCritic: Learn to Test, Test to Improve for Coding Agents** — Tao et al., 2026-09。2 つのスキャフォールド役割（リポジトリネイティブなテストを書く Test エージェントとコードを編集する Repair エージェント）を別々に訓練し、エージェントが自身の検証を弱められないようテストを凍結するフェイルクローズドなハーネスを備えています。

</details>

### ハーネスネイティブ RL インフラ

エージェントと共通点のない特注環境ではなく、実際にデプロイされるハーネス*内部*で訓練します。

1. Agent Lightning v1.0: Towards Harnessed Agentic RL. [[Paper]](https://arxiv.org/abs/2608.17528) `arXiv 2026-08`
1. OpenForgeRL: Train Harness-native Agents in Any Environment. [[Paper]](https://arxiv.org/abs/2607.21557) `arXiv 2026-07`
1. LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents. [[Paper]](https://arxiv.org/abs/2608.17393) `arXiv 2026-08`
1. ClawGym II: Exploring Black-Box RL on Agent Harness. [[Paper]](https://arxiv.org/abs/2608.16798) `arXiv 2026-08`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Agent Lightning v1.0: Towards Harnessed Agentic RL** — He et al., 2026-08。「harnessed agentic RL」を命名・定式化しています。デプロイ時ハーネスが対話ループを保持し、LLM のリクエスト–レスポンス対のみがトレーナーに届きます。
- **OpenForgeRL: Train Harness-native Agents in Any Environment** — Yu et al., 2026-07。任意のハーネスと任意の環境を組み合わせて RL を行い、ハーネスの選択が*学習可能性*を強く左右すること（一部のハーネスは他よりはるかに訓練が難しいこと）を報告しています。
- **LEGO-RL: Harness-Native Reinforcement Learning for Coding Agents** — Du et al., 2026-08。インプロセス LLM プロキシとサンドボックスオーケストレーションにより、ネイティブなコーディングハーネス内で直接訓練します。
- **ClawGym II: Exploring Black-Box RL on Agent Harness** — Song et al., 2026-08。本番ハーネスがクローズドであるという現実を回避するため、プレフィックス木による軌跡再構成を用いた変更不可能なハーネス上のブラックボックス RL を行います。

</details>

### ハーネス–重み統合最適化

どちらの側も固定することを拒みます。

1. **WHALE: A Simple Recipe for Joint Harness-Weight Optimization** — Kim et al., 2026-09。[モデル–ハーネス共進化](#modelharness-co-evolution)に全文掲載。
1. SIA: Self Improving AI with Harness & Weight Updates. [[Paper]](https://arxiv.org/abs/2605.27276) `arXiv 2026-05`
1. MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves. [[Paper]](https://arxiv.org/abs/2609.06396) `arXiv 2026-09`
1. In-the-Flow Agentic System Optimization for Effective Planning and Tool Use. [[Paper]](https://arxiv.org/abs/2510.05592) `arXiv 2025-10`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **SIA: Self Improving AI with Harness & Weight Updates** — Hebbar et al., 2026-05。2 つのサイロを明示的に橋渡しします。フィードバックエージェントがスキャフォールドを書き換え、*かつ*重みを更新する RL 手法を選択し、統合ループがスキャフォールド単独を上回ります。結合した共進化的グッドハートの法則（Goodharting）への警告も含まれます。
- **MetaRSI / RSI2: A Meta-Recursive Self-Improving System for Recursive Self-Improving Systems Themselves** — Tan et al., 2026-09。外部教師なしで対象モデルがすべての役割を担い、1 つのループ内で 3 つの型付きオペレータ（データ、ハーネス、モデル）をスケジューリングします。
- **In-the-Flow Agentic System Optimization for Effective Planning and Tool Use** — Li et al., 2025-10。4 モジュールシステム内のプランナのみを訓練し、単一の軌跡レベルの結果をすべてのターンにブロードキャストします。注目すべき否定的結果：インザフロー RL が改善した場面で、オフライン SFT は崩壊しました。

</details>

### 学習型オーケストレーションとトポロジー

オーケストレータ自体が独立したコンポーネントとして最適化されます。

1. AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation. [[Paper]](https://arxiv.org/abs/2602.17100) `arXiv 2026-02`
1. EASy: Towards Efficient LLM-Based Agentic System. [[Paper]](https://arxiv.org/abs/2608.04588) `arXiv 2026-08`
1. Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization. [[Paper]](https://arxiv.org/abs/2512.24615) `arXiv 2025-12`
1. Sakana Fugu Technical Report. [[Paper]](https://arxiv.org/abs/2606.21228) `arXiv 2026-06`
1. Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization. [[Paper]](https://arxiv.org/abs/2603.28342) `arXiv 2026-03`
1. EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning. [[Paper]](https://arxiv.org/abs/2606.26327) `arXiv 2026-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **AgentConductor: Topology Evolution for Multi-Agent Competition-Level Code Generation** — Wang et al., 2026-02。RL で最適化されたオーケストレータが、固定スキャフォールドを実行するのではなくタスクに適応した階層型 DAG トポロジーを生成します。
- **EASy: Towards Efficient LLM-Based Agentic System** — Liu et al., 2026-08。各エグゼキュータの能力とコストプロファイルを認識し、成功率*と*コストを同時に最適化する RL 訓練済みオーケストレータです。
- **Youtu-Agent: Scaling Agent Productivity with Automated Generation and Hybrid Policy Optimization** — Shi et al., 2025-12。メタエージェントモードがツールコード・プロンプト・設定を自動生成し、ハイブリッドループがノンパラメトリックな経験と RL モジュールを組み合わせます。
- **Sakana Fugu Technical Report** — Tang et al., 2026-06。異なるプロバイダの LLM チーム上でエージェントスキャフォールドを動的に考案するオーケストレータモデル群です。
- **Kernel-Smith: A Unified Recipe for Evolutionary Kernel Optimization** — Du et al., 2026-03。進化型エージェントと、長い進化軌跡をステップ中心の教師信号に変換する事後訓練（*探索プロセス*自体を訓練する）を組み合わせます。ハーネス進化へ転用可能なレシピです。
- **EVOM: Agentic Meta-Evolution of Actor-Critic Architectures for Reinforcement Learning** — Zhang et al., 2026-06。二層構造：内側ループが低忠実度で重みを訓練し、外側の LLM 設計エージェントが実行可能なアーキテクチャプログラムを変異させます。

</details>

### 自動エージェント設計とスキャフォールド書き換え

ハーネス進化が生まれた系譜です。

1. TodoEvolve: Learning to Architect Agent Planning Systems. [[Paper]](https://arxiv.org/abs/2602.07839) `arXiv 2026-02`
1. Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly? [[Paper]](https://arxiv.org/abs/2511.13646) `arXiv 2025-11`
1. EvoX: Meta-Evolution for Automated Discovery. [[Paper]](https://arxiv.org/abs/2602.23413) `arXiv 2026-02`
1. MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution. [[Paper]](https://arxiv.org/abs/2607.05297) `arXiv 2026-07`
1. SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems. [[Paper]](https://arxiv.org/abs/2606.01314) `arXiv 2026-06`
1. Automated Design of Agentic Systems. [[Paper]](https://arxiv.org/abs/2408.08435) `arXiv 2024-08`
1. AFlow: Automating Agentic Workflow Generation. [[Paper]](https://arxiv.org/abs/2410.10762) `arXiv 2024-10`
1. AgentSquare: Automatic LLM Agent Search in Modular Design Space. [[Paper]](https://arxiv.org/abs/2410.06153) `arXiv 2024-10`
1. EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms. [[Paper]](https://arxiv.org/abs/2406.14228) `arXiv 2024-06`
1. Multi-agent Architecture Search via Agentic Supernet. [[Paper]](https://arxiv.org/abs/2502.04180) `arXiv 2025-02`
1. AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement. [[Paper]](https://arxiv.org/abs/2502.00757) `arXiv 2025-02`
1. AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search. [[Paper]](https://arxiv.org/abs/2506.06017) `arXiv 2025-06`
1. EvoAgentX: An Automated Framework for Evolving Agentic Workflows. [[Paper]](https://arxiv.org/abs/2507.03616) `arXiv 2025-07`
1. TextGrad: Automatic "Differentiation" via Text. [[Paper]](https://arxiv.org/abs/2406.07496) `arXiv 2024-06`
1. DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines. [[Paper]](https://arxiv.org/abs/2310.03714) `arXiv 2023-10`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **TodoEvolve: Learning to Architect Agent Planning Systems** — Liu et al., 2026-02。固定の手作り構造に頼るのではなく、プランニング構造を合成・改訂するメタプランニングパラダイムです。
- **Live-SWE-agent: Can Software Engineering Agents Self-Evolve on the Fly?** — Xia et al., 2025-11。最小限の bash のみのスキャフォールドから出発し、実行時に自身のスキャフォールド実装を書き換えます。
- **EvoX: Meta-Evolution for Automated Discovery** — Liu et al., 2026-02。自身の進化プロセスを最適化し、候補解*と*それを生成する探索戦略を共進化させます。
- **MetaSkill-Evolve: Recursive Self-Improvement of LLM Agents via Two-Timescale Meta-Skill Evolution** — Wang et al., 2026-07。各ブランチがタスクスキルとメタスキルを保持し、単一の凍結バックボーン上でタスクスキルは速く、メタスキルは遅く進化します。
- **SkillSmith: Co-Evolving Skills and Tools for Self-Improving Agent Systems** — Wei et al., 2026-06。生態学的効用モデルの下でスキル*と*ツールを共同改変することで、固定ツール層の仮定を打ち破ります。
- **Automated Design of Agentic Systems** — Hu et al., 2024-08。原点となる研究：新しいエージェントシステムをコードでプログラミングして反復するメタエージェントです。ハーネス進化はこのアイデアをランタイムスキャフォールドへ特化させたものです。
- **AFlow: Automating Agentic Workflow Generation** — Zhang et al., 2024-10。コード表現されたエージェントワークフロー上でモンテカルロ木探索を用いてワークフロー空間を探索します。
- **AgentSquare: Automatic LLM Agent Search in Modular Design Space** — Shang et al., 2024-10。モジュール式のエージェント設計空間を定義して探索し、手作業の一回限りのエージェント設計から脱却します。
- **EvoAgent: Towards Automatic Multi-Agent Generation via Evolutionary Algorithms** — Yuan et al., 2024-06。エージェント集団上の進化的探索によって単一エージェントをマルチエージェントシステムへと拡張します。
- **Multi-agent Architecture Search via Agentic Supernet** — Zhang et al., 2025-02。画一的なマルチエージェントパイプラインを、クエリごとにサンプリングされるアーキテクチャ分布に置き換えます。
- **AgentBreeder: Mitigating the AI Safety Risks of Multi-Agent Scaffolds via Self-Improvement** — Rosser & Foerster, 2025-02。後付けではなく明示的な目的として安全性を据えた、マルチエージェントスキャフォールド上の Quality-Diversity 進化です。
- **AgentSwift: Efficient LLM Agent Design via Value-guided Hierarchical Search** — Li et al., 2025-06。エージェントアーキテクチャ探索の評価コストを削減するための価値誘導型階層選択です。
- **EvoAgentX: An Automated Framework for Evolving Agentic Workflows** — Wang et al., 2025-07。マルチエージェントワークフローを進化させるエンドツーエンドのフレームワークです。
- **TextGrad: Automatic "Differentiation" via Text** — Yuksekgonul et al., 2024-06。複合システムを通じて自然言語の勾配を逆伝播させます。ほとんどのハーネス最適化器が実行フィードバックを編集に変換するために用いるメカニズムです。
- **DSPy: Compiling Declarative Language Model Calls into Self-Improving Pipelines** — Khattab et al., 2023-10。LM パイプラインを宣言的モジュールからコンパイルされるプログラムとして再定義します。「スキャフォールドこそが成果物である」という考え方が広く採用された最初期の形態です。

</details>

---

## ハーネスプリミティブ

進化手法が編集対象とするコンポーネント群です。

### エージェントループと制御

1. SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering. [[Paper]](https://arxiv.org/abs/2405.15793) `arXiv 2024-05`
1. Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems. [[Paper]](https://arxiv.org/abs/2604.14228) `arXiv 2026-04`
1. Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned. [[Paper]](https://arxiv.org/abs/2603.05344) `arXiv 2026-03`
1. AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents. [[Paper]](https://arxiv.org/abs/2605.13357) `arXiv 2026-05`
1. Harness Engineering as Categorical Architecture. [[Paper]](https://arxiv.org/abs/2605.12239) `arXiv 2026-05`
1. It's Not the Size: Harness Design Determines Operational Stability in Small Language Models. [[Paper]](https://arxiv.org/abs/2605.12129) `arXiv 2026-05`
1. Recursive Language Models. [[Paper]](https://arxiv.org/abs/2512.24601) `arXiv 2025-12`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering** — Yang et al., 2024-05。生のモデル能力ではなくエージェント–コンピュータインターフェースがソフトウェア工学の性能を左右することを示した古典的実証です。
- **Dive into Claude Code: The Design Space of Today's and Future AI Agent Systems** — Liu et al., 2026-04。本番エージェントのアーキテクチャをリバースエンジニアリングして独立したオープンソースシステムと比較し、外部からは通常見えない設計判断を記録しています。
- **Building Effective AI Coding Agents for the Terminal: Scaffolding, Harness, Context Engineering, and Lessons Learned** — Bui, 2026-03。ターミナルネイティブなハーネス設計の実践記録：先行構築（eager-construction）スキャフォールド、複合マルチモデルルーティング、そして実行時ではなくツールスキーマを通じて制約を強制するスキーマフィルタ付きプランニングサブエージェント。
- **AI Harness Engineering: A Runtime Substrate for Foundation-Model Software Agents** — Zhong et al., 2026-05。エージェントの不安定さの主因はランタイム基盤の欠如にあると論じ、具体的な基盤を規定しています。
- **Harness Engineering as Categorical Architecture** — Banu, 2026-05。プロンプト・ツール・メモリ・オーケストレーションロジックとしてのハーネスの形式的扱いであり、実証中心の系譜では稀有な論文です。
- **It's Not the Size: Harness Design Determines Operational Stability in Small Language Models** — Cho, 2026-05。2–3B モデルにおいてハーネスエンジニアリングの水準が運用安定性にどう影響するかの実験。能力スケーリングによる説明に対する有用な反証材料です。
- **Recursive Language Models** — Zhang et al., 2025-12。モデルが任意長のプロンプトを再帰的に分解・委譲して処理できるようにし、分解ポリシーそのものをハーネスにします。

</details>

### コンテキスト配信と圧縮

1. ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization. [[Paper]](https://arxiv.org/abs/2509.13313) `arXiv 2025-09`
1. AgentFold: Long-Horizon Web Agents with Proactive Context Management. [[Paper]](https://arxiv.org/abs/2510.24699) `arXiv 2025-10`
1. Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2510.12635) `arXiv 2025-10`
1. HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model. [[Paper]](https://arxiv.org/abs/2408.09559) `arXiv 2024-08`
1. Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction. [[Paper]](https://arxiv.org/abs/2608.11242) `arXiv 2026-08`
1. Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents. [[Paper]](https://arxiv.org/abs/2606.22528) `arXiv 2026-06`
1. Context as an Environment: Programmatic Context Management for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2608.21690) `arXiv 2026-08`
1. CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents. [[Paper]](https://arxiv.org/abs/2607.05378) `arXiv 2026-07`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **ReSum: Unlocking Long-Horizon Search Intelligence via Context Summarization** — Wu et al., 2025-09。Web エージェントの中心的対立（有界コンテキスト下での無界探索）を名指しし、再起動されたコンテキストへの定期的な要約で対処します。
- **AgentFold: Long-Horizon Web Agents with Proactive Context Management** — Ye et al., 2025-10。追記専用の ReAct ログではなく、コンテキスト管理を明示的なエージェントアクションとし、エージェント自身が何を折り畳むかを決定します。
- **Memory as Action: Autonomous Context Curation for Long-Horizon Agentic Tasks** — Zhang et al., 2025-10。ワーキングメモリの増大に伴うアテンションの希薄化を動機として、ハーネス強制ポリシーからモデル制御アクションへと同様に移行します。
- **HiAgent: Hierarchical Working Memory Management for Solving Long-Horizon Agent Tasks with Large Language Model** — Hu et al., 2024-08。全履歴プロンプティングをサブゴール単位のワーキングメモリに置き換えた、圧縮問題の初期かつ広く引用される定式化です。
- **Lost in Compaction: Evaluating Side-Constraint Loss under Context Compaction** — Wang et al., 2026-08。圧縮によって静かに脱落するユーザー指示のクラス（何気なく述べられ二度と再浮上しない制約）を特定しています。圧縮がエージェントに検知できない形で損失を伴うことを最も明快に示しています。
- **Governance Decay: How Context Compaction Silently Erases Safety Constraints in Long-Horizon LLM Agents** — Chen, 2026-06。同じ失敗モードを安全性側から捉えた論文：圧縮が観測可能なシグナルなしにガバナンス制約を消去します。圧縮するハーネスを進化させる人は両方を読むべきです。
- **Context as an Environment: Programmatic Context Management for Long-Horizon Agents** — Lin et al., 2026-08。要約による損失のあるビューではなく、コンテキストウィンドウをプログラム可能な環境としてエージェントに与えることで圧縮を置き換えるべきだと論じます。
- **CompactionRL: Reinforcement Learning with Context Compaction for Long-Horizon Agents** — Li et al., 2026-07。圧縮を固定の前処理ステップとして扱うのではなく、圧縮*下で*訓練することで、ポリシーが実際に直面する情報損失の下で動作するよう学習します。

</details>

### メモリと状態

1. Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory. [[Paper]](https://arxiv.org/abs/2504.19413) `arXiv 2025-04`
1. MemEvolve: Meta-Evolution of Agent Memory Systems. [[Paper]](https://arxiv.org/abs/2512.18746) `arXiv 2025-12`
1. MemoHarness: Agent Harnesses That Learn from Experience. [[Paper]](https://arxiv.org/abs/2607.14159) `arXiv 2026-07`
1. EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning. [[Paper]](https://arxiv.org/abs/2601.02163) `arXiv 2026-01`
1. MemoBrain: Executive Memory as an Agentic Brain for Reasoning. [[Paper]](https://arxiv.org/abs/2601.08079) `arXiv 2026-01`
1. General Agentic Memory Via Deep Research. [[Paper]](https://arxiv.org/abs/2511.18423) `arXiv 2025-11`
1. Memory in the Age of AI Agents. [[Paper]](https://arxiv.org/abs/2512.13564) `arXiv 2025-12`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Mem0: Building Production-Ready AI Agents with Scalable Long-Term Memory** — Chhikara et al., 2025-04。本番志向の長期メモリレイヤーであり、ハーネス研究でメモリベースラインとして最も頻繁に用いられます。
- **MemEvolve: Meta-Evolution of Agent Memory Systems** — Zhang et al., 2025-12。手作業で設計するのではなくメモリシステム自体を進化させます。ハーネス進化のメモリ版であり、他コンポーネント向けに同様の議論を構成する際のテンプレートになります。
- **MemoHarness: Agent Harnesses That Learn from Experience** — Huang et al., 2026-07。コンテキスト、ツール、オーケストレーション、メモリ、出力処理にわたり、経験から学習する層としてハーネスを扱います。
- **EverMemOS: A Self-Organizing Memory Operating System for Structured Long-Horizon Reasoning** — Hu et al., 2026-01。メモリを自己組織化構造を持つオペレーティングシステムとして扱い、単一コンテキストウィンドウ内ではなく長期対話にわたる一貫性を目指します。
- **MemoBrain: Executive Memory as an Agentic Brain for Reasoning** — Qian et al., 2026-01。実行時メモリをワーキングコンテキストから分離し、限られたワーキングメモリを圧迫する推論トレースや一時的ツール成果物の蓄積に対処します。
- **General Agentic Memory Via Deep Research** — Yan et al., 2025-11。静的な事前構築メモリは深刻な情報損失を被ると論じ、メモリ構築そのものをエージェント的研究プロセスへと変えます。
- **Memory in the Age of AI Agents** — Hu et al., 2025-12。エージェントメモリのサーベイであり、エピソード記憶／意味記憶／手続き記憶の枠組みにおける標準的な引用文献です。

</details>

### ツールインターフェース

1. Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives. [[Paper]](https://arxiv.org/abs/2609.01736) `arXiv 2026-09`
1. ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs. [[Paper]](https://arxiv.org/abs/2307.16789) `arXiv 2023-07`
1. ToolRL: Reward is All Tool Learning Needs. [[Paper]](https://arxiv.org/abs/2504.13958) `arXiv 2025-04`
1. Acting Less is Reasoning More! Teaching Model to Act Efficiently. [[Paper]](https://arxiv.org/abs/2504.14870) `arXiv 2025-04`
1. DeepAgent: A General Reasoning Agent with Scalable Toolsets. [[Paper]](https://arxiv.org/abs/2510.21618) `arXiv 2025-10`
1. Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward. [[Paper]](https://arxiv.org/abs/2602.12430) `arXiv 2026-02`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Harness Engineering in LLM Tool Use via Agent-Native Reusable Tool Primitives** — Jin et al., 2026-09。ハーネスのツールインターフェース側をループの副産物ではなく独立した設計サーフェスとして扱います。
- **ToolLLM: Facilitating Large Language Models to Master 16000+ Real-world APIs** — Qin et al., 2023-07。大規模な実 API コレクションへとツール使用訓練を拡張した研究であり、「数千のツール」がツール選択ハーネスの設計制約となった理由です。
- **ToolRL: Reward is All Tool Learning Needs** — Qian et al., 2025-04。教師ありファインチューニングが失敗する未知・複雑なツール使用設定に対して、強化学習が汎化することを示しています。
- **Acting Less is Reasoning More! Teaching Model to Act Efficiently** — Wang et al., 2025-04。ツール統合推論におけるツール呼び出しの経済性を標的としており、ハーネスコストへの直接的なレバーとなります。*（シード文献リストでは「OTC: Optimal Tool Calls」として記載、arXiv レコードのタイトルは上記の通り。）*
- **DeepAgent: A General Reasoning Agent with Scalable Toolsets** — Li et al., 2025-10。選択を扱いやすく保ったままツールセットをスケールさせ、ハーネスが多数のツールを公開した際に繰り返し生じるボトルネックに対処します。
- **Agent Skills for Large Language Models: Architecture, Acquisition, Security, and the Path Forward** — Xu & Yan, 2026-02。スキルをプロンプトの断片ではなく、独自のアーキテクチャと脅威モデルを持つデプロイ可能な成果物クラスとして扱います。

</details>

### スキル（Skills）

1. SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills. [[Paper]](https://arxiv.org/abs/2504.07079) `arXiv 2025-04`
1. SoK: Agentic Skills — Beyond Tool Use in LLM Agents. [[Paper]](https://arxiv.org/abs/2602.20867) `arXiv 2026-02`
1. Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale. [[Paper]](https://arxiv.org/abs/2603.02176) `arXiv 2026-03`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents. [[Paper]](https://arxiv.org/abs/2608.12851) `arXiv 2026-08`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **SkillWeaver: Web Agents can Self-Improve by Discovering and Honing Skills** — Zheng et al., 2025-04。発見された再利用可能スキルによる自己改善であり、後のハーネス進化研究が明示的な編集アクションへと引き上げるメカニズムです。
- **SoK: Agentic Skills — Beyond Tool Use in LLM Agents** — Jiang et al., 2026-02。スキル研究の体系化（SoK）であり、ハーネスコンポーネントとしてのスキルの最良の入門文献です。
- **Organizing, Orchestrating, and Benchmarking Agent Skills at Ecosystem Scale** — Li et al., 2026-03。スキルが増殖した後に起こる課題（少数のスキルではなくエコシステムをどう整理・ルーティング・ベンチマークするか）を扱います。
- **Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents** — Mao et al., 2026-08。トリガー入力が消えた後に危険な成功例が再利用可能なポリシーへと定着してしまう、自己改善ループ由来の安全性劣化を記録しています。スキル進化を実装する人が最初に読むべき失敗モードです。

</details>

### オーケストレーションとサブエージェント

1. AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration. [[Paper]](https://arxiv.org/abs/2602.03786) `arXiv 2026-02`
1. ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems. [[Paper]](https://arxiv.org/abs/2602.01848) `arXiv 2026-02`
1. Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks. [[Paper]](https://arxiv.org/abs/2604.11753) `arXiv 2026-04`
1. Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution. [[Paper]](https://arxiv.org/abs/2509.25301) `arXiv 2025-09`
1. HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search. [[Paper]](https://arxiv.org/abs/2507.02652) `arXiv 2025-07`
1. Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks. [[Paper]](https://arxiv.org/abs/2503.09572) `arXiv 2025-03`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **AOrchestra: Automating Sub-Agent Creation for Agentic Orchestration** — Ruan et al., 2026-02。委譲先リストを事前に固定するのではなく、サブエージェントの作成を自動化します。
- **ROMA: Recursive Open Meta-Agent Framework for Long-Horizon Multi-Agent Systems** — Alzu'bi et al., 2026-02。深い階層での逐次オーケストレーションの脆さをフレームワーク設計に起因させ、再帰的分解へと置き換えます。
- **Agentic Aggregation for Parallel Scaling of Long-Horizon Agentic Tasks** — Lee et al., 2026-04。並列ロールアウトをどのように集約するかを研究し、集約ポリシー自体をハーネスの一部として扱います。
- **Flash-Searcher: Fast and Effective Web Agents via DAG-Based Parallel Execution** — Qin et al., 2025-09。逐次ツール呼び出しを DAG スケジュールによる並列実行へ置き換えた、プロンプティングではなくループの構造的変更です。
- **HiRA: A Hierarchical Reasoning Framework for Decoupled Planning and Execution in Deep Search** — Jin et al., 2025-07。段階間の外部メモリストアを用いてプランニングと実行を分離します。
- **Plan-and-Act: Improving Planning of Agents for Long-Horizon Tasks** — Erdogan et al., 2025-03。ハーネスをプランナとエグゼキュータに分割し、層ごとに異なるモデルサイズ・ツールアクセス・推論バジェットへと独立して特化できるようにします。

</details>

---

## アーキテクチャと実証研究

ハーネスに実際に何が含まれており、システム間で何が異なるのか。

1. Architectural Design Decisions in AI Agent Harnesses. [[Paper]](https://arxiv.org/abs/2604.18071) `arXiv 2026-04`
1. OAgents: An Empirical Study of Building Effective Agents. [[Paper]](https://arxiv.org/abs/2506.15741) `arXiv 2025-06`
1. Toward Efficient Agents: Memory, Tool learning, and Planning. [[Paper]](https://arxiv.org/abs/2601.14192) `arXiv 2026-01`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Architectural Design Decisions in AI Agent Harnesses** — Wei, 2026-04。70 の公開エージェントシステムを 5 つの反復的次元（サブエージェントアーキテクチャ、コンテキスト管理、ツールシステム、安全機構、オーケストレーション）にわたってソースコードから調査し、5 つのアーキテクチャパターンを統合しています。ハーネス設計を比較するための最良のリファレンスクラスです。
- **OAgents: An Empirical Study of Building Effective Agents** — Zhu et al., 2025-06。現在のエージェント研究には標準化と厳密さが欠けていると論じ、統制された比較の下でコアコンポーネントを再構築しています。良すぎるように見えるハーネスアブレーションと並べて読むべき研究です。
- **Toward Efficient Agents: Memory, Tool learning, and Planning** — Yang et al., 2026-01。3 つのコンポーネントを効率の観点から概観します。まさに精度に触れずにハーネス進化が最も頻繁に改善する軸です。

</details>

---
## ベンチマークと評価

### 変数としてのハーネス

モデルを固定し、ハーネスを変化させるベンチマーク群です。

1. Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows. [[Paper]](https://arxiv.org/abs/2605.27922) `arXiv 2026-05`
1. Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation. [[Paper]](https://arxiv.org/abs/2510.11977) `arXiv 2025-10`
1. The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation. [[Paper]](https://arxiv.org/abs/2607.22585) `arXiv 2026-07`
1. Same Model, Different Harness: Different Coding-Agent Results. [[Paper]](https://arxiv.org/abs/2608.26218) `arXiv 2026-08`
1. The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean. [[Paper]](https://arxiv.org/abs/2609.09218) `arXiv 2026-09`
1. Agent psychometrics: Task-level performance prediction in agentic coding benchmarks. [[Paper]](https://arxiv.org/abs/2604.00594) `arXiv 2026-04`
1. SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints. [[Paper]](https://arxiv.org/abs/2509.09853) `arXiv 2025-09`
1. Failure as a Process: An Anatomy of CLI Coding Agent Trajectories. [[Paper]](https://arxiv.org/abs/2607.09510) `arXiv 2026-07`
1. DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds. [[Paper]](https://arxiv.org/abs/2608.06113) `arXiv 2026-08`
1. Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses. [[Paper]](https://arxiv.org/abs/2609.05736) `arXiv 2026-09`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Harness-Bench: Measuring Harness Effects across Models in Realistic Agent Workflows** — Yao et al., 2026-05。各ハーネス固有の実行挙動を保持したまま、共通の環境とバジェットの下で代表的なハーネス構成 × 複数のモデルバックエンドにわたって実行される 106 のサンドボックス化されたオラクル検証可能タスクからなる診断ベンチマークです。5,194 軌跡にわたり、モデル–ハーネスの組み合わせによって完了率・プロセス品質・効率・失敗挙動が大きく変動することを見出し、エージェント能力はベースモデル単独に帰属させるのではなく構成レベルで報告されるべきだと論じています。また、もっともらしい推論がツールフィードバックや検証可能な出力コントラクトから乖離する *execution-alignment failures* も命名しています。
- **Holistic Agent Leaderboard: The Missing Infrastructure for AI Agent Evaluation** — Kapoor et al., 2025-10。数百台の VM 上で並列実行をオーケストレーションする標準化評価ハーネスであり、9 モデル × 9 ベンチマークにわたる 21,730 ロールアウト（約 40,000 ドル）で検証され、25 億トークンのログを公開しています。モデル・スキャフォールド・ベンチマークを統合的に扱う三次元分析は、スキャフォールド統制比較のリファレンス実装です。注目すべき否定的知見：より高い推論努力（reasoning effort）は過半数の実行で精度を低下させました。
- **The Scaffold Effect in Coding Agents: Harness Choice as a Hidden Variable in Coding-Agent Evaluation** — Vats & Golev, 2026-07。Terminal-Bench Pro サブセット上の 2 モデル × 3 オープンハーネスで、解決タスクあたりのトークン数に大きなばらつきがあり、モデル特性ではなくスキャフォールド特性である再現可能な失敗フィンガープリントを発見しています。
- **Same Model, Different Harness: Different Coding-Agent Results** — Lewis, 2026-08。単一変数のハーネスアブレーション：処置群はコンテキストが埋まるにつれて古いツール結果を機械的に短縮し、停滞した作業に応答します。狭いウィンドウ（169 の SWE-bench Verified タスク、20,480 トークンコンテキスト）では、タスクあたりの平均 fail-to-pass 率が 28% から 49% に、完全解決数が 43 から 72 に上昇し、凍結した処置は再調整なしでさらに 3 モデルへ転移しました。広いウィンドウの比較では両群が接近しており、実在するが条件付きの効果を示すクリーンな例です。モデルとハーネスはテスト対象のソルバーとして一体で扱うべきだと結論づけています。
- **The Double Measurement Confound in Agent Benchmarks: De-Scaffolding, Ground-Truth Scoring, and Reliability Beyond the Mean** — Zhang et al., 2026-09。スキャフォールド平均された平均スコアは二重に交絡していると論じ、平均を超えた信頼性報告を伴う脱スキャフォールド採点を提案しています。
- **Agent psychometrics: Task-level performance prediction in agentic coding benchmarks** — Ge et al., 2026-04。エージェント能力を加法的なモデル成分とスキャフォールド成分に分解し、未知のモデル–スキャフォールド対の予測を可能にする項目反応理論の拡張です。
- **SWE-Effi: Re-Evaluating Software AI Agent System Effectiveness Under Resource Constraints** — Fan et al., 2025-09。コストおよび API 呼び出し回数で正規化した比較により、強いモデル向けに調整されたスキャフォールドが弱いモデルではリソースを浪費することを示しています。
- **Failure as a Process: An Anatomy of CLI Coding Agent Trajectories** — Zhao et al., 2026-07。Terminal-Bench 上の 7 モデル × 3 スキャフォールドから得られた 1,794 のアノテーション付き軌跡に基づく、スキャフォールド依存の失敗タクソノミーです。
- **DCAS: Decoupling CLI Agent Scaffolding to Internalize Planning across Scaffolds** — Thangarajah et al., 2026-08。API トラフィックを傍受して任意の CLI スキャフォールドと任意のバックエンドを組み合わせ、スキャフォールド過学習を直接定量化します。
- **Beyond Prompts: Measuring and Optimizing LLM Tool-Agent Harnesses** — Zhao et al., 2026-09。固定モデル下におけるツールエージェントのハーネスレベル調整ノブの測定と最適化です。

</details>

### ハーネスエンジニアリング能力

ハーネスエンジニアとしての*モデル*を測定するベンチマーク：そもそもハーネスを作成・進化させられるのか、またどの程度うまくできるのかを測ります。これによりハーネスエンジニアリングは職人技ではなく採点可能な能力となります。

1. HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness? [[Paper]](https://arxiv.org/abs/2609.01437) `arXiv 2026-09`
1. HarnessOpt-Bench: Evaluating LLMs at Harness Optimization. [[Paper]](https://arxiv.org/abs/2608.06301) `arXiv 2026-08`
1. Evo-Bench: Can Language Models Improve Agent Harness? [[Paper]](https://arxiv.org/abs/2608.09096) `arXiv 2026-08`
1. EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness? [[Paper]](https://arxiv.org/abs/2609.04280) `arXiv 2026-09`
1. LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering. [[Paper]](https://arxiv.org/abs/2608.28281) `arXiv 2026-08`
1. LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation. [[Paper]](https://arxiv.org/abs/2608.00267) `arXiv 2026-08`
1. SEAGym: An Evaluation Environment for Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2606.17546) `arXiv 2026-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **HarnessDev: Can LLMs Create and Evolve Their Own Agent Harness?** — Wu et al., 2026-09。評価単位をタスク出力から*実行可能インフラ*へと移し、2 段階で構成されます：最小のシードと少数事例から完全な実行システムを構築する Creation と、下流の実行フィードバックを用いて自身のハーネスを反復改訂する Evolution です。6 つの作成 LLM、4 ドメイン、計 2,207 インスタンスの 5 つの下流ベンチマークにわたり、能力（ホールドアウトタスク成功率）と効率（実行トークンコスト）で採点されます。生成されたハーネスはコードおよび検索・調査では成熟した人手によるリファレンスに大きく後れを取る一方、ライティングと ML 実験では同等以上となり、進化による向上は不安定で、ホールドアウトタスクへの転移は部分的であり、ハーネスを実行するモデルに強く依存します。
- **HarnessOpt-Bench: Evaluating LLMs at Harness Optimization** — Ursekar et al., 2026-08。最適化器モデルがシードハーネス、段階的フィードバック、固定のターゲット評価バジェットを受け取り、編集して最終候補を指名する、高価で確率的な評価下におけるハーネス最適化タスク初の共通プロトコルです。
- **Evo-Bench: Can Language Models Improve Agent Harness?** — Huang et al., 2026-08。Search、Office、General ドメインにおいて、ハーネス誘導型のタスク構築を用いてハーネス向上をベースモデル強度から分離しタスク固有の過学習を防ぐ、*内在的*ハーネス進化能力初のベンチマークです。
- **EVOHARNESSBENCH: Can Your Agents Keep Pace with an Evolving Harness?** — Ke et al., 2026-09。非定常性をタスクストリームではなく*ハーネス*側に置く、エージェント向け標準的継続学習ベンチマークの逆転設計です。ツール・スキル・エージェントにわたって拡張する 17 の多段階ハーネスストリーム（802 タスク、520 ツール、42 スキル、62 エージェント）から構築され、デプロイ設定と自己進化適応設定が分離されています。3 つの持続的ギャップを報告：ハーネス拡張のみで既解決タスクが劣化する（*ハーネス誘発忘却*）、適応の向上が段階や能力軸間で一貫しない、保持と適応が互いに引き合う。
- **LoopArena: Benchmarking Models as Runtime Controllers for Loop Engineering** — Wang et al., 2026-08。モデルをエージェントループのランタイムコントローラとして扱い、その役割でベンチマークします。
- **LoopsBench: From Harness Engineering to Loop Engineering in Coding Agent Evaluation** — Li et al., 2026-08。継続的開発におけるコーディングエージェント向けに、ハーネスエンジニアリングの上位の評価単位として「ループエンジニアリング」を提案します。
- **SEAGym: An Evaluation Environment for Self-Evolving LLM Agents** — Zheng et al., 2026-06。ほとんどのハーネス進化論文に欠けている、検証・分布内・分布外転移を分離した評価プロトコルです。

</details>

### エージェントタスクベンチマーク

ハーネス論文が結果を報告する基盤ベンチマーク群です。

1. Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces. [[Paper]](https://arxiv.org/abs/2601.11868) `arXiv 2026-01`
1. xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations. [[Paper]](https://arxiv.org/abs/2506.13651) `arXiv 2025-06`
1. AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios. [[Paper]](https://arxiv.org/abs/2601.20613) `arXiv 2026-01`
1. DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents. [[Paper]](https://arxiv.org/abs/2601.20975) `arXiv 2026-01`
1. BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent. [[Paper]](https://arxiv.org/abs/2508.06600) `arXiv 2025-08`
1. OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows. [[Paper]](https://arxiv.org/abs/2508.09124) `arXiv 2025-08`
1. OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation. [[Paper]](https://arxiv.org/abs/2407.19056) `arXiv 2024-07`
1. DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints. [[Paper]](https://arxiv.org/abs/2601.18137) `arXiv 2026-01`
1. WebWalker: Benchmarking LLMs in Web Traversal. [[Paper]](https://arxiv.org/abs/2501.07572) `arXiv 2025-01`
1. PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR. [[Paper]](https://arxiv.org/abs/2601.18207) `arXiv 2026-01`
1. TaskCraft: Automated Generation of Agentic Tasks. [[Paper]](https://arxiv.org/abs/2506.10055) `arXiv 2025-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Terminal-Bench: Benchmarking Agents on Hard, Realistic Tasks in Command Line Interfaces** — Merrill et al., 2026-01。ターミナルタスクであり、固定バックボーン下でのハーネス研究における最も一般的な比較対象です。
- **xbench: Tracking Agents Productivity Scaling with Profession-Aligned Real-World Evaluations** — Chen et al., 2025-06。ベンチマーク飽和ではなく生産性スケーリングを追跡するために構築された職能整合型評価です。
- **AgentIF-OneDay: A Task-level Instruction-Following Benchmark for General AI Agents in Daily Scenarios** — Chen et al., 2026-01。より長期の日常シナリオにおけるタスクレベルの指示追従ベンチマークです。
- **DeepSearchQA: Bridging the Comprehensiveness Gap for Deep Research Agents** — Gupta et al., 2026-01。単一回答の検索ではなく網羅性を標的とした、17 分野にわたる 900 プロンプトの多段階情報探索ベンチマークです。
- **BrowseComp-Plus: A More Fair and Transparent Evaluation Benchmark of Deep-Research Agent** — Chen et al., 2025-08。検索コーパスを統制することでブラウジング評価の透明性と公平性の問題を解消します。
- **OdysseyBench: Evaluating LLM Agents on Long-Horizon Complex Office Application Workflows** — Wang et al., 2025-08。複数アプリケーションにまたがる長期オフィスワークフローです。
- **OfficeBench: Benchmarking Language Agents across Multiple Applications for Office Automation** — Wang et al., 2024-07。OdysseyBench が拡張した初期のマルチアプリケーションオフィスベンチマークです。
- **DeepPlanning: Benchmarking Long-Horizon Agentic Planning with Verifiable Constraints** — Zhang et al., 2026-01。ステップ単位の正しさではなく、まさにハーネスの質が表れる大域的制約付き最適化（時間とバジェット）をテストします。
- **WebWalker: Benchmarking LLMs in Web Traversal** — Wu et al., 2025-01。検索の幅ではなく走査の深さを測り、浅い RAG が到達できない領域を切り出します。
- **PaperSearchQA: Learning to Search and Reason over Scientific Papers with RLVR** — Burgess et al., 2026-01。最終回答だけでなく探索プロセス自体を検証可能報酬 RL で監督する科学文献検索です。
- **TaskCraft: Automated Generation of Agentic Tasks** — Shi et al., 2025-06。不足しがちな多段階ツール使用データに対処する、エージェント評価向けタスク自動生成です。

</details>

---

## エビデンスと批判的検証

ハーネス進化が本当に機能するかを検証する論文群です。

1. Rethinking the Evaluation of Harness Evolution for Agents. [[Paper]](https://arxiv.org/abs/2607.12227) `arXiv 2026-07`
1. Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2605.30621) `arXiv 2026-05`
1. Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents. [[Paper]](https://arxiv.org/abs/2609.02889) `arXiv 2026-09`
1. Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0. [[Paper]](https://arxiv.org/abs/2607.14004) `arXiv 2026-07`
1. Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits. [[Paper]](https://arxiv.org/abs/2609.08175) `arXiv 2026-09`
1. Practice Makes Unsafe: Skill Misevolution in Self-Improving LLM Agents — Mao et al., 2026-08。[スキル（Skills）](#skills)に全文掲載。あらゆる自己改善ループの安全性側の失敗モードです。


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Rethinking the Evaluation of Harness Evolution for Agents** — Wang et al., 2026-07。**主要な懐疑的カウンターウェイト。** 2 つの議論を提示します：ハーネス進化自体が反復探索であるため、揃えたフィードバック・推論バジェットの下で単純なタスクレベル探索ベースラインと比較すべきであること、そして探索と最終評価が同じベンチマークを共有しているため報告された向上がそのタスクセットへの過学習リスクを孕むことです。Terminal-Bench 2.1 上で GPT-5.4 と Claude Opus 4.6 を用いテスト時スケーリングおよび発見ベースラインと比較したところ、ハーネス進化はそれらを一貫して上回らず、ホールドアウトタスクへの汎化も限定的でした。本セクションで最も重要な論文です。
- **Harness Updating Is Not Harness Benefit: Disentangling Evolution Capabilities in Self-Evolving LLM Agents** — Lin et al., 2026-05。Harness *Update* 能力と Harness *Benefit* 能力を分離し、両者が実証的に非結合であることを示し、利益ゲートのない多くの自動更新が静かに性能を劣化させることを明らかにしています。AHE および Adaptive-Auto-Harness の結果を直接的に限定づけます。
- **Where Does Harness-Optimization Value Live? Localized Gains and the Budget-Splitting Trap in Self-Evolving LLM Agents** — Nguyen et al., 2026-09。向上は局所的であり、段階間で評価バジェットを分割することは罠であると論じる、標準ループに対するバジェット配分面からの批判です。
- **Do Agent Optimizers Compound? A Continual-Learning Evaluation on Terminal-Bench 2.0** — Wang et al., 2026-07。報告された向上の大半は固定ベンチマークに対するワンショット最適化です。連続するラウンドが実際に複利的に累積するかを検証し、再帰的進化の前提に疑問を投げかけます。
- **Safe Harness Self-Evolution: A Theoretical Analysis of Feasibility and Limits** — Cai et al., 2026-09。ハーネス自己進化がいつ実行可能で、どこで証明可能に破綻するかの形式的理論分析です。

</details>

---

## 環境と環境進化

環境はハーネスと共進化します。そうでなければ、ハーネスには改善すべき対象がなくなります。

1. EnvHarness: Awakening Static Worlds for Agent Learning. [[Paper]](https://arxiv.org/abs/2608.19880) `arXiv 2026-08`
1. Environment Evolution for Terminal Agents. [[Paper]](https://arxiv.org/abs/2609.04128) `arXiv 2026-09`
1. EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis. [[Paper]](https://arxiv.org/abs/2601.05808) `arXiv 2026-01`
1. ClawGym: A Scalable Framework for Building Effective Claw Agents. [[Paper]](https://arxiv.org/abs/2604.26904) `arXiv 2026-04`
1. Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents. [[Paper]](https://arxiv.org/abs/2607.08448) `arXiv 2026-07`
1. Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer. [[Paper]](https://arxiv.org/abs/2606.09416) `arXiv 2026-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **EnvHarness: Awakening Static Worlds for Agent Learning** — Huang et al., 2026-08。静的な手作業環境はエージェントの弱点に盲目的でありすぐに陳腐化するため、代わりに環境を適応的にします。
- **Environment Evolution for Terminal Agents** — Fan et al., 2026-09。フロンティアモデルの向上に伴い一から合成した環境が役立たなくなるという根拠から、エージェントと環境を共進化させます。
- **EnvScaler: Scaling Tool-Interactive Environments for LLM Agent via Programmatic Synthesis** — Song et al., 2026-01。同じデータ不足問題の環境側にあたる、ツール対話型サンドボックスのプログラム的合成です。
- **ClawGym: A Scalable Framework for Building Effective Claw Agents** — Bai et al., 2026-04。ローカルファイル、ツール、永続ワークスペース状態上の多段階ワークフロー向けフレームワークであり、検証可能な訓練データ合成と診断評価を備えます。
- **Harness VLA: Steering Frozen VLAs into Reliable Manipulation Primitives via Memory-Guided Agents** — Zhang et al., 2026-07。ハーネスの発想をロボティクスへ展開：VLA が訓練されていないデプロイ時の摂動を標的とし、凍結された視覚-言語-行動モデルを囲むメモリ誘導型エージェント層を構築します。
- **Harness Engineering for Physical AI: Robot Middleware Is the Harness Layer** — Lee et al., 2026-06。身体性システムにおいてはロボットミドルウェア*こそが*ハーネス層であると論じます。ツールループによるハーネス定義に対する有用な反例です。

</details>

---

## 実世界のハーネスとインフラ

1. The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents. [[Paper]](https://arxiv.org/abs/2511.03690) `arXiv 2025-11`
1. Polar: Agentic RL on Any Harness at Scale. [[Paper]](https://arxiv.org/abs/2605.24220) `arXiv 2026-05`
1. Harness Engineering for Agentic AI Coding Tools: An Exploratory Study. [[Paper]](https://arxiv.org/abs/2602.14690) `arXiv 2026-02`
1. Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations. [[Paper]](https://arxiv.org/abs/2609.07360) `arXiv 2026-09`
1. The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities. [[Paper]](https://arxiv.org/abs/2607.05743) `arXiv 2026-07`
1. From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution. [[Paper]](https://arxiv.org/abs/2604.11378) `arXiv 2026-04`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **The OpenHands Software Agent SDK: A Composable and Extensible Foundation for Production Agents** — Wang et al., 2025-11。事実上のオープンなベースラインハーネス（サンドボックス実行、ライフサイクル制御、マルチ LLM ルーティング）であり、ハーネス統制評価で最も頻繁に差し替えられるスキャフォールドです。
- **Polar: Agentic RL on Any Harness at Scale** — Xu et al., 2026-05。任意の実ハーネス上で直接 RL 訓練を行う、デプロイ済みハーネスシステムと事後訓練の架け橋です。
- **Harness Engineering for Agentic AI Coding Tools: An Exploratory Study** — Galster et al., 2026-02。2,853 リポジトリにわたり Claude Code、Copilot、Cursor CLI、Gemini CLI、Codex CLI における 8 つの設定機構（コンテキストファイル、スキル、サブエージェント、コマンド、ルール、設定、フック、MCP）を記録しています。*実践者が実際に使っている編集可能サーフェス*の現時点で最良の地図です。
- **Scanning the Harness: An Empirical Study of Supply-Chain Defects in AI Coding-Agent Configurations** — Kapner et al., 2026-09。8 種類のコーディングエージェント配置にわたりハーネスコンポーネントを検出・型付けし、その中の欠陥を発見する静的解析です。上記文献のセキュリティ側の対となる研究です。
- **The Balkanization of Execution-Security Research for AI Coding Agents: Isolation, Access Control, and Time-of-Check-to-Time-of-Use Vulnerabilities** — Rashidi, 2026-07。本番コーディングエージェントにおける分離、アクセス制御、TOCTOU 脆弱性に関する 39 本の論文の体系化です。
- **From Agent Loops to Structured Graphs:A Scheduler-Theoretic Framework for LLM Agent Execution** — Wei, 2026-04。制御ループそのものを定式化し、実行パターンを統一スケジューラモデルへと写像することで、制御性と表現力のトレードオフを明示化します。

</details>

---

## サーベイ

1. From Question Answering to Task Completion: A Survey on Agent System and Harness Design. [[Paper]](https://arxiv.org/abs/2606.20683) `arXiv 2026-06`
1. Self-Improvements in Modern Agentic Systems: A Survey. [[Paper]](https://arxiv.org/abs/2607.13104) `arXiv 2026-07`
1. Terminal Agents: A Survey of AI Agents in Command-Line Environments. [[Paper]](https://arxiv.org/abs/2608.20485) `arXiv 2026-08`
1. **Memory in the Age of AI Agents** — Hu et al., 2025-12。エージェントメモリのサーベイ。[メモリと状態](#memory--state)に全文掲載。
1. Large Language Model Agent: A Survey on Methodology, Applications and Challenges. [[Paper]](https://arxiv.org/abs/2503.21460) `arXiv 2025-03`
1. Large Language Models for Planning: A Comprehensive and Systematic Survey. [[Paper]](https://arxiv.org/abs/2505.19683) `arXiv 2025-05`
1. Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review. [[Paper]](https://arxiv.org/abs/2506.05364) `arXiv 2025-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **From Question Answering to Task Completion: A Survey on Agent System and Harness Design** — Guo et al., 2026-06。4 つのパラダイム（プロンプトエンジニアリング → ワークフローとコンテキストエンジニアリング → ハーネスエンジニアリング → 共進化を伴うエージェントネイティブ訓練）をたどり、ランタイムを観測・コンテキスト・制御・行動・状態・検証の 6 つの責務に分解しています。
- **Self-Improvements in Modern Agentic Systems: A Survey** — Ren et al., 2026-07。エージェントを基盤モデル＋スキャフォールド（プロンプト、メモリ、ツール、制御ロジック）として捉え、自己改善をパラメータまたはスキャフォールド上の自己誘発的更新オペレータとして定式化します。本リストにとって既存の最もクリーンなタクソノミーであり、自然な姉妹編です。
- **Terminal Agents: A Survey of AI Agents in Command-Line Environments** — Bin et al., 2026-08。ほとんどのハーネス比較が行われる環境である CLI ハーネス設定とそのベンチマークのサーベイです。
- **Large Language Model Agent: A Survey on Methodology, Applications and Challenges** — Luo et al., 2025-03。広範な手法論サーベイであり、エージェントアーキテクチャ全般に関する有用な標準的参考文献です。
- **Large Language Models for Planning: A Comprehensive and Systematic Survey** — Cao et al., 2025-05。ハーネス最適化器によって最も頻繁に編集されるコンポーネントを扱う、プランニング特化のサーベイです。
- **Survey of LLM Agent Communication with MCP: A Software Design Pattern Centric Review** — Sarkar & Sarkar, 2025-06。ハーネスインフラにふさわしい切り口である古典的ソフトウェアデザインパターンを通じて、エージェント–ツール間通信を読み解きます。

</details>

---
## ポジションペーパーと技術ブログ

### 基盤的テキスト

1. My AI Adoption Journey. [[Blog]](https://mitchellh.com/writing/my-ai-adoption-journey) `Blog 2026-02`
1. Harness engineering: leveraging Codex in an agent-first world. [[Blog]](https://openai.com/index/harness-engineering/) `Blog 2026-02`
1. Harness Engineering — first thoughts. [[Blog]](https://martinfowler.com/articles/exploring-gen-ai/harness-engineering-memo.html) `Blog 2026-02`
1. Harness engineering for coding agent users. [[Blog]](https://martinfowler.com/articles/harness-engineering.html) `Blog 2026-04`
1. Agent Harness Engineering. [[Blog]](https://addyosmani.com/blog/agent-harness-engineering/) `Blog 2026-04`
1. Harness Engineering for Self-Improvement. [[Blog]](https://lilianweng.github.io/posts/2026-07-04-harness/) `Blog 2026-07`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **My AI Adoption Journey** — Mitchell Hashimoto, 2026-02。用語の初出です。ステップ 5「Engineer the Harness」では、この実践を「エージェントがミスをするたびに、暗黙のプロンプトあるいはプログラム可能なツールとして、二度と同じミスをしないような仕組みを作り込むこと」と定義しています。研究系譜に数か月先立つ、*実践*としてのハーネス進化の基盤的テキストです。
- **Harness engineering: leveraging Codex in an agent-first world** — Ryan Lopopolo, OpenAI, 2026-02。2026 年の議論の引き金となった記事：手書きコードゼロで大規模コードベースを構築するチームと、それを支えたハーネス実践（信頼できる唯一の情報源としてのリポジトリ、マニュアルではなく索引としての約 100 行の `AGENTS.md`、カスタム lint と構造テストによる機械的なアーキテクチャ強制、エージェントが読めるオブザーバビリティ、ドキュメントの乖離を防ぐバックグラウンドエージェント）を紹介しています。
- **Harness Engineering — first thoughts** — Birgitta Böckeler, 2026-02。OpenAI の投稿から数日後に公開された初期の第三者による読解です。「harness」という語がそのテキスト内で一度しか登場しないことを指摘し、実践をコンテキストエンジニアリング、アーキテクチャ制約、クリーンアップエージェントに分類したうえで、機能検証が欠落している点を批判しています。
- **Harness engineering for coding agent users** — Birgitta Böckeler, Thoughtworks, 2026-04。ハーネスをコードベースのサイバネティックな制御装置（ガバナー）として捉えます：*ガイド*（フィードフォワード）対 *センサー*（フィードバック）、それぞれ *計算的（computational）* または *推論的（inferential）* に分け、保守性、アーキテクチャ適合性、振る舞いにわたって整理します。技術選定基準としての「ハーネス可能性（harnessability）」や、サービステンプレートの後継としての「ハーネステンプレート」を導入しています。
- **Agent Harness Engineering** — Addy Osmani, 2026-04。この立場を最もよく統合した言明：「Agent = Model + Harness. モデルでないなら、あなたはハーネスである」。**ラチェット（ratchet）**（良い `AGENTS.md` の各行は、実際に起きた具体的な不具合に遡れるべきである）を導入し、モデルが向上してもハーネスは縮小するのではなく*再配置（relocate）*されると論じています。ベンチマーク数値は二次引用であるため、数値はエビデンスではなく指針として扱う必要があります。
- **Harness Engineering for Self-Improvement** — Lilian Weng, 2026-07。ハーネスエンジニアリングを再帰的自己改善の伝統（Good 1965, Yudkowsky 2008）に結びつけ、現在自己改善が扱いやすいのはハーネス層であると論じています。設計パターン（ワークフロー自動化、永続メモリとしてのファイルシステム、サブエージェントとバックグラウンドジョブ）、ハーネス層対コア知能の問題、そして 4 つの最適化ルート（コンテキストエンジニアリング、ワークフロー設計、自己改善ハーネス、進化的探索）へと整理し、モデル重みとの統合最適化で締めくくっています。ベンチマーク付録自体も有用な索引です。

</details>

### 実践におけるハーネス進化

1. Improving Deep Agents with harness engineering. [[Blog]](https://www.langchain.com/blog/improving-deep-agents-with-harness-engineering) `Blog 2026-02`
1. Harness design for long-running application development. [[Blog]](https://www.anthropic.com/engineering/harness-design-long-running-apps) `Blog 2026-03`
1. The Anatomy of an Agent Harness. [[Blog]](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) `Blog 2026-03`
1. We removed 80% of our agent's tools. [[Blog]](https://vercel.com/blog/we-removed-80-percent-of-our-agents-tools) `Blog 2025-12`
1. Context Engineering for AI Agents: Lessons from Building Manus. [[Blog]](https://manus.im/blog/Context-Engineering-for-AI-Agents-Lessons-from-Building-Manus) `Blog 2025-07`
1. Ralph Wiggum as a "software engineer". [[Blog]](https://ghuntley.com/ralph/) `Blog 2025-07`
1. Vibe engineering. [[Blog]](https://simonwillison.net/2025/Oct/7/vibe-engineering/) `Blog 2025-10`
1. How StrongDM's AI team build serious software without even looking at the code. [[Blog]](https://simonwillison.net/2026/Feb/7/software-factory/) `Blog 2026-02`
1. Multi-Agents: What's Actually Working. [[Blog]](https://cognition.com/blog/multi-agents-working) `Blog 2026-04`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Improving Deep Agents with harness engineering** — Vivek Trivedy, LangChain, 2026-02。公開されている中で最も強いハーネスのみの結果：モデルを `gpt-5.2-codex` に固定し、プロンプト、ツール、ミドルウェアのみを変更することで、Terminal Bench 2.0 が 52.8% → 63.6% → 66.5% へ向上しました。挙げられている介入には、終了前に検証を強制する完了前チェックリスト、ループ検出ミドルウェア、コンテキスト注入、計画と検証に労力を集中させる「リーズニングサンドイッチ」が含まれます。また、実行トレースをマイニングしてハーネス編集を提案するトレース分析スキル（本番環境におけるハーネス自己改善）についても記述しています。
- **Harness design for long-running application development** — Prithvi Rajasekaran, Anthropic, 2026-03。スプリント契約とブラウザ駆動のユーザーレベル評価を備えたプラナ／ジェネレータ／エバリュエータ型ハーネスです。ハーネス付きバージョンのみがプレイ可能な結果を生成したレトロゲームメーカーや、ブラウザ DAW 上での 124.70 ドルの明細付き実行を報告しています。中心的な主張はこのリストの基盤となるもの：ハーネスコンポーネントはモデルの限界に関する仮定を符号化しており、それらは期限切れになるため、モデルが向上するにつれて興味深いハーネスの空間は縮小するのではなく再配置されます。
- **The Anatomy of an Agent Harness** — Vivek Trivedy, LangChain, 2026-03。分類学的な記事：ファイルシステム、汎用ツールとしての bash、サンドボックス、コンテキスト腐敗（context-rot）緩和策、Ralph ループ、サブエージェントといった各ハーネスコンポーネントを特定のモデル限界から導出します。「if you're not the model, you're the harness」という表現および、モデルが特定のハーネスに結合して事後訓練されているという観察の出典です。
- **We removed 80% of our agent's tools** — Andrew Qu, Vercel, 2025-12。特注の text-to-SQL ツールを、セマンティックレイヤー上の bash＋ファイルシステムアクセスに置き換え、2 つのツールだけを残しました。「ハーネスの単純化はハーネスの精巧化に勝る」という古典的データポイントです。広く引用される数値は二次記事間でばらつきがあるため、方向性を示す参考値として扱ってください。
- **Context Engineering for AI Agents: Lessons from Building Manus** — Yichao Ji, Manus, 2025-07。何度も作り直された本番ハーネスの一次記録であり、著者はこのプロセスを「Stochastic Graduate Descent」と呼んでいます。KV キャッシュヒット率が最も重要な本番メトリクスであると論じ、ツールを削除するのではなくマスクすること、コンテキストとしてのファイルシステム、失敗したアクションをコンテキストに残すことを主張しています。
- **Ralph Wiggum as a "software engineer"** — Geoffrey Huntley, 2025-07。「Ralph ループ」の原点：各反復で新しいコンテキストウィンドウでエージェントを実行し、すべての状態をファイルと git に押し出します。決定性は背圧（backpressure）として機能するコンパイラ、テスト、リンタから生まれると捉えています。後のハーネス研究で最も多く引用されるプリミティブです。
- **Vibe engineering** — Simon Willison, 2025-10。「harness」というラベルに先立ち、実践者側から同じ主張を展開しています：LLM が報いる実践（テストファースト、計画、ドキュメント化、バージョン管理、CI、レビュー文化）こそが、ハーネスが制度化するものそのものです。
- **How StrongDM's AI team build serious software without even looking at the code** — Simon Willison, 2026-02。人間がコードを決して読まずレビューもしないハーネスを記録しています：検証は「テストがグリーン」から確率的シナリオへと移行し、クローンされた API のデジタルツインをテスト基盤とします。ドル建てのハーネス指標と、経済性に対する Willison 自身の懐疑論で注目されます。
- **Multi-Agents: What's Actually Working** — Cognition, 2026-04。マルチエージェント路線へのカウンターウェイト：エージェント数ではなくコンテキストエンジニアリングが信頼性を駆動すると論じ、完全なトレースの共有と、アクションを暗黙の決定を運ぶものとして扱うという 2 つの原則を挙げています。コンテキスト腐敗に起因して、クリーンなコンテキストのレビューエージェントが元のコーダーをレビューで上回った例を報告しています。

</details>

### コンテキストとツールエンジニアリング

1. Building Effective AI Agents. [[Blog]](https://www.anthropic.com/engineering/building-effective-agents) `Blog 2024-12`
1. Effective context engineering for AI agents. [[Blog]](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) `Blog 2025-09`
1. Writing effective tools for AI agents—using AI agents. [[Blog]](https://www.anthropic.com/engineering/writing-tools-for-agents) `Blog 2025-09`
1. Code execution with MCP: building more efficient AI agents. [[Blog]](https://www.anthropic.com/engineering/code-execution-with-mcp) `Blog 2025-11`
1. How we built our multi-agent research system. [[Blog]](https://www.anthropic.com/engineering/multi-agent-research-system) `Blog 2025-06`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Building Effective AI Agents** — Erik Schluntz & Barry Zhang, Anthropic, 2024-12。基盤となる慎重論：最も成功したデプロイメントはフレームワークではなくシンプルで合成可能なパターンを用いており、複雑さは明確に役立つ場合にのみ追加すべきであると説いています。
- **Effective context engineering for AI agents** — Anthropic, 2025-09。「context rot（コンテキスト腐敗）」と「attention budget（アテンション予算）」という語彙の出典であり、後のハーネス研究がコンポーネントとして扱う 3 つの長期手法（圧縮、構造化ノートテイキング、サブエージェントアーキテクチャ）を提示しています。
- **Writing effective tools for AI agents—using AI agents** — Anthropic, 2025-09。ツールインターフェースをハーネスの最もレバレッジの高いサーフェスとして扱い、ホールドアウトセットに対してエージェント自身にツール説明を最適化させることでループを閉じる、初期のハーネス進化ループです。
- **Code execution with MCP: building more efficient AI agents** — Anthropic, 2025-11。MCP サーバーをコンテキストを消費するツール定義ではなく、エージェントがコードから呼び出すディスク上のファイルとして提示します。大きな中間結果を伴うワークフローでトークン使用量が約 150,000 から 2,000 に減少したことを報告しています。
- **How we built our multi-agent research system** — Anthropic, 2025-06。分離されたサブエージェントコンテキストを持つオーケストレータ–ワーカー構成；トークン使用量だけで性能分散の大部分が説明できること、および MCP 説明を書き換えて後続タスクの完了時間を短縮したツールテストエージェント（もう一つの初期ハーネス最適化結果）を報告しています。

</details>

### ポジションペーパー

1. Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime. [[Paper]](https://www.preprints.org/manuscript/202603.1756/v1) `Preprint 2026-03`
1. Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them. [[Paper]](https://zenodo.org/records/21537407) `Preprint 2026-07`


<details>
<summary>読書メモ — 著者・メカニズム・エビデンス</summary>

- **Harness Engineering for Language Agents: The Harness Layer as Control, Agency, and Runtime** — He et al., 2026-03。*（出版社が自動検証をブロックしているため、メタデータはプレプリントランディングページによります。）* 最も形式化された非 arXiv 論文：ハーネスを control、agency、runtime の三つ組として定義し、隠れた実装残余ではなく第一級オブジェクトとして報告すべきだと論じています。ハーネス効果とモデル効果を分離するための報告用成果物 **HarnessCard** を提案しており、[変数としてのハーネス](#the-harness-as-a-variable)における測定問題の非 arXiv 版に相当します。
- **Evidence-Gated Prompt Optimization: Letting Agent Systems Improve Themselves Without Trusting Them** — Aram Faghfouri, 2026-07。自己改善システムに対する強制制約（LLM ジャッジは異なるモデルファミリーから選ぶこと、ホールドアウト受入ゲート、必須リスク報告）を提案し、自己評価型の最適化器が独立オラクルではゼロと測定されるホールドアウト向上を認定してしまう **Goodhart ギャップ**を報告しています。[エビデンスと批判的検証](#evidence--critique)の評価上の懸念に直接関連します。

</details>

---
## 関連 Awesome リスト

- [awesome-harness-engineering](https://github.com/ai-boost/awesome-harness-engineering) — 実践者向け：基礎エッセイ、設計プリミティブ、リファレンス実装、セキュリティ、ハーネス構築用テンプレートを収録。本リストのレイアウトはこのプロジェクトに倣っています。 ![Stars](https://img.shields.io/github/stars/ai-boost/awesome-harness-engineering?style=flat-square&label=★&color=yellow)
- [awesome-agent-harness](https://github.com/RUCAIBox/awesome-agent-harness) — ワークフロー、メモリ、スキルライブラリ、オーケストレーションにわたるハーネス設計をマッピングした RUCAIBox のサーベイ伴走リスト（500 本以上の参考文献を収録）。 ![Stars](https://img.shields.io/github/stars/RUCAIBox/awesome-agent-harness?style=flat-square&label=★&color=yellow)
- [Awesome Code as Agent Harness Papers](https://github.com/YennNing/Awesome-Code-as-Agent-Harness-Papers) — *Code as Agent Harness* サーベイの伴走リスト。インターフェース、メカニズム、スケーリング別に整理されています。 ![Stars](https://img.shields.io/github/stars/YennNing/Awesome-Code-as-Agent-Harness-Papers?style=flat-square&label=★&color=yellow)
- [awesome-rsi](https://github.com/lobehub/awesome-rsi) — モデル、身体性システム、安全性と並び、ハーネスおよびスキャフォールド進化の専用セクションを備えた再帰的自己改善マップ。 ![Stars](https://img.shields.io/github/stars/lobehub/awesome-rsi?style=flat-square&label=★&color=yellow)
- [awesome-agent-evolution](https://github.com/Shiyao-Huang/awesome-agent-evolution) — プロンプト、メモリ、ワークフロー、コード、または重みに対する変更ループとして捉えたエージェント自己進化のエビデンスマップ。 ![Stars](https://img.shields.io/github/stars/Shiyao-Huang/awesome-agent-evolution?style=flat-square&label=★&color=yellow)
- [Awesome-Self-Improving-Agents](https://github.com/FrontisAI/Awesome-Self-Improving-Agents) — 経験の時代におけるエージェント。メタエージェントと進化オーケストレーションのセクションを含みます。 ![Stars](https://img.shields.io/github/stars/FrontisAI/Awesome-Self-Improving-Agents?style=flat-square&label=★&color=yellow)
- [Awesome-Agent-Engineering](https://github.com/ggjy/Awesome-Agent-Engineering) — エージェントシステムおよびハーネス設計に関するサーベイの伴走コレクション。 ![Stars](https://img.shields.io/github/stars/ggjy/Awesome-Agent-Engineering?style=flat-square&label=★&color=yellow)

---

## 貢献

[CONTRIBUTING.md](CONTRIBUTING.md) をご覧ください。

---

## ライセンス

[CC0](LICENSE)
