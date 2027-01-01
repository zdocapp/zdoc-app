<div align="center">
  <h1>✨ Awesome AI for Science (AI4Science) ✨</h1>
  
  <img src="assets/banner.jpg" alt="Awesome AI for Science Banner" width="100%">
  
  <p align="center">
    あらゆる分野で<strong>科学的発見</strong>を加速する、優れた AI ツール・ライブラリ・論文・データセット・フレームワークを厳選したリストです。
  </p>
  
  <!-- Keep these links. Translations will automatically update with the README. -->
  <p align="center">
    <a href="https://zdoc.app/de/ai-boost/awesome-ai-for-science">Deutsch</a> | 
    <a href="https://zdoc.app/en/ai-boost/awesome-ai-for-science">English</a> | 
    <a href="https://zdoc.app/es/ai-boost/awesome-ai-for-science">Español</a> | 
    <a href="https://zdoc.app/fr/ai-boost/awesome-ai-for-science">français</a> | 
    <a href="https://zdoc.app/ja/ai-boost/awesome-ai-for-science">日本語</a> | 
    <a href="https://zdoc.app/ko/ai-boost/awesome-ai-for-science">한국어</a> | 
    <a href="https://zdoc.app/pt/ai-boost/awesome-ai-for-science">Português</a> | 
    <a href="https://zdoc.app/ru/ai-boost/awesome-ai-for-science">Русский</a> | 
    <a href="https://zdoc.app/zh/ai-boost/awesome-ai-for-science">中文</a>
  </p>
  
  <p align="center">
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="https://opensource.org/license/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/stars/ai-boost/awesome-ai-for-science.svg?style=social&label=Star" alt="GitHub stars"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/forks/ai-boost/awesome-ai-for-science.svg?style=social&label=Fork" alt="GitHub forks"></a>
  </p>
</div>

> AI は科学研究を大きく変革しています。創薬や材料設計から気候モデリング、天体物理学まで、その影響は広範囲に及びます。本リポジトリは、研究者が日々の研究に AI を取り入れるための最良のリソースをまとめたものです。

## 📚 目次

- [🧪 研究のための AI ツール](#-ai-tools-for-research)
- [📄 論文→ポスター / スライド / グラフィカルアブストラクト](#-paperposter--slides--graphical-abstract)
- [📊 グラフの理解と生成](#-chart-understanding--generation)
- [🔄 論文からコードへ・再現性](#-paper-to-code--reproducibility)
- [📋 科学文書の処理とパース](#-scientific-documentation--parsing)
- [🧰 研究ワークベンチとプラグイン](#-research-workbench--plugins)
- [🕸 知識抽出と学術ナレッジグラフ](#-knowledge-extraction--scholarly-kgs)
- [🤖 研究エージェントと自律ワークフロー](#-research-agents--autonomous-workflows)
- [🏷 データラベリングとキュレーション](#-data-labeling--curation)
- [⚗ 科学機械学習](#-scientific-machine-learning)
- [📖 論文とレビュー](#-papers--reviews)
- [🔬 分野別の応用](#-domain-specific-applications)
  - [🧬 生物学と医学](#-biology--medicine)
  - [⚛ 化学と材料](#-chemistry--materials)  
  - [🌌 物理学と天文学](#-physics--astronomy)
  - [🌍 地球・気候科学](#-earth--climate-science)
  - [🌾 農業と生態学](#-agriculture--ecology)
  - [🧠 社会科学](#-social-sciences)
  - [🏗 工学と建築環境](#-engineering--built-environment)
- [🤖 科学のための基盤モデル](#-foundation-models-for-science)
- [📈 データセットとベンチマーク](#-datasets--benchmarks)
- [💻 計算フレームワーク](#-computing-frameworks)
- [🎓 教育リソース](#-educational-resources)
- [🏛 研究コミュニティ](#-research-communities)
- [📚 関連する Awesome リスト](#-related-awesome-lists)

---
## 🧪 研究のための AI ツール

### 文献・知識管理
- [Semantic Scholar](https://www.semanticscholar.org/) - AI による学術検索（Allen AI）
- [arXiv](https://arxiv.org/) - 電子プレプリントとポストプリントのオープンアクセスリポジトリ
- [OpenAlex](https://openalex.org/) - 学術論文と著者のオープンカタログ
- [CORE](https://core.ac.uk/) - オープンアクセス研究論文のアグリゲーター
- [Connected Papers](https://www.connectedpapers.com/) - 引用ネットワークと意味的類似性を通じて、学術論文の探索と関連研究の発見を支援する AI ベースの可視化グラフ
- [PaSa (ByteDance)](https://github.com/bytedance/pasa) - 大規模言語モデルを活用した高度な論文検索エージェントです。検索ツールの呼び出し、論文の読解、参考文献の選定を自律的に行い、複雑な学術的問いに対して網羅的で正確な結果を返します（1.5K+ スター、Apache 2.0、2024）
- [paper-search-mcp](https://github.com/openags/paper-search-mcp) - 複数のオープンソース（arXiv、PubMed、bioRxiv、Semantic Scholar、OpenAlex、CORE、Europe PMC など）から学術論文を検索・ダウンロードするための MCP サーバー、CLI、エージェントスキルです。重複排除された LLM フレンドリーな統一検索と、オープンアクセス優先のダウンロードフォールバック連鎖を備えています（OpenAGS、1.9K+ スター、MIT License、2025）
- [Academic Paper Search](https://github.com/wp-a/nature-academic-search) - Codex、Claude Code、DeepSeek の各エージェント向けのマルチソース文献検索スキル兼 MCP サーバーです。CrossRef、PubMed、arXiv、OpenAlex、Europe PMC を横断して検索し、重複排除、MeSH 対応、引用検証、監査可能な参考文献のエクスポートを提供します（371+ スター、MIT License、2026）
- [SixSentences](https://github.com/SixSentences/sixsentences) - 文献検索、重複排除、スクリーニング、データ分析、原稿執筆を 1 つのプロジェクトにまとめ、来歴を検証できるセルフホスト型の研究ワークスペースです。ブールクエリは SQL にコンパイルされ、バージョン管理されたローカルの Parquet スナップショットに対してオフラインで実行されるため、同じ検索を再実行すると常に同じレコード集合が得られます（Apache-2.0、2026）
- [Lacuna Research MCP](https://github.com/tiptreesystems/lacuna-research-mcp) - Lacuna 向けの読み取り専用 MCP サーバーです。Lacuna は約 230 万件の ML・AI 論文を著者、研究領域、25,000 件以上の生成された研究仮説と結び付けた無料の知識グラフです。ホスト版エンドポイントはアカウントも API キーも不要です（Tiptree Systems、MIT License、2026）
- [Scholar Feed MCP](https://github.com/YGao2005/scholar-feed-mcp) - 60 万件以上の CS/AI 論文コーパスを、双方向の引用グラフ追跡、セクション単位の全文読解、意味埋め込み、BibTeX エクスポート付きで検索できる MCP サーバーです。npx でローカル実行するか、無料の匿名枠があるホスト版エンドポイントを利用できます（YGao2005、14+ スター、MIT License、2026）
- [SummarizePaper](https://github.com/summarizepaper/summarizepaper) - arXiv、bioRxiv、medRxiv の論文を要約するオープンソースサイトです。論文への Q&A、分野別の日次アラート、参考文献のチェック機能を備えています（317+ スター、MIT License、2023）
- [Paper Radar](https://github.com/Eliot5566/JEV-Paper-Radar) - 新着の arXiv、bioRxiv/medRxiv、PubMed 論文を、平易な言葉で書かれた研究関心に照らして採点し、毎日ランキング形式の読書リストを HTML/CSV/JSON エクスポートと RSS フィード付きで公開します。Claude スキルと、CLEF TAR 2019 の 12 件の Cochrane レビューで評価したシステマティックレビュー用スクリーニングモードも含みます（47+ スター、MIT License、2026）
- [Knovum](https://github.com/madebyzan/knovum) - ノート、PDF、録音をまとめて管理できるローカルファーストの研究ワークスペース。回答では正確なページ・段落・タイムスタンプを引用し、ソースが編集されると引用が古い（stale）状態としてマークされます（MIT License、2026）
- [paper-research](https://github.com/justluan1/paper-research) - 依存関係ゼロの Python 3.10+ 標準ライブラリ製 CLI と SKILL.md ワークフローで、実際の論文探索（arXiv、OpenAlex、Crossref、OpenReview、Europe PMC）、1〜3 ホップの引用スノーボーリング、撤回検出、検証済みの 7 列ギャップマッピングレポート、BibTeX/RIS/CSV/PRISMA 2020 エクスポートを提供します。決定的なドラフト引用チェックと CI 上の 96 件のオフライン単体テストも備えます（3+ スター、MIT License、2026）

### データ分析と可視化
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 自然言語による対話型データ分析
- [DeepAnalyze](https://github.com/ruc-datalab/DeepAnalyze) - 自律的なデータサイエンスのための初のエージェント型 LLM で、データからアナリスト水準のレポートまでをエンドツーエンドで処理します
- [AutoViz](https://github.com/AutoViML/AutoViz) - 最小限のコードで行う自動データ可視化
- [Origin MCP](https://github.com/Ge-Shun/origin-mcp) - COM 自動化を介して Windows 上のライセンス版 Origin/OriginPro を AI アシスタントから操作できるローカル MCP サーバー：測定不確かさ列を用いた重み付きカーブフィッティング、論文誌幅でのプロット書き出し、再現可能な図表反復のための編集可能な Origin プロジェクト保持に対応（192+ スター、MIT License、活発にメンテナンス中、2026）
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 標準化されたチャート仕様を通じた安全なテキスト可視化

### データラベリングとアノテーション
- [Label Studio](https://github.com/heartexlabs/label-studio) - 多種多様なデータに対応するラベリング・アノテーションツール
- [Snorkel](https://github.com/snorkel-team/snorkel) - プログラムによるデータラベリングと弱教師あり学習

### 研究ワークベンチとプラグイン
- [Claude Scientific Skills](https://github.com/K-Dense-AI/claude-scientific-skills) - バイオインフォマティクス、ケモインフォマティクス、臨床研究、ML、材料科学にわたる、Claude AI 向けの 125 以上の即戦力科学スキルモジュールを集めた包括的なコレクションです
- [GDM Science Skills](https://github.com/google-deepmind/science-skills) - Google DeepMind 公式のエージェント型科学スキル集です。グラウンディングの改善とトークン効率の向上により科学ワークフローを加速し、AlphaGenome、AFDB、UniProt など 30 以上のデータベースとツールの知見を統合しています（2026）
- [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills) - あらゆる AI エージェントを AI Scientist に変えます。科学分野向けのトップ Agent Skills ライブラリで、140 以上の即戦力スキルと、生物学・化学・医学・創薬をカバーする 100 以上の科学データベースを備えています。Cursor、Claude Code、Codex、Antigravity、およびオープンな Agent Skills 標準に対応しています（K-Dense-AI、26K+ スター、2025）
- [SciAgent-Skills](https://github.com/jaechang-hits/SciAgent-Skills) - Claude Code と AI エージェント向けのバイオインフォマティクスおよびライフサイエンス分野の 197 スキルで、BixBench で 92.0% の精度を達成しています。RNA-seq、単一細胞解析、創薬、プロテオミクスなどをカバーし、OmicsHorizon を支えています（195+ スター、2026）
- [Medical Research Skills](https://github.com/aipoch/medical-research-skills) - エビデンス分析、研究プロトコル設計、オミクス・臨床データ解析、学術執筆にわたる 550 以上の医学研究エージェントスキルを厳選したライブラリです。各スキルは MedSkillAudit で審査され、Claude Code、Codex、Open Code、OpenClaw、SKILL.md 対応エージェントで利用できます（AIPOCH、1.2K+ スター、MIT License、2026）
- [bioSkills](https://github.com/GPTomics/bioSkills) - AI コーディングエージェント（Claude Code、OpenAI Codex、Google Gemini、OpenCode、OpenClaw）を、基本的な配列操作から単一細胞 RNA-seq や集団遺伝学といった高度な解析まで、一般的なバイオインフォマティクスのワークフローへ導く SKILLS.md のコレクションです。Bio-Task Bench データセットで評価されています（GPTomics、969+ スター、MIT License、2026）

---

## 📄 論文→ポスター / スライド / グラフィカルアブストラクト

### ポスター生成
- [Paper2Poster](https://github.com/Paper2Poster/Paper2Poster) - Parser-Planner-Painter アーキテクチャを採用したマルチエージェントシステムで、`paper.pdf` を編集可能な `poster.pptx` に変換し、GPT-4o を 87% 少ないトークンで上回ります
- [mPLUG-PaperOwl](https://github.com/X-PLUG/mPLUG-DocOwl) - 科学分野のチャートや図の理解・生成のためのマルチモーダル LLM
- [VASP](https://github.com/WTHH031230/VASP) - 意味・幾何の分離を採用した視覚アンカー型ポスター生成エージェントです。SemParser が PDF から図表をロスレスに抽出し、VisComposer が DOM で検証されたレイアウトを合成します。印刷可能な PDF と編集可能な PPTX を出力し、Claude Code/Codex/Cursor 向けのすぐに使えるエージェントスキルも提供します（ICLR 2027、arXiv 2611.36048、MIT）

### スライド・プレゼンテーション生成
- [Auto-Slides](https://auto-slides.github.io/) - 学術論文を高品質なプレゼンスライドへ変換するマルチエージェント手法で、対話的な修正にも対応します
- [PPTAgent](https://github.com/icip-cas/PPTAgent) - テキストからのスライド生成を超え、PPTEval による多次元評価を備えています（EMNLP 2025）
- [paper2slides](https://github.com/takashiishida/paper2slides) - LLM を使って arXiv 論文を Beamer スライドに変換します
- [PaperToSlides](https://github.com/jxtse/PaperToSlides) - 学術論文（PDF）を自動的にプレゼンテーションスライドへ変換する AI ツールです
- [pdf2slides](https://github.com/ha0ranyu/pdf2slides) - 3 行のコードで PDF ファイルを編集可能なスライドに変換します
- [SlideDeck AI](https://github.com/barun-saha/slide-deck-ai) - ドキュメントやトピックから、生成 AI と協働して PowerPoint プレゼンテーションを作成します
- [AI Multi-Agent Presentation Builder](https://github.com/Azure-Samples/ai-multi-agent-presentation-builder) - Azure Semantic Kernel を用いたマルチエージェント PPT 生成のリファレンス実装です
- [SlideMuse](https://github.com/helloo1568/slidemuse) - 論文・PDF・レポートを視覚的に統一された画像ベースのスライドデッキに変換し、必要に応じてネイティブテキスト・表・グラフと独立して差し替え可能な画像レイヤーを備えたオブジェクト単位で編集可能な PPTX へとオンデマンドで再構築する Codex、Claude Code、WorkBuddy 向けエージェントスキル（325+ スター、MIT ライセンス、2026 年）

### 動画・メディア生成
- [Paper2Video](https://github.com/showlab/Paper2Video) - 科学論文から動画を自動生成するための最初のベンチマークです（NeurIPS 2025）
- [paper2video](https://github.com/mett29/paper2video) - arXiv の研究論文を魅力的なプレゼンテーションや YouTube 向け動画に変換します

### ウェブサイト・インタラクティブコンテンツ生成
- [Paper2All](https://github.com/YuhangChen1/Paper2All) - 論文をインタラクティブなウェブサイト、ポスター、マルチメディアプレゼンテーションに変換する AI パイプラインで、「Let's Make Your Paper Alive!」という理念に基づいています

### 図・イラスト生成
- [PaperBanana](https://github.com/dwzhu-pku/PaperBanana) - AI 科学者向けの学術イラスト自動生成ツールです。VLM と拡散モデルを用いた反復的な改善により、研究論文を出版可能な図へと変換します（PKU & Google Research、6.2K+ スター、2026）
- [Iris](https://github.com/JLSteenwyk/iris) - Claude Code、Codex、Cursor、および70以上の互換クライアント向けの17のオープンソース科学可視化エージェントスキル集（28のローカルPythonスクリプトと14のテストスイートで裏付け）。数値チェック付きのデータ駆動型プロット、グラフィカルアブストラクト、模式図、およびCell/Nature/Scienceパネルのグラフィカルな再設計をカバーし、ジャーナル用プリセット、色覚バリアフリー監査、明示的なレビューと忘却を備えたラボごとの永続的な図表スタイルメモリを搭載 (313+ stars, MIT License, 2026)

### チャート・可視化生成  
*注：チャート理解とコード生成の総合的なツールについては、[📊 グラフの理解と生成](#-chart-understanding--generation) のセクションを参照してください*

---

## 📊 グラフの理解と生成

### Chart-to-Code と再現性
- [ChartCoder (ACL 2025)](https://aclanthology.org/2025.acl-long.363/) - チャートからコードを生成するマルチモーダル LLM で、7B モデルがより大規模なオープンソース MLLM を上回ります
- [ChartAssistant / ChartAst (ACL 2024)](https://github.com/OpenGVLab/ChartAst) - チャートの汎用的な理解と推論のためのモデル
- [Chart-to-Text Datasets](https://github.com/vis-nlp/Chart-to-text) - チャート記述能力を訓練するための大規模チャート要約データセット
- [StructEval (TMLR 2025)](https://github.com/TIGER-AI-Lab/StructEval) - LLM が生成した構造的出力（Matplotlib、Vega、SVG、TikZ、Web UI コード）を、レンダリングベースおよび視覚的整合性のチェックで評価するベンチマークです（[paper](https://openreview.net/forum?id=buDwV7LUA7)、TIGER-AI-Lab）

### 科学的可視化ツール
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 標準化されたチャート仕様を通じた安全なテキスト可視化
- [AutoViz](https://github.com/AutoViML/AutoViz) - 最小限のコードで行う自動データ可視化
- [PlotlyAI](https://plotly.com/ai/) - AI によるデータ可視化とダッシュボード作成
- [Flint (Microsoft)](https://github.com/microsoft/flint-chart) - AI エージェントが、人間が編集できる簡潔な仕様から表現力豊かで洗練されたチャートを作成できるようにする可視化中間言語です。同じ入力から Vega-Lite、ECharts、Chart.js に対応する 30 以上のチャート種別にコンパイルし、エージェント連携用の MCP サーバーも提供します（1.9K+ スター、MIT License、2026）

---
## 🔄 論文からコードへ・再現性

### コード自動生成
- [Paper2Code](https://github.com/going-doer/Paper2Code) - 機械学習論文から実行可能な実装までを自動化するコード生成（4.5K+ スター、2025）
- [Paper2Agent](https://github.com/jmiao24/Paper2Agent) - 研究論文を自動的にインタラクティブな AI エージェントへ変換するマルチエージェントシステムで、MCP サーバーの生成、チュートリアルの自動検出、ベンチマークの抽出を行います（2.2K+ スター、MIT License、2025）
- [AutoP2C](https://arxiv.org/abs/2504.20115) - 学術論文から実行可能なリポジトリを生成する LLM エージェントフレームワーク
- [ResearchCodeAgent](https://arxiv.org/abs/2504.20117) - 研究手法の自動コード化を行うマルチエージェントシステム
- [ToolMaker](https://huggingface.co/papers/2502.11705) - コード付き論文を呼び出し可能なエージェントツールに変換します
- [celsus](https://github.com/0ywfe/celsus) - 自動再現性検証のための LLM ワークフローです。arXiv 論文の LaTeX を読み、報告されたすべての数値を型付き仕様に抽出し、公開データからサンドボックス内で解析を再構築したうえで、平易な言葉で判定（堅牢／部分的一致／失敗／検証不能）を出します。任意の Chat Completions エンドポイントで動作するモデル非依存設計で、既定は Meta Muse（1 回あたり約 35 分、約 1.30 USD、7+ スター、AGPL-3.0、2026）

### 実験自動化
- [BioProBench](https://huggingface.co/datasets/GreatCaptainNemo/BioProBench) - 生物学プロトコルと手順理解に関する LLM の性能を自動評価する包括的ベンチマーク
- [Alhazen](https://chanzuckerberg.github.io/alhazen/) - 科学文書から実験メタデータとプロトコル情報を抽出します
- [Abaqus Agent](https://github.com/Tomsabay/abaqus_agent) - Abaqus FEA 向けのローカルシミュレーション QA、物理ベースの契約回帰、AI 駆動の自動化ワークベンチです。技術仕様を再現可能に解かれたモデルへ変換し、疑わしい回答は出力せず拒否する決定論的な検証ゲートを備えています（29+ スター、AGPL-3.0、2026）

---

## 📋 科学文書の処理とパース

### 高性能な文書処理
- [MinerU (2024/2025)](https://github.com/opendatalab/MinerU) - 12 億パラメータの SOTA マルチモーダル文書パーサーで、GPT-4o を上回り、PDF を LLM に適した Markdown/JSON に変換します
- [MinerU-Diffusion (OpenDataLab, ECCV 2026)](https://github.com/opendatalab/MinerU-Diffusion) - 自己回帰的なデコードをブロック単位の並列拡散デコードに置き換える文書向け拡散 OCR フレームワークで、科学 PDF の高精度なテキスト認識を実現します（613+ スター、MIT License）
- [OpenDataLoader PDF (OpenDataLoader, 2025)](https://github.com/opendataloader-project/opendataloader-pdf) - AI 向けデータのためのオープンソース PDF パーサーで、レイアウト解析と読み順検出を伴って PDF を Markdown/JSON/HTML/Tagged PDF に変換します。決定論的なバウンディングボックスとハイブリッド AI モードにより、抽出ベンチマークで首位を獲得しています（26K+ スター、Apache 2.0）
- [PDF-Extract-Kit (2024)](https://github.com/opendatalab/PDF-Extract-Kit) - レイアウト検出、数式認識、OCR を備えた高品質な PDF コンテンツ抽出の総合ツールキット
- [Docling (IBM, AAAI 2025)](https://research.ibm.com/publications/docling-an-efficient-open-source-toolkit-for-ai-driven-document-conversion) - マルチフォーマット（PDF/DOCX/PPTX/HTML/画像）から構造化データ（Markdown/JSON）へ変換し、レイアウト再構築と表・数式の復元を行います
- [Nougat (Meta AI)](https://github.com/facebookresearch/nougat) - 学術文書のためのニューラル光学的理解で、数式をサポートしつつ科学 PDF を Markdown に変換します
- [olmOCR (AllenAI)](https://github.com/allenai/olmocr) - 学術 PDF を LLM に適したテキストへ高精度かつ構造忠実にリニアライズするツールキットで、科学文献の抽出に最適化されています
- [PaddleOCR 3.0 (2024/2025)](https://github.com/PaddlePaddle/PaddleOCR) - PP-StructureV3 による文書パースを備えた高度な OCR で、精度が 13% 向上し、80 以上の言語に対応します
- [PP-DocLayoutV4](https://github.com/omnidocai/PP-DocLayoutV4) - 公式の PaddlePaddle PP-DocLayoutV4 文書レイアウトモデル（25 クラス、四点ボックス、関係ベースの読み順）をクロスプラットフォーム推論向けに移植したもので、ONNX Runtime（CPU/CUDA/DirectML/MIGraphX）、OpenVINO、または PaddlePaddle 上で Python CLI/API 経由で動作し、並行して Rust クレートと JSON／可視化出力を提供します。470 ページの arXiv および DocLayNet ページにわたり、公式 Paddle Inference の領域を欠落・追加・再分類ゼロで再現し、V100/Xeon 上で PaddleX の PP-DocLayoutV3 ベースラインに対して 1.32x/1.42x のスループットを達成します。PyPI と crates.io で配布されています（2+ スター、Apache-2.0、2026）
- [Unstructured](https://github.com/Unstructured-IO/unstructured) - 複雑な文書を構造化フォーマットへ変換する本番品質の ETL で、オープンソース API を提供します
- [Marker](https://github.com/datalab-to/marker) - 表、数式、コードブロックに特化した高精度な PDF→Markdown/JSON/HTML 変換で、ベンチマーク用スクリプトも同梱しています
- [Chandra OCR 2 (datalab.to, 2026)](https://github.com/datalab-to/chandra) - 画像や PDF をレイアウト忠実な構造化 HTML/Markdown/JSON に変換する現代的な OCR モデルで、複雑な表、手書きメモ、数式、フォーム、90 以上の言語に強みを持ちます。外部の olmOCR ベンチマークで首位となり、pip でインストールできる `chandra-ocr` パッケージとして、ローカルの HuggingFace 推論と vLLM サーバー推論を提供します（datalab.to、Marker の開発チーム、12.5K+ スター、Apache 2.0 コード／OpenRAIL-M モデルライセンス）
- [ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc) - PDF・スキャン文書・Office ファイルをブロック単位のバウンディングボックス出典付きで Markdown・JSON・表へ変換するオープンソース文書パーサー。ローカルのレイアウト/OCR エンジンと差し替え可能なクラウドまたはローカルのビジョンモデルを Python ライブラリ、CLI、MCP サーバー、Reducto 互換 API 経由で組み合わせ、olmOCR-bench で 85.4、ExtractBench 研究論文で 68.4% の値再現率を達成（12+ スター、Apache 2.0、2026 年）
- [InkProof (2026)](https://github.com/nazeeh111/inkproof) - 科学・アーカイブ表向けのローカルファーストな文字起こし検証ツールキットです。フォントアトラスのテンプレート適応とピクセルレベルの反事実チェックを用いて OCR の読み取り結果を元ページのピクセルと照合・監査し、PP-OCRv6 と Tesseract が同じ誤った値で一致してしまう小数点の欠落といった共通の認識エラーを検出します。ローカルのレビューワークベンチ、Python API、CLI、および再現可能な歴史文書ベンチマークケースを同梱しています（Apache 2.0）
- [S2ORC doc2json (AllenAI)](https://github.com/allenai/s2orc-doc2json) - 数百万件の論文を対象に、PDF/LaTeX/JATS を標準化 JSON へ大規模にパースします
- [GROBID](https://github.com/kermitt2/grobid) - 科学文書から構造化メタデータを抽出する機械学習ソフトウェア
- [Science-Parse / SPv2 (AllenAI)](https://github.com/allenai/science-parse) - 科学論文を構造化フィールド（タイトル／著者／セクション／参考文献）にパースします

### 本番パイプラインとデータ準備
- [IBM Data Prep Kit: PDF→Parquet](https://ibm.github.io/data-prep-kit/transforms/language/pdf2parquet/) - 最適化構成を備えた、科学文書の大規模取り込みパイプライン
- [Mozilla document-to-markdown](https://github.com/mozilla-ai/document-to-markdown) - 迅速なプロトタイピング向けの UI/CLI デモを備えた Docling ベースのパース

### 図表の抽出
- [PDFFigures2](https://github.com/allenai/pdffigures2) - 科学 PDF から図、表、キャプション、セクション見出しを抽出します
- [TableBank](https://github.com/doc-analysis/TableBank) - 事前学習済みモデルを伴う、表の検出と認識のための大規模データセット

### 科学テキスト処理と NLP
- [scispacy (AllenAI)](https://github.com/allenai/scispacy) - 科学・生物医学文書向けの完全な spaCy パイプラインとモデルで、固有表現認識、略語解決、UMLS リンクによる科学文献のテキストマイニングを可能にします（1.9K+ スター、Apache 2.0）

### 科学文献の RAG と分析
- [PaperFold](https://github.com/chenxiachan/paperfold) - 概要から逐語的な抜粋まで 5 段階のセマンティックズームを備えた arXiv リーダーで、AI 要約と段落単位でリンクされた回答を提供します。論文、Web ページ、ファイル、AI の回答を構造化された詳細レベルに折り畳みます（781+ スター、Apache 2.0、2026）
- [PaperQA2](https://github.com/future-house/paper-qa) - 引用の裏付け、エージェント型 RAG、矛盾検出を備えた科学 PDF 向けの高精度 RAG
- [OpenScholar](https://github.com/AkariAsai/OpenScholar) - 4500 万件の論文から科学文献を統合する検索拡張 LM で、専門家水準の引用精度を達成し、ScholarQABench で GPT-4o を 5% 上回ります（Nature 2026、UW & Ai2）
- [Valsci](https://github.com/bricee98/Valsci) - 科学的主張の検証と文献調査のためのセルフホスト型ツールで、Semantic Scholar 検索、計量書誌学的評価、LLM によるエビデンス統合を組み合わせ、大規模な検証ワークフローを実現します
- [paper-reviewer](https://github.com/deep-diver/paper-reviewer) - arXiv 論文から包括的なレビューを生成し、ブログ記事に変換します
- [STORM](https://github.com/stanford-oval/storm) - 多角的な質問、Web 検索、引用に裏付けられたレポート生成を通じて、Wikipedia 風の長文リサーチ記事をゼロから統合する LLM エージェントシステムです。人間と LLM の協働知識作業のための Co-STORM 拡張も備えています（Stanford OVAL、NAACL 2024 & EMNLP 2024）

---

## 🧰 研究ワークベンチとプラグイン

### インタラクティブな研究環境
- [BrainPilot](https://github.com/NeuroAIHub/BrainPilot) - 脳科学研究向けのオープンソース・マルチエージェント研究プラットフォームです。統括する PI エージェントが、文献レビュー、研究デザイン、コーディング、データ解析、執筆、監査の各専門エージェントを指揮し、モデルプロバイダーの設定、拡張可能なスキルとツール、人間による監督、検査可能な Graph of Trace を備えます。セルフホスト可能で、ホスト型クラウドも選択できます（NeuroAIHub、1.1K+ スター、AGPL-3.0、2026）
- [Jupyter AI (JupyterLab Extension)](https://github.com/jupyterlab/jupyter-ai) - `%%ai` マジックとサイドバーチャットアシスタントを備えた公式 Jupyter 拡張で、複数のモデルプロバイダーとローカル推論を接続します
- [Notebook Intelligence (NBI)](https://github.com/notebook-intelligence/notebook-intelligence) - 任意の LLM プロバイダーに対応したエージェントモードを備える JupyterLab 用 AI コーディングアシスタント（2025+）
- [Google Colab AI Features](https://colab.research.google.com/) - データサイエンスや研究用ノートブック向けの組み込み AI 支援
- [OpenAI4S](https://github.com/PKU-YuanGroup/OpenAI4S) - Claude Science を再現した、科学研究エージェントとワークベンチのオープンソース融合体です。JSON によるツール制御を永続的な Python/R のコード・アズ・アクション・カーネルに接続し、604 の科学スキル、MCP コネクタ、サンドボックス内のローカル実行、複数 LLM プロバイダー対応により、エンドツーエンドの科学ワークフローを実現します（PKU–YuanKong Intelligence、377+ スター、MIT License、2026）
- [OpenBioMed](https://github.com/PharMolix/OpenBioMed) - 生物医学 AI のためのオープンソースプラットフォームで、マルチモーダル基盤モデル（BioMedGPT、PharmolixFM、LangCell）をエージェント型ワークフローと 45 以上の Claude Code スキルで結び付け、創薬、タンパク質工学、単一細胞オミクス解析を支援します（PharMolix & Tsinghua AIR、1K+ スター、2023-2026）
- [AutoR](https://github.com/AutoX-AI-Labs/AutoR) - 人間中心のリサーチ OS で、ターミナルファーストのハーネスとローカルブラウザスタジオを備えます。9 段階のワークフロー、人間による承認ゲート、レジューム／ロールバック制御、出版指向の原稿パッケージングにより、研究作業を再現可能な成果物ベースの実行へと変換します（1K+ スター、2026）
- [Dr. Claw (EMNLP 2026 System Demonstration)](https://github.com/OpenLAIR/dr-claw) - 文献レビュー、アイデア創出、実験、学術執筆、研究成果物の作成に対応する、完全ローカルの AI 研究ワークスペース（OpenLAIR、1.2K+ スター、2026）
- [ScholarAIO](https://github.com/ZimoLiao/scholaraio) - エージェント非依存の研究インフラで、深い PDF パース、ハイブリッドな意味検索／キーワード検索、引用グラフ解析、トピック探索、学術執筆ワークフローを備えた構造化された学術ワークスペースを AI エージェントに提供します。Claude Code、Codex、Cursor、Cline、AgentSkills.io とネイティブに連携します（530+ スター、MIT License、2026）
- [BioMCP](https://github.com/genomoncology/biomcp) - PubMed/Europe PMC による文献検索、遺伝子／変異／薬剤／疾患／パスウェイ／タンパク質を軸としたエンティティピボット、ローカルな研究分析、Claude Code/Codex 連携を統合した生物医学向け MCP サーバーで、エージェント型の生物医学研究を支援します（531+ スター、MIT License、2025-2026）
- [MATLAB Agentic Toolkit](https://github.com/matlab/matlab-agentic-toolkit) - MATLAB MCP Server と厳選されたスキルを通じて AI エージェントを MATLAB に接続する MathWorks 公式ツールキットです。慣用的なコード生成、テスト、エラー診断を備えた信頼性の高いエンジニアリング／サイエンスのワークフローを Claude Code、GitHub Copilot、OpenAI Codex、Gemini CLI で実現します（686+ スター、BSD-3-Clause、2026）
- [BioNeMo Agent Toolkit (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-agent-toolkit) - NVIDIA の BioNeMo スキルにより、あらゆる AI エージェントをライフサイエンスの専門家に変え、創薬、タンパク質工学、生体分子設計のエージェント型ワークフローを可能にします（329+ スター、Apache 2.0 / CC-BY-4.0、2026）
- [open-science](https://github.com/ai4s-research/open-science) - 科学者向けのローカルかつオープンソースの AI ワークベンチで、Claude Science のオープンな代替です（本リストのメンテナーである ai4s-research による、TypeScript、MIT、2026）
- [OpenScience (Synthetic Sciences)](https://github.com/synthetic-sciences/openscience) - 科学研究のためのオープンソース AI ワークベンチで、文献レビュー、仮説生成、コード作成、実験実行、データベース照会、レポート生成という研究サイクル全体を自動化します。290 以上のスキル、専門研究エージェント、ブラウザベースのワークスペースを備えています（1453+ スター、Apache 2.0、2026）
- [Claude Scholar](https://github.com/Galaxy-Dawn/claude-scholar) - 学術研究とソフトウェア開発のための半自動リサーチアシスタントで、アイデア創出、コーディング、実験、執筆、出版にわたり Claude Code、Codex CLI、Kimi Code CLI、OpenCode を支援します（Galaxy-Dawn、4.5K+ スター、MIT License、2026）
- [K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok) - ローカルで動作する無料・オープンソースのデスクトップ AI リサーチアシスタントで、自然言語の依頼を実際のデータ解析、文献検索、図の生成、原稿レビューへと変換します。149 の科学スキル、326 のワークフローテンプレート、ゲノミクス・プロテオミクス・創薬・材料科学の 229 のデータベースに加え、リビングラボノート、60 以上の科学ファイルプレビュー、LaTeX 編集を備えています（K-Dense-AI、908+ スター、MIT License、2026）
- [Science Superpowers (K-Dense-AI)](https://github.com/K-Dense-AI/science-superpowers) - AI 研究エージェント向けの組み合わせ可能な計算科学メソッドスキルで、事前登録、再現可能なワークスペース、p-hacking や HARKing を防ぐレッドチームレビューを重視しています。第三者依存がなく、任意のエージェントハーネスと POSIX シェルで動作します（281+ スター、MIT License、2026）
- [Wisp Science](https://github.com/xuzhougeng/wisp-science) - Python/R、MCP バイオインフォマティクスツール、SSH/WSL/GPU 実行環境、OpenAI/Anthropic モデルを用いた科学計算のための、ローカルファーストなオープンソース・デスクトップ AI 研究ワークベンチ（857+ スター、2026）
- [Academic Research Skills (ARS)](https://github.com/Imbad0202/academic-research-skills) - 深い調査と論文執筆から多角的なピアレビュー、改訂、最終化まで、学術パイプライン全体をカバーする大規模な Claude Code スキル群です。マルチエージェントチーム、PRISMA 準拠のシステマティックレビュー、文体キャリブレーション、主張単位の引用検証、インテグリティゲート、ヒューマン・イン・ザ・ループの安全装置を備えています（38K+ スター、CC BY-NC 4.0、2026）
- [Qinyan Academic Skills](https://github.com/LeonChaoX/qinyan-academic-skills) - 文献調査から学術執筆、助成金申請、バイオインフォマティクス、創薬、臨床研究、機械学習、データ解析まで、学術研究全体をカバーする 182 の導入可能な AI エージェントスキルを集めた多言語の厳選ライブラリ（779+ スター、MIT License、2026）
- [Research Agent Skills](https://github.com/KalarisLabs/research-agent-skills) - 研究ライフサイクル全体（文献レビュー、仮説、実験設計、データ解析、論文執筆、引用検証、ピアレビュー）を対象とした 280 以上のオープンソース・エージェントスキルで、Claude Code、Codex、Cursor、Gemini CLI、あらゆる Agent Skills ハーネスで利用できます（KalarisLabs、70+ スター、2026）
- [SkillOpt (Microsoft, 2026)](https://github.com/microsoft/SkillOpt) - エージェントのスキル文書を凍結 LLM のための学習可能なパラメータとして扱い、採点付きロールアウトとホールドアウト検証ゲートによって再利用可能な自然言語スキルを反復改善するテキスト空間オプティマイザです。夜間の自己進化のための SkillOpt-Sleep を含み、Claude Code、Codex、Copilot、直接チャット型ハーネスでの精度を向上させます。科学エージェントのスキルワークフローを進化させるメタツールです（15.5K+ スター、MIT License、PyPI）
- [Open Science (AIPOCH)](https://github.com/aipoch/open-science) - 再現可能な科学的発見のための、オープンソースでローカル、モデル非依存の AI 研究ワークベンチです。Python/R ノートブックの実行、Web 検索、科学データコネクタの呼び出し、検査可能なレポート・表・図の生成を、セルフホスト型のデスクトップワークスペースで行えます（1.5K+ スター、Apache 2.0、2026）
- [OmicsClaw](https://github.com/TianGzlab/OmicsClaw) - マルチオミクス解析のためのローカルで対話型の AI 研究パートナーで、CLI、デスクトップアプリ、95 以上の再現可能なスキルを備えます。生データはローカルに保たれ、自然言語の依頼は Python/R/CLI ツールへルーティングされます。永続メモリ、自律的な解析経路、複数手法のコンセンサスワークフローも備えています（TianGzlab、155+ スター、Apache 2.0、2026）
- [MedgeClaw](https://github.com/xjtulyc/MedgeClaw) - 生物医学向けのオープンソース AI リサーチアシスタントで、チャットから RNA-seq、創薬、臨床解析などを実行できます。OpenClaw と Claude Code を基盤に、140 の K-Dense 科学スキル、リアルタイムダッシュボード、RStudio/JupyterLab 連携を備えています（xjtulyc、669+ スター、2026）
- [Orkas](https://github.com/Orkas-AI/Orkas) - オープンソース（MIT）のローカル・デスクトップ AI ワークフォースで、Commander が目標をタスクに分解し、16 の組み込み専門エージェントに加えて Claude Code、Codex、OpenCode などのエージェント CLI を統括します。プロジェクト、スケジュール自動化、コネクタ、無料の macOS/Windows アプリを備えています（9K+ スター、2026）
- [ScienceDiscovery (openJiuwen)](https://github.com/openJiuwen-ai/sciencediscovery) - オープンソースかつローカルファーストのオールインワン AI 研究ワークスペース。エージェントが文献を読み、コードを書いて実行し、エンドツーエンドの来歴管理のもとで実験を行います。科学向け MCP コネクタが API 設定なしで論文やデータセットを取得し、PDB ファイルのドロップで Mol* による対話型 3D 構造ビューが開き、自己進化（RSI）アーティファクト調整がホールドアウト検証とロールバック付きでプログラムやパラメータを自動最適化し、あらゆる主張をそれを生み出した実行・データセット・コードまで遡ることができます — サンドボックス化された Python/R/shell 実行とユーザー端末上に保持されるモデルキーを備えています（openJiuwen、325+ stars、Apache 2.0、2026）
- [AutoSci (PKU-DAIR, arXiv 2026)](https://github.com/PKU-DAIR/AutoSci) - 単一の永続的な研究空間で科学ライフサイクル全体をカバーするメモリ中心のオープンソース研究エージェント。読んだ論文、試したアイデア、実行した実験、執筆した草稿をすべて構造化ローカル Markdown Wiki とスキル群（SciMem/SciFlow/SciDAG/SciEvolve）でプロジェクト横断的に保持し、研究が競合する方向へどう分岐しなぜ勝者パスが選ばれたかを可視化する Research Tree を備えます。文献検索・精読、アイデア創出、実験設計、自前の研究室サーバーや Slurm クラスタでの実行（Claude Code/Codex/Kimi Code/Antigravity の自身のサブスクリプションを利用可能）、結果分析、図表作成、論文執筆、リバッタルまでを一貫カバー（PKU-DAIR、1.7K+ スター、MIT License、2026）

### 文献管理プラグイン
- [llm-for-zotero](https://github.com/yilewang/llm-for-zotero) - Zotero に深く統合された研究エージェントシステムで、エージェントモード、スキル、複数のモデルバックエンド（OpenAI 互換、Claude Code、WebChat、Codex）、MinerU による PDF パースを備え、文献 Q&A、要約、図の検証、情報源の比較を行えます（1.3K+ スター、2026）
- [PapersGPT for Zotero](https://github.com/papersgpt/papersgpt-for-zotero) - Zotero 内で複数 PDF の対話、検索、引用を商用モデルまたはローカルモデル（Ollama）で行え、MCP サポートも備えています
- [Zotero-GPT (MuiseDestiny)](https://github.com/MuiseDestiny/zotero-gpt) - Zotero 内で直接文書 Q&A と要約を行う定番のオープンソースプラグイン
- [Better BibTeX for Zotero](https://retorque.re/zotero-better-bibtex/) - 引用キーの高度な管理と LaTeX 連携

### 科学執筆とコラボレーション
- [Notion AI](https://www.notion.so/product/ai) - AI による研究ノートと知識管理
- [Obsidian Smart Connections](https://github.com/brianpetro/obsidian-smart-connections) - AI によるノートの関連付けと研究グラフのナビゲーション
- [Research Rabbit](https://www.researchrabbit.ai/) - AI による文献発見と研究ネットワークのマッピング
- [SciWrite](https://github.com/labarba/sciwrite) - スタンフォード大学の講座 *Writing in the Sciences* から抽出した、AI 支援による科学原稿の改訂エージェントスキルです。明瞭さ、語り口、構成、一貫性、整合性について 5 段階の編集パスを順に適用します（2026）
- [PaperSpine](https://github.com/WUBING2023/PaperSpine) - Claude Code、Codex、OpenClaw、Hermes CLI 向けの動機駆動型学術執筆システムで、優れた論文から学び、エビデンスを意識した中心的論証の設計図を作成し、改訂マトリクスと LaTeX セーフな監査を用いて原稿を改訂します（4.9K+ スター、MIT License、2026）
- [Claude Prism](https://github.com/delibae/claude-prism) - Claude を基盤としたオフラインファーストの科学執筆環境で、LaTeX、Python、100 以上の科学スキルを、ローカル実行、Zotero 連携、プライバシー重視の設計と組み合わせています（2026）
- [ScholarCopilot (COLM 2025)](https://github.com/TIGER-AI-Lab/ScholarCopilot) - 検索と生成を同時に学習するオープンな（Qwen2.5-7B）学術執筆支援システムで、50 万件の論文コーパスから正確な引用を取得して挿入する `[RET]` トークンの出力を学習し、ワンクリックの BibTeX も提供します。オープンなデータ、モデル重み、HuggingFace のライブデモとともに公開されています（TIGER-AI-Lab、253+ スター、MIT License、2025）

---

## 🕸 知識抽出と学術ナレッジグラフ

### ナレッジグラフの構築
- [iText2KG](https://github.com/AuvaLab/itext2kg) - LLM を用いた増分的なナレッジグラフ構築で、エンティティ抽出と Neo4j による可視化を含みます
- [GraphGen](https://github.com/open-sciencelab/GraphGen) - LLM ファインチューニングのためのナレッジグラフ駆動型の合成データ生成で、科学的 QA（GPQA-Diamond）や数学的推論（AIME）で強い成果を上げています
- [KoPA](https://github.com/zjukg/KoPA) - LLM とナレッジグラフを統合するための構造認識型プレフィックス適応（ACM MM 2024）
- [Scholarly KGQA](https://arxiv.org/abs/2311.09841) - 学術ナレッジグラフに対する LLM ベースの質問応答（ArXiv 論文）
- [SciAtlas](https://github.com/zjunlp/SciAtlas) - 文献に基づく自動科学研究のための大規模ナレッジグラフと pip でインストールできるクライアントです。論文、著者、機関、掲載誌・会議、キーワード、引用、そして医学・社会科学・工学・計算機科学・材料科学などにわたる 4 階層の研究タクソノミーを関連付けます（ZJU NLP、arXiv 2026、136+ スター、MIT License）

### ナレッジグラフのリソース
- [Awesome-LLM-KG](https://github.com/RManLuo/Awesome-LLM-KG) - LLM とナレッジグラフを結び付ける研究を集めた包括的なコレクション

---
## 🤖 研究エージェントと自律ワークフロー

### 自律研究システム（2023-2025 年のブレークスルー）
- [FunSearch (DeepMind, Nature 2023)](https://github.com/google-deepmind/funsearch) - LLM と進化的探索を組み合わせることで、新規かつ検証可能な科学的発見を実現した最初のシステムです。組合せ論の未解決問題（cap set problem）を解き、より高速な行列積アルゴリズムを発見しました
- [AlphaTensor (DeepMind, Nature 2022)](https://github.com/google-deepmind/alphatensor) - テンソル分解ゲームを通じて、証明可能に正しく高速な行列積アルゴリズムを発見する強化学習エージェントです。4x4 行列に対する 47 回乗算アルゴリズム（1969 年の Strassen の 49 回を改善）を発見し、14,236 件以上の非等価な分解と GPU ベンチマークスクリプトを公開しました（Google DeepMind、2.9K+ スター、Apache 2.0）
- [AlphaDev (DeepMind, Nature 2023)](https://github.com/google-deepmind/alphadev) - アルゴリズムの発見を一人用ゲームに変換し、基礎アルゴリズムをゼロから発見する深層強化学習エージェントです。短い系列で最大 70% 高速な証明可能に正しい新しいソートルーチンと、改良されたハッシュアルゴリズムを発見しました。AlphaDev のソートルーチンは、数百万人の開発者が使う C++ 標準ライブラリ LLVM libc++ に採用されています（Google DeepMind、公式コード、740+ スター、Apache 2.0）
- [AlphaEvolve (Google DeepMind, 2025)](https://github.com/google-deepmind/alphaevolve) - 科学的・アルゴリズム的発見のために LLM と自動評価を組み合わせる DeepMind の進化的コーディングエージェントの公式最小実装です。AlphaEvolve が発見した行列積指数の新しい上界（有理数演算で厳密に検証）、15 の未解決数学問題（cap set、円充填、Erdős 最小重なり、Heilbronn、kissing number）の検証用 Colab 付き解、および行列積テンソルのランク分解とともに公開されています（90+ スター、Apache 2.0、2026）
- [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) - AlphaEvolve の進化的コーディングエージェントのパラダイムをオープンソースで実装したもので、LLM が反復的な進化を通じてアルゴリズムを自律的に発見・最適化できるようにします。DeepMind の画期的な行列積発見の背後にあるアプローチを再現しています（6.2K+ スター、2025）
- [Darwin Gödel Machine (Sakana AI)](https://github.com/jennyzzt/dgm) - 自身のコードベースを反復的に書き換え、各変異をコーディングベンチマーク（SWE-bench、Polyglot）で実証的に検証する、開かれた自己改善エージェントです。エージェントが自己改善能力を高めていく開かれた進化を示し、多様な専門家の集団へと分岐します（arXiv 2505.22954、2.3K+ スター、Apache 2.0、2025）
- [SkyDiscover](https://github.com/skydiscover-ai/skydiscover) - AI 駆動の科学的・アルゴリズム的発見のためのモジュール式フレームワークで、200 以上の最適化タスクにわたって発見アルゴリズムを実装・実行・公平に比較する統一インターフェースを提供します。AdaEvolve と EvoX という適応型／進化型アルゴリズムを導入し、OpenEvolve、GEPA、Harbor 形式のベンチマークをネイティブにサポートします（skydiscover-ai、568+ スター、Apache 2.0、2026）
- [EvoMaster (SJTU SAI, arXiv 2026)](https://github.com/sjtu-sai-agents/EvoMaster) - 大規模なエージェント型科学のための基盤的な自動研究エージェントフレームワークです。モジュール式のエージェント構築、実行レベルの自己進化、複数の SciMaster ドメインエージェント（ML-Master、X-Master、Browse-Master）を提供し、OpenAI Frontier Science Benchmark を含む権威あるベンチマークで汎用エージェントを上回ります（206+ スター、Apache 2.0、2026）
- [Virtual Lab (Stanford Zou Group, Nature 2025)](https://github.com/zou-group/virtual-lab) - 人間の研究者がチーム会議や個別会議を通じて LLM エージェントのチームと協働して科学研究を行う AI-人間協調研究プラットフォームです。新しい SARS-CoV-2 ナノボディを設計し、湿式実験で検証したことで実証されています
- [AI Co-Scientist (Google DeepMind, Nature Medicine 2026)](https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/) - 科学者とともに研究仮説を生成・レビュー・ランク付け・進化させるマルチエージェント AI 研究パートナーで、生物医学などの領域で実験的検証を伴っています（2026）
- [Hyra (Tencent Hunyuan, 2026)](https://hy.tencent.com/research/hyra) - AI4Science、数学、工学における自律的なオープンエンドの発見のための混元研究エージェントです。自己相関定数、Erdős 問題、PARP1 ドッキング、量子ビットルーティング、記録的な充填問題について再現可能な解法アーティファクトを公開しています（[Hyra-results](https://github.com/Tencent-Hunyuan/Hyra-results)、112+ スター、Apache 2.0）
- [The AI Scientist (SakanaAI)](https://github.com/SakanaAI/AI-Scientist) - 完全自律型のオープンエンドな科学発見システムの最初のもので、公式実装を提供します。仮説→実験→執筆→査読シミュレーション（13.8K+ スター、2024）
- [The AI Scientist v2 (SakanaAI)](https://github.com/SakanaAI/AI-Scientist-v2) - 第 2 世代の完全自律型科学発見システムの公式実装です。エージェント型木探索の導入とテンプレート依存の低減により、ワークショップレベルの採択論文を実現しました（6.7K+ スター、2025）
- [The AI Scientist v3 (SakanaAI, 2026)](https://github.com/SakanaAI/AI-Scientist-v3) - The Agentic Scientist は、コーディングエージェント（Headless CLI 経由で `claude`、`codex`、`cursor`、`opencode`、`gemini`、`pi`）を AI 科学者として編成し、タスク記述から 6 つのフェーズでアイデア、実験、アブレーション、封印された最終評価、事後分析、執筆済み論文を生み出します。Docker で分離されたエージェント実行、GPU タスクプリセット、Hydra 設定により、同じ実験を異なるエージェントとモデルで繰り返せます（arXiv 2610.18933、756+ スター、Apache 2.0）
- [The AI Scientist v1 (2024)](https://arxiv.org/abs/2408.06292) - 最初の完全自律型研究システムです。仮説→実験→執筆→査読シミュレーション
- [The AI Scientist v2 (2025)](https://arxiv.org/abs/2504.08066) - Agentic Tree Search の導入とテンプレート依存の低減により強化され、最初のワークショップレベル採択論文を実現しました
- [FAROS (OpenNSWM-Lab)](https://github.com/OpenNSWM-Lab/FAROS) - Foundation AutoResearch Operating System です。アイデア生成や実験から論文執筆、査読までの AI 研究ワークフローを編成するブループリント駆動のランタイムです（OpenNSWM-Lab、2.4K+ スター、2026）
- [DeepScientist](https://github.com/ResearAI/DeepScientist) - フロンティア AI タスクで人間の SOTA を段階的に超えた最初のシステムです（183.7%、1.9%、7.9% の改善）。1 か月にわたる自律的発見を 20,000 時間以上の GPU 時間で実現しました
- [ASI-Arch (GAIR-NLP, arXiv 2025)](https://github.com/GAIR-NLP/ASI-Arch) - モデルアーキテクチャ発見のための自律型マルチエージェント研究ループで、20,000 GPU 時間で 1,773 回の実験を実行し、106 の最先端線形注意アーキテクチャを生み出しました。Mamba2 や DeltaNet など人間が設計したベースラインを上回ります（1.1K+ スター、Apache 2.0）
- [Kosmos](https://github.com/jimmc414/Kosmos) - 拡張された自律性を持つ AI 科学者です。200 の並列エージェントロールアウト、42K 行のコード実行、1 回の実行で 1.5K 本の論文を分析し、79.4% の精度と 7 件の科学的発見を達成しました（Edison Scientific）
- [AlphaResearch](https://github.com/answers111/alpha-research) - 進化的探索と査読報酬モデルを組み合わせた自律型アルゴリズム発見で、円充填問題で既知の最高性能を達成しています
- [AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) - アイデアから論文までを完全自律で行う研究システムで、マルチエージェント討論、引用検証、OpenClaw 連携を備えています（11K+ スター、2026）
- [ARIS (Auto-Research-In-Sleep)](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) - 自律的な ML 研究のための Markdown のみの軽量スキルです。モデル横断のレビューループ、アイデア発見、実験自動化を備え、フレームワークに縛られず Claude Code、Codex、OpenClaw、任意の LLM エージェントで動作します（12.8K+ スター、MIT License、2026）
- [Arbor](https://github.com/RUC-NLPIR/Arbor) - 測定可能なあらゆるタスクを最適化するために仮説木を成長させる汎用自律研究エージェントです。同じ計算予算で BrowseComp、Terminal-Bench 2.0、数学推論、MLE-Bench Lite において Claude Code と Codex を 2.5 倍上回ります。ネイティブ CLI、キー不要の Claude Code/Codex 連携、MCP ツールサーバーをサポートします（RUC-NLPIR、866+ スター、Apache 2.0、2026）
- [NanoResearch](https://github.com/OpenRaiser/NanoResearch) - アイデアを完全な LaTeX 論文に変えるエンドツーエンドの自律 AI 研究エンジンです。実際の計算実験をローカル GPU や SLURM クラスタに投入し、実際の結果を収集して図表を生成し、LLM のハルシネーションではなくデータに裏付けられた原稿を執筆します（OpenRaiser、1.5K+ スター、MIT License、2026）
- [ScienceClaw](https://github.com/beita6969/ScienceClaw) - OpenClaw 上に構築された自己進化型 AI 研究同僚です。28 以上の分野にわたる 285 以上の実行時適応スキル、セッションをまたぐ永続的な研究記憶、ハルシネーションのない引用プロトコルを備えます。エージェントは再デプロイなしに研究パターンに基づいて新しい SKILL.md を自律的に作成します（828+ スター、MIT License、2026）
- [ai4s-skills](https://github.com/ai4s-research/ai4s-skills) - AI4S ワークフロー向けのエージェントスキル（SKILL.md と決定論的ツール）です。テーマ探索、文献調査、実行可能な実験、出版水準の論文、整合性監査をカバーし、すべての引用と数値が情報源まで追跡可能です（本リストのメンテナである ai4s-research による、MIT、2026）
- [Denario (AstroPilot-AI, Agents4Science 2025)](https://github.com/AstroPilot-AI/Denario) - 10 以上の分野でアイデア生成、文献レビュー、方法論設計、Docker 内でのコード実行、可視化、LaTeX 論文執筆、査読シミュレーションを自動化するモジュール式マルチエージェント科学研究アシスタントです。NeurIPS 2025 Fair Universe Competition の優勝作品です（573+ スター、GPL-3.0、2025-2026）
- [AI-Researcher](https://github.com/HKUDS/AI-Researcher) - 文献レビュー→仮説→アルゴリズム実装→出版水準の執筆までの自律パイプラインで、Scientist-Bench による評価を備えています
- [Agent Laboratory](https://agentlaboratory.github.io/) - 完全な研究サイクルのためのマルチエージェントワークフローで、累積的発見のための AgentRxiv を備えています
- [AIDE (WecoAI, arXiv 2025)](https://github.com/WecoAI/aideml) - LLM 駆動の機械学習エンジニアリングエージェントで、エージェント型木探索を用いて ML コードを自律的に起草・デバッグ・ベンチマークします。OpenAI の MLE-Bench（75 の Kaggle コンペ）で最良の線形エージェントの 4 倍のメダルを獲得しています（1.3K+ スター、MIT License）
- [RD-Agent (Microsoft)](https://github.com/microsoft/rd-agent) - 自動研究・開発・進化を通じてデータ駆動型 AI ソリューションの構築を自動化する、LLM 駆動のオープンソース R&D エージェントフレームワークです。研究者と開発者の二重エージェントにより MLE-Bench でオープンソース最高性能を達成し、研究コパイロット、データマイニング、Kaggle、クオンツ R&D のワークフローをサポートします（13.6K+ スター、MIT License、2025-2026）
- [CodeScientist (AllenAI)](https://github.com/allenai/codescientist) - 科学論文とコード例に対して LLM を変異器として用い、コードベースの実験を設計・反復・分析するエンドツーエンドの半自動科学発見システムです。コンテナ内で実験コードを自動生成・実行・デバッグし、メタ分析レポートを執筆します（339+ スター、Apache 2.0）
- [InternAgent](https://github.com/Alpha-Innovator/InternAgent) - 12 の科学タスクにわたって仮説から検証までの閉ループを実現するマルチエージェントシステムで、MLE-Bench で 1 位（36.44%）です
- [freephdlabor](https://github.com/ltjed/freephdlabor) - アイデア構想から LaTeX 論文までの完全な研究ライフサイクルを動的ワークフローで自動化する、初の完全カスタマイズ可能なオープンソースマルチエージェントフレームワークです
- [AutoScientists (Harvard MIMS, arXiv 2026)](https://github.com/mims-harvard/AutoScientists) - 長時間の計算科学実験のための分散型自己組織化 AI エージェントチームです。エージェントは計算資源を消費する前に互いの提案を批評し、成功と失敗を共有して冗長な探索を避けます。BioML-Bench で +8.33%、nanoGPT 最適化が 1.9 倍高速化、ProteinGym ACE2-Spike で +12.5% を達成しています（425+ スター、2026）
- [ToolUniverse](https://github.com/mims-harvard/ToolUniverse) - 600 以上の科学ツールを用いて任意の LLM を研究システムに変え、AI 科学者を民主化します（Harvard MIMS）
- [LabClaw](https://github.com/wu-yc/LabClaw) - 生物医学 AI エージェント向けのスキル操作レイヤーで、7 つの領域（生物学、薬理学、医学、データサイエンス、文献検索）にわたる 211 の実運用可能な SKILL.md を提供します。Stanford LabOS 互換エージェント向けにモジュール式のドライラボ推論とプロトコル合成を可能にします
- [Robin](https://github.com/Future-House/robin) - FutureHouse のエンドツーエンド科学発見マルチエージェントシステムで、文献検索（Crow/Falcon）とデータ分析（Finch）のエージェントを編成します。AI が生成した初の創薬発見として、リパスジルを乾性 AMD の新規治療薬として同定しました（2025）
- [Aviary](https://github.com/Future-House/aviary) - DNA 操作、文献検索、タンパク質工学といった難度の高い科学タスクのための言語エージェント用トレーニング環境です
- [Curie](https://github.com/Just-Curieous/Curie) - 科学的発見のために AI エージェントを用いた自動化された厳密な実験を行います
- [POPPER](https://github.com/snap-stanford/POPPER) - エージェント型の逐次反証による自動仮説検証
- [autoresearch](https://github.com/karpathy/autoresearch) - Andrej Karpathy の自律 LLM 研究フレームワークです。AI エージェントが実際の学習環境で夜間に実験を回し、コード編集→5 分学習→評価のループを実行します。単一 GPU で 1 晩に約 100 回の実験を行います
- [UniScientist](https://github.com/UniPat-AI/UniScientist) - 50 以上の分野をカバーする汎用科学知能で、LLM を学際的な生成者、人間の専門家を検証者として位置づけ直します。30B モデルは 5 つの研究ベンチマークで Claude Opus と GPT を上回ります
- [EvoScientist](https://github.com/EvoScientist/EvoScientist) - 6 つの専門サブエージェント（計画／調査／コーディング／デバッグ／分析／執筆）と永続的記憶を備えた自己進化型 AI 科学者です。DeepResearch Bench II と AstaBench で 1 位で、マルチプロバイダの LLM とマルチチャネル配備をサポートします（Apache 2.0、2026）
- [PantheonOS (Stanford, 2025)](https://github.com/aristoteleo/PantheonOS) - データサイエンスを自動化・拡張・加速する進化可能かつプライバシー保護型のマルチエージェントフレームワークで、特にエンドツーエンドの単一細胞生物学解析に注力しています。エージェント型コード進化、マルチエージェントチーム編成、分散アーキテクチャ、1,000 以上の精選エージェントとスキルを集めたコミュニティマーケットプレイスを備えます（428+ スター）
- [CORAL (arXiv 2026)](https://github.com/Human-Agent-Society/CORAL) - 自動研究のために設計された、マルチエージェントの自律的自己進化のための堅牢で軽量な基盤です。エージェントは分離された git worktree で動作し、共通の状態ディレクトリで知識を共有し、採点デーモンによって評価されます。Claude Code、Codex、Cursor Agent、OpenCode、Kiro とネイティブに統合されています（672+ スター、Apache 2.0）
- [Science-Star (USTC AI4Science, 2025)](https://github.com/ustc-ai4science/Science-Star) - 科学エージェントの構築・拡張・実験のためのオープンソースプラットフォームで、モジュール式のエージェント構築ツールと標準化された評価パイプラインを提供し、自律的科学発見の研究を加速します（748+ スター、MIT License）
- [SR-Scientist (ICLR 2026)](https://github.com/GAIR-NLP/SR-Scientist) - エージェント型 AI による科学方程式の発見で、LLM を方程式の提案者から、コードを書き、データを分析し、方程式を実装し、実験的フィードバックに基づいて最適化する自律的科学者へと引き上げます。4 つの科学分野でベースラインを 6-35% 上回り、ノイズに対する堅牢性とドメイン外への汎化性を備えます（GAIR-NLP / SJTU、49+ スター、Apache 2.0）
- [Station (arXiv 2025)](https://github.com/dualverse-ai/station) - 自律的科学発見のためのオープンワールドなマルチエージェント環境で、エージェントは研究方向を選び、実験を行い、結果を議論し、共有文献に論文を発表します（217+ スター、Apache 2.0）
- [ARA (Agent-Native Research Artifact)](https://github.com/ARA-Labs/Agent-Native-Research-Artifact) - 厳密で信頼できる AI 科学者のための研究エコシステムです。構造化され機械実行可能な研究アーティファクトにより、自律研究を検証可能・結晶化・観察可能にするプロトコルとスキルバンドルで、研究管理、コンパイル、検証、可視化、公開の 5 つのエージェントスキルを提供します（ARA-Labs、447+ スター、MIT License、2026）
- [XScientist](https://github.com/smileformylove/XScientist) - 長時間の科学的発見のために Git ライクな研究プロトコルを実装したローカルファーストの自律研究システムです。競合する説明を探索し、分離境界内で実験を実行し、結果を自己批判し、全経路を型付きの Agent-Native Research Artifacts（ARA）としてエクスポートします。探索 DAG、主張と証拠のアンカー、内容ハッシュ、再実行フックを含みます（126+ スター、Apache 2.0、arXiv 2026）
- [Scholar Loop](https://github.com/renee-jia/scholar-loop) - 博士課程のワークフローを模した自律型マルチエージェント AI 科学者です。文献レビュー→根拠ある仮説→実際の ML 実験→自己批判→執筆という流れをとります。凍結された指標による採点、編集許可リスト、検証済みレジストリを備えた決定論的ハーネスにより、報酬ハッキングとハルシネーションを不可能にし、API キーや GPU なしで実行できる 108 の単体テストも含みます（461+ スター、MIT License、2026）
- [ResearchStudio (Microsoft)](https://github.com/microsoft/ResearchStudio) - 十分に特定されていない研究方向から出版済み論文まで、研究ライフサイクル全体をカバーする AI 共著者です。証拠に基づく研究構想のための ResearchStudio-Idea と、完成した論文をポスター、ナレーション付き動画、ブログ、インタラクティブなリールに変える ResearchStudio-Reel を含みます。Claude Code と Codex 上のスキルとして動作します（1.2K+ スター、MIT License、2026）
- [Principia](https://github.com/pzqpzq/Principia) - 原理優先の科学アイデア発見フレームワークで、公開文献と非公開の研究資料から再利用可能な原理を抽出し、先行技術との比較を伴う追跡可能な Idea Card に組み上げ、検証可能な研究パックとしてエクスポートします。検証可能な科学オブジェクト、リスク開示、反証経路を重視しています（ICML 2026、411+ スター、MIT License）
- [Imbue Catalyst](https://github.com/imbue-ai/catalyst) - 科学理論の発見と検証可能な目標解決のための半自律型 AI 科学者で、敵対的レビュー・洗練ループと進化に着想を得た候補集団を用います。Claude Code、Gemini CLI、Antigravity、Codex のハーネスと統合されます（Imbue、31+ スター、AGPL-3.0、2026）
- [EvoSCM (arXiv 2026)](https://github.com/evoscm/EvoSCM) - エージェントの科学的信念を、競合する構造的因果モデル（SCM）仮説の集団として表現する閉ループの科学的発見フレームワークです。エージェントは反証可能な予測を伴う判別的実験をアブダクション的に設計し、予測と観測の乖離を修正ルールに蒸留し、因果依存関係、潜在因子、メカニズム、パラメータを累積的に進化させます。物理、化学・材料、生物のベンチマークでベースラインエージェントや既存の進化手法を一貫して上回り、実験予算をより効果的に活用し、進化した SCM は基盤 LLM をまたいで転移します（197+ スター、MIT License、2026）
- [FOREST](https://github.com/mikamikasuki/forest) - 長期的な科学研究のためのエンドツーエンド研究エージェント。チャット履歴ではなく検証・編集可能な研究グラフ上にプロジェクト全体を保持し、アイデア・仮説・実行可能な実験・結果・意思決定・論文セクションを相互にリンク。主張や図表を根拠へ追跡可能に保ったまま任意のノードを分岐・方針転換・修正でき、自身の計算環境上で実際の実験コードを作成・実行可能。有界な実行ラウンド間の永続チェックポイント、明示的な予算上限、セルフホスト可能な Web ワークスペースを備える（359+ スター、Apache 2.0、2026年）
- [AION (arXiv 2026)](https://github.com/ztxtech/aion) - AI エージェント向けの時系列研究ハーネスで、決定論的な予測監査（マッチドサンプルの再スコアリング、カバレッジチェック、データ可用性リークチェック）を Magpie プロジェクトフックおよび Orca ワーカー/独立査読者のオーケストレーションと組み合わせ、再現可能な時系列データ調査を実現します。`@ztxtech/aion` npm CLI と設定不要の forecast-audit skill を同梱（[arXiv 2605.25045](https://arxiv.org/abs/2605.25045)、14+ stars、MIT License）
- [Scientify (ICML 2026)](https://github.com/tsingyuai/scientify) - 文献調査、仮説生成、実装、レビュー、実験の各ラウンドを通じてオーケストレーターが仮説と蓄積された知識を保持するエンドツーエンド自律研究システム（「継続的知識代謝」— 1 回限りのバッチ処理ではなく、研究ラウンドをまたいで知識が持続・洗練される）；50 件の研究トピックと 892 件の生成仮説で評価され、ベースライン比で仮説的中率 1.9×、トピックあたり有用な仮説 +26%、トークンコスト 92% 削減を達成し、KV2 長文脈推論アルゴリズムや Bardeen-AdS ブラックホール相転移研究などの成果を自律的に創出（[arXiv 2604.12243](https://arxiv.org/abs/2604.12243)、2.2K+ スター、MIT License、2026）
- [Lykeion](https://github.com/lykeion-tech/lykeion) - オープンソースの AI 共科学者ワークスペースです。ラボは 4 段階のスタディボード（グラウンディング、仮説、実験、検証）を通じてエージェントチームを調整し、各ステージゲートでは機械的チェック（引用元の解決や Lean カーネルによる証明検証など）と人間またはモデルによるレビューを組み合わせます。エージェントは Claude Code、Codex、OpenCode（OpenRouter 経由のオープンモデルを含む）を通じて研究者自身のマシン上で動作し、引用元、添付ファイル、実行履歴はすべてスタディに記録されます。Docker Compose によるフルスタックのセルフホストに加え、フリーミアムのホスト版も利用可能です（10+ スター、AGPL-3.0、2026）
### 評価とベンチマーク
- [Accelerate Bench (arXiv 2026)](https://github.com/AdAstraAbyssoque/accelerate-bench) - 長時間稼働するコーディングエージェント向けのベンチマークです。エージェントには 8 時間の予算が与えられ、出力を保ったまま科学計算アプリケーションを高速化します。GROMACS、LAMMPS、Quantum ESPRESSO、OpenFOAM、ICON 気候モデルから 8 領域（分子シミュレーション、大気・海洋モデリング、バイオインフォマティクス、量子回路）に適応させた 32 の CPU タスク、公開テストとエンドツーエンドの高速化を採点する非公開の検証器を備えた Harbor パッケージ環境で、16 のエージェントを評価しています（Apache-2.0、2026）
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 4 つの分野にわたる 44 本の査読論文から得た 102 の実行可能タスクと、コンテナ化された評価環境
- [AIRS-Bench (Meta, 2026)](https://github.com/facebookresearch/airs-bench) - LLM エージェントのエンドツーエンド自律 AI 研究能力を定量化するベンチマークで、NLP、コード、数学、生化学モデリング、時系列予測にわたる SOTA 機械学習論文から 20 タスクを収録し、人間の SOTA に対する正規化スコア指標と HuggingFace データセットを提供します
- [PaperBench (OpenAI, 2025)](https://github.com/openai/preparedness/tree/main/project/paperbench) - AI エージェントが ICML 2024 の Spotlight/Oral 論文 20 本をゼロから再現する能力を評価するベンチマークで、8,316 の採点可能タスクと著者と共同開発したルーブリックを備えます
- [PaperGuru (AutoTrustAI, 2026)](https://github.com/AutoTrustAI/PaperGuru-Benchmark) - 長時間稼働する研究エージェント向けのライフサイクル認識メモリ（LAM）プリミティブとベンチマークです。バージョン管理された内容、構造的なマルチホップ関連性、出所に基づく合成を備えた Capital Chunk Memory（CCM）により、PaperBench で平均 65.95%、SurveyBench で 94.66% の再現率を達成しました。FSE/ICML/TOSEM/AEI/ICoGB での査読採択 10 件（1.3K+ スター）
- [MLE-Bench (OpenAI, 2024)](https://github.com/openai/mle-bench) - 厳選された 75 の Kaggle 形式 ML エンジニアリングコンペで AI エージェントを評価するベンチマークで、再現可能な Docker ベースの採点ハーネス、人間のベースライン、エンドツーエンドのタスクライフサイクルを備えます。自律 ML 研究エージェントの主要ベンチマークとして使われています（例: InternAgent が 36.44% で 1 位）
- [ScienceBoard (ICLR 2026)](https://github.com/OS-Copilot/ScienceBoard) - 実際の科学ソフトウェア環境（KAlgebra、Celestia、Grass GIS、Lean 4 など）における現実的な科学ワークフローでマルチモーダル自律エージェントを評価するもので、VM ベースの評価基盤とエージェントの軌跡を提供します
- [BuildArena](https://github.com/AI4Science-WestlakeU/BuildArena) - 建設工学における LLM エージェント向けの初の物理整合型インタラクティブベンチマークで、3D 空間幾何ライブラリを備えた物理シミュレータ上でロケット、自動車、橋を設計します
- [SciTrust (2024)](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-) - 科学 LLM の信頼性を評価するフレームワーク（真実性、ハルシネーション、迎合性）
- [SciCode](https://github.com/scicode-bench/SciCode) - 科学者が整備した研究コーディングベンチマークで、16 のサブ領域（物理、数学、材料、生物、化学）にわたる 338 のサブ問題を含み、模範解答を備えた現実的な科学プログラミングタスクで LLM を評価します（NeurIPS 2024）
- [SciBench](https://arxiv.org/abs/2307.10635) - 複数領域にわたる大学レベルの科学問題解決の評価
- [NewtonBench (ICLR 2026)](https://github.com/HKUST-KnowComp/NewtonBench) - LLM が対話的な実験を通じて科学法則を再発見する能力を評価する初のベンチマークで、12 の物理領域にわたる 324 タスクを含み、暗記に強い形で古典的法則を「形而上的にずらした」変形を用います（HKUST）
- [ResearchClawBench (InternScience, arXiv 2026)](https://github.com/InternScience/ResearchClawBench) - 再発見から新規発見まで、エンドツーエンドの自動研究を行う AI エージェントを評価するベンチマークで、10 分野にわたる 40 の実科学タスク、公開論文から整備したデータセット、専門家が作成したマルチモーダルなルーブリックを備えます（170+ スター、MIT License）
- [Terminal-Bench Science (Harbor Framework, 2026)](https://github.com/harbor-framework/terminal-bench-science) - ターミナル環境における複雑で現実的な科学ワークフローで AI エージェントを評価するベンチマークで、生命科学、物理科学、地球科学、数理科学を対象とします。Claude Opus 4.7、GPT-5.5、Gemini 3.1 Pro のモデルカードに掲載されています（200+ スター、Apache 2.0）
- [PLE-Bench (Google Research, arXiv 2026)](https://github.com/google-research/ple) - Physical-Engineering's Last Exam：構造、土木、電気、機械工学にわたる実務エンジニアリング作業の 85 タスクからなるベンチマークで、エージェントは隔離されたコンテナ内で計算書パッケージ、設計レビュー、図面、技術メモなどのプロジェクト成果物を作成し、自動チェックと LLM ルーブリック評価者によって 0〜1 で採点されます。準備チェックとオフライン再採点を備えた Harbor ベースの評価キット、ゲート付き HuggingFace 開発タスクデータセット（公開 29 タスク / 非公開テスト 56 タスク）、リーダーボード付きコンペティションを提供します（arXiv 2610.30537、146+ スター、Apache 2.0）
- [Dream-Folding-Bench (Google Research, 2026)](https://github.com/google-research/dream-folding-bench) - 汎用コーディングエージェントが、ニューラルネットワークを呼び出し・訓練せずに（構造予測器やタンパク質言語モデルなしで）アミノ酸配列のみからタンパク質 3D 構造を予測できるかを測るベンチマーク。Landlock/seccomp または Docker サンドボックスの各セッションに CASP16 または CASP12 ターゲット、ターミナル、CPU 1 コア、時間予算（既定 3 時間）を割り当て、クローズドブック/オープンブック（時間分割 PDB + HH-suite/MMseqs2/HMMER）設定、3D 構造レンダラー、形状/力場チェックを備え、実験構造に対し GDT_TS でスコアリング。CASP16 で最良エージェントはオープンブック平均 GDT_TS 56.9、クローズドブック 24.1（AlphaFold 3 は 85.4）、2016 年 CASP12 データではターゲットあたり 10 時間で 57.4 に達し Zhang-Server の 54.9 を上回る（8+ stars, Apache 2.0）
- [DogmaBench (SEEK-Bio, 2026)](https://github.com/SEEK-Bio/DogmaBench) - Harbor/Terminal-Bench-Science のコンテナ仕様で、専門家が作成したセントラルドグマの生体分子研究タスク 46 件（DNA 10、RNA 11、タンパク質 12、クロスメダル複合体 13）を実行に基づいて評価するベンチマーク。一次実験読み取り値と高分子構造を隔離オフライン検証器と組み合わせ、未公開の摂動で科学的正確性と単体 CLI の再現性の両方を検証する。8 つのモデルファミリーにわたる最先端エージェント構成 15 種で Pass@1 は 15.2%～67.4%、平均 Scientific Completion は 70.1%～89.2%。HuggingFace の公開データセットとエージェント軌跡も公開 (31+ stars, Apache 2.0)
- [ArchEval-Bench (arXiv 2026)](https://github.com/billwang485/ArchEval-Bench) - 10 分野（分岐予測、LLM アクセラレータマッピング、中性原子量子コンパイルなど）にわたる Harbor 形式タスク 15 件からなるオープンエンドなコンピュータアーキテクチャ設計ベンチマーク。未知のワークロード上で公開ベースラインと未公開の改良ベースラインに対して個別に採点する。既製のコーディングエージェント 6 種では、最大 3 分の 2 の実行で公開ベースラインを上回るが、改良ベースラインを過半数の実行で上回るエージェントは存在しない (arXiv 2612.21142, Apache 2.0, 2026)
- [TruthLens OpenAudit](https://github.com/Ziqi/truthlens-openaudit) - オフライン・依存関係ゼロの Python 標準ライブラリ製投稿前検証ツールキット（CLI サブコマンド 16、読み取り専用 MCP ツール 16、PyPI パッケージ）。GRIM/GRIMMER/CLOSURE-SPRITE/DEBIT/TIDES 統計的整合性の厳密チェック、区間閉じた検定統計量 ↔ p 値の検証、ClinicalTrials.gov 監査、ベクター PDF ↔ .xlsx 図の突合に対応。906 件の公開実証検証台帳付き（MIT License, 2026）
- [AstaBench (AllenAI)](https://github.com/allenai/asta-bench) - AI エージェントの科学研究能力を評価するフレームワークです。文献検索、コード実行、データ分析、エンドツーエンドの発見にわたる 11 のベンチマークで 2,400 件以上の例を収録し、標準化されたツール、実行環境、計算効率の指標によってエージェント間の公平な比較を可能にします。InspectAI 上に構築され、公開リーダーボードを備えています（AllenAI、149+ スター、Apache 2.0）
- [LabAtlas (arXiv 2026)](https://github.com/CSU-JPG/LabAtlas) - 自律的な科学実験における具現化 AI 向けの物理に基づくベンチマークです。8 つの科学分野と 10 のロボットプラットフォームにわたる 45 件の再現可能な模擬実験を収録し、各実験は隔離された Harbor コンテナにパッケージ化されています。エージェントはプロトコルを読み、NVIDIA Isaac Sim 6.2 上で `RobotClient` を介して実験装置を操作し、非公開の検証器が 353 の物理実行・観測基準で採点します。オフラインの Docker ビルド/プリフライトツール、Hugging Face のシーンと専門家軌跡、ライブリーダーボードを提供します。評価した 8 つの最先端コーディングエージェントのうち最良のものはプロトコルの 57.8%（26/45）を完了しましたが、オブジェクト操作と装置制御の全基準を満たした試行の 29.6% は依然として必要な科学的観測を欠いていました（[arXiv 2612.35038](https://arxiv.org/abs/2612.35038)、55+ スター、Apache-2.0、2026）

### 学術査読と評価
- [Academic Commercialization Agent](https://github.com/shuxiachai/academic-commercialization-agent) - 研究論文を、引用付きの技術成熟度、特許ランドスケープ、市場、リスクスクリーニングのレポートに変換するマルチエージェントパイプラインで、技術移転に用います。CrewAI + FastAPI による再現可能なベンチマークとセルフホスト可能な Web アプリを提供します（shuxiachai、809+ スター、MIT、2026）
- [AgentReview](https://agentreview.github.io/) - LLM エージェントで学術査読のエコシステムをシミュレーションします
- [LLM-Peer-Review](https://github.com/VijayGKR/LLM-Peer-Review) - LLM 支援による原稿査読と注釈のための Web アプリケーション
- [manuscript-skills](https://github.com/dna-seq/manuscript-skills) - Claude Code と Codex 向けのオープンソース 21 スキル集。投稿前の科学手稿をレビューし: 主張と数値の確認、出典に対する参考文献の検証、図の読解、報告ガイドラインの適用、および目標ジャーナル査読者のシミュレーション（防御役が論文に対し各懸念を検証）。eLife 審査済みプレプリント 4 件で知識カットオフ後の査読報告と盲検ベンチマーク（74 点中 44 点を完全に、16 点を部分的に指摘）、撤稿論文 4 件で撤稿通知と対照（DNA Seq, 6+ stars, MIT License, 2026）
- [PremiseCheck](https://github.com/OpenLAIR/PremiseCheck) - 人間および AI による査読向けのファクトチェックフレームワークと ReviewFact ベンチマーク：LLM が各査読コメントを明示的な前提へと書き換え、小規模なオープンウェイト判定モデルが論文と照合検証することで、NLP・機械学習・自然科学にわたる 217 論文・9,200 件以上の専門家ラベル付き査読コメントにおいて GPT-5.5 並みの精度を約半分のコストで達成（arXiv 2610.21046、OpenLAIR、MIT、2026年）
- [Research Partner](https://github.com/mhngu23/research-partner-agent) - セルフホスト型の Discord/Slack ボット（Microsoft Teams と CLI は開発中、Claude Agent SDK 上に構築）で、研究グループ自身の論文ドラフトをチャットスレッド内でレビューし、各指摘にファイル位置を付与します。引用された参考文献を Crossref、DataCite、OpenAlex、arXiv と照合して検証し、改訂版ドラフトを以前のレビューと比較して再レビューします（mhngu23、21+ スター、MIT License、2026）

### 分野特化型研究エージェント
- [Aletheia](https://arxiv.org/abs/2602.10177) - Gemini Deep Think を搭載した Google DeepMind の自律型数学研究エージェントで、700 の Erdős 予想から 4 つの未解決問題を自律的に解決し、人間の介入なしに完全な研究論文を生成します（2026 年 2 月）
- [AlphaProof Nexus (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/alphaproof-nexus-results) - 大規模言語モデルと Lean 検証を組み合わせて未解決の数学問題を解く、LLM 駆動の形式証明探索システムです。353 の Erdős 問題のうち 9 件、492 の OEIS 予想のうち 44 件を自律的に解決し、組合せ論、最適化、グラフ理論、代数幾何、量子光学の共同研究について証明と自然言語による解説を公開しました（282+ スター、Apache 2.0）
- [Ten Proofs (OpenAI, 2026)](https://github.com/openai/ten-proofs) - 数学と理論計算機科学における 10 の主要な進展の Lean 4 形式化で、改善された球充填の上界、非 sofique 群、Connes の剛性予想への反例、量子並列繰り返しを含みます。OpenAI の論文と推論の解説とともに公開されています（57+ スター、Apache 2.0）
- [OpenAI Math Manuscripts (OpenAI, 2026)](https://github.com/openai/math) - 整数論、組合せ論、解析学、数理物理学にわたる未解決研究課題の評価において OpenAI 内部モデルが生成した、375 ファミリーにまとめられた 730 本の数学研究原稿の大規模コレクションです。主要結果の約 42% が Lean で形式化されており、形式化カタログとコンパレータ検証チャレンジに加え、主要成果（π の無理数度、対称および一般の Mahler 予想、希釈スピングラスの Mézard–Parisi 公式、自由群因子の同型問題）の要約された推論サマリーを含み、Ten Proofs の後継としてコミュニティ検証用の生研究データとして公開されています（18.7K+ スター、Apache 2.0）
- [Formal Quantum Computation (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/formal-quantum-computation) - 量子プログラムを形式的に仕様記述し検証するための Lean 4 ライブラリで、古典変数を含む量子 Hoare 論理に基づき、Mathlib4 と Physlib の QuantumInfo 上に構築されています。コアライブラリ（回路、ゲート、レジスタ、リソース計数、検証済みの主要アルゴリズム）と、自動定理証明および AI 支援の量子プログラム発見のための QuantumComputationSpecs ベンチマーク課題を組み合わせ、論文で AI が発見した形式的検証済み量子プログラムを専用ブランチで公開しています（arXiv 2611.09822、105+ スター、Apache 2.0）
- [Formal Papers & PaperLib (Google DeepMind, 2026)](https://github.com/google-deepmind/formal-papers) - 前例のない規模で AI が自律生成し機械検証した数学・計算機科学論文の Lean 4 形式化オープンコレクション：古代から 2026 年までの arXiv 論文・学術誌論文・書籍を対象に時期別リポジトリへ分割された数千件のカーネル検証済み形式化（`sorry` なし）を、再利用可能な定義・構造・定理の共有ライブラリ PaperLib 上に構築。完全な理論が未整備の文献結果に対するタグ付き「megatheorem」公理を導入し、formalization.yaml による論文ごとの公理依存追跡、事前ビルド済みキャッシュ、PaperLib 検索 CLI、非形式と形式の差異を記録した形式化ノートを備え、コミュニティ検証用の実験的成果物として誤りの可能性を明記して公開（460+ スター、Apache 2.0）
- [Quantum Topology Lean Library (Jordan & Longpre, 2026)](https://github.com/formal-math-library/quantum-topology) - David Jordan と Shayne Longpre が Claude エージェントを用いて構築した量子トポロジーおよび関連数学の大規模 Lean 4 形式化ライブラリ：356,343 個の Lean ファイル（約 7,700 万行）にわたり結び目と組みひも、3 次元・4 次元多様体、量子群、テンソル圏、位相的場の理論、結び目ホモロジー、トポロジカル相を網羅し、厳選された 421 件の重要マイルストーン（「pinnacles」）のうち 380 件（著者らの定式化による標数 0 の幾何学的ラングランズ同値を含む）を含む 1,819 件の結果を証明。主張と証明は型等価性チェック付きの別ファイルに分離され、`pinnacles/axioms.csv` は証明済み結果がカスタム公理や `native_decide` を使わず Lean 標準公理（`propext`、`Classical.choice`、`Quot.sound`）のみに依存することを記録。さらに公開監査台帳では既知の不具合、未証明の予想 58 件、形式化すると Lean が反証する既発表主張 44 件を追跡。文献と定義の対応関係は人間による査読ではなく AI 監査によるもの（David Jordan および Anthropic 共同研究者、147+ スター、コード Apache-2.0 / 英語テキスト CC BY-4.0、2026）
- [AlphaGeometry](https://github.com/google-deepmind/alphageometry) - ニューラル言語モデルと記号演繹エンジンを組み合わせた DeepMind のオリンピック級幾何定理証明器で、AlphaGeometry2 は IMO 幾何問題の 84%（42/50）を金メダリスト水準で解きます（Nature 2024）
- [Goedel-Prover-V2](https://github.com/Goedel-LM/Goedel-Prover-V2) - Lean 4 で最も強力なオープンソース自動定理証明器です。8B モデルは MiniF2F で 84.6% を達成して DeepSeek-Prover-V2-671B に並び、32B モデルは自己修正により 90.4% に達します。足場型データ合成と検証器誘導の証明洗練を用いています（Princeton、2025）
- [DeepSeek-Prover-V2](https://github.com/deepseek-ai/DeepSeek-Prover-V2) - Lean 4 での形式的定理証明のための DeepSeek のオープンソース大規模言語モデルで、再帰的なサブゴール分解と DeepSeek-V3 による強化学習を通じて非形式的・形式的な数学推論を統合し、オープンウェイトと ProverBench 評価を提供します（2025）
- [LeanDojo](https://github.com/lean-dojo/LeanDojo) - Lean における学習ベース定理証明のためのオープンソースツールキット兼ベンチマークで、プログラムによる Lean 操作、217 の Lean プロジェクトから抽出した 98K+ 定理のデータセット、Lean 向け初の検索拡張 LLM 定理証明器 ReProver を提供し、再現可能な学習パイプラインがその後の Lean 証明器研究の多くを支えています（Caltech & NVIDIA、NeurIPS 2023 Outstanding Paper、Datasets & Benchmarks）
- [Lean Copilot](https://github.com/lean-dojo/LeanCopilot) - Lean 4 での定理証明のための LLM コパイロットで、ネイティブなタクティク（`suggest_tactics`、`search_proof`、`select_premises`）を公開し、言語モデル推論と前提検索を Lean の証明環境内に直接組み込みます。ローカルの CTranslate2/CUDA 推論とリモートのモデル API をサポートし、対話的・自動的な証明探索に利用できます（Caltech & NVIDIA、NeurIPS 2024、1.2K+ スター）
- [MathCode](https://github.com/math-ai-org/mathcode) - 数学形式化エンジンを内蔵したターミナル型 AI コーディングアシスタントで、自然言語の数学問題を Lean 4 の定理に変換し形式的証明を試みます。ローカルの Lean ツールチェーンと、対話的な数学推論のための WebUI を同梱しています（math-ai-org、582+ スター、2026）
- [TorchLean (lean-dojo, 2026)](https://github.com/lean-dojo/TorchLean) - ニューラルネットワークの仕様記述、実行、検証のための初の統合 Lean 4 フレームワークです。テンソル形状が型の一部となり、モデルは実行可能な Lean プログラムであり、同じ定義を学習コード、グラフ変換、証明書チェッカ、証明で CPU/CUDA バックエンドとともに利用できます（123+ スター、MIT License）
- [TheoremOS (WestlakeNLP, 2026)](https://github.com/HuggingMath/theorem-os) - 西湖大学によるオープンソースの協働型 Lean 4 数学研究ワークベンチ兼モジュール式エージェントランタイムです。ブラウザワークベンチと再現可能な CLI は自然言語、TeX、Lean の問題を受け付け、人間によるステートメントレビューを伴い、研究ポリシーモジュール M1–M5（証明構築、証拠チェック、探索スケジューリング、コンテキスト組み立て、役割割当）を差し替え可能で、主張されたすべての証明を Lean カーネル内で再検証するゼロトラスト受入を備えます。Docker Compose 構成と、API キー不要のローカル再生例を同梱しています（AGPL-3.0-only、2026）
- [Get Physics Done (PSI)](https://github.com/psi-oss/get-physics-done) - 研究上の問いを、厳密な検証と多段階の解析作業を伴う構造化ワークフローに変える、初のオープンソースのエージェント型 AI 物理学者です。Claude Code、Codex、Gemini CLI、OpenCode と連携します（804+ スター、Apache 2.0、2026）
- [Foam-Agent (NeurIPS 2025)](https://github.com/csml-rpi/Foam-Agent) - 自然言語プロンプトから OpenFOAM ベースの CFD シミュレーションを自動化する、エンドツーエンドで構成可能なマルチエージェントフレームワークで、メッシュ生成、ケース設定、実行、エラー修正、後処理を管理します。Architect-Input Writer-Runner-Reviewer のエージェント協働、RAG 拡張生成、MCP ツール統合により、Claude Opus 4.6 を用いて 110 の FoamBench タスクで 100% の成功率を達成しました（RPI CSML、242+ スター、MIT License）
- [AI CFD Scientist (RPI CSML, arXiv 2026)](https://github.com/csml-rpi/AI-CFD-Scientist) - 数値流体力学のためのオープンエンドな AI 科学者で、文献に基づく着想、Foam-Agent による OpenFOAM の実行、レンダリングされた流れ場の視覚言語による物理検証、新しい物理モデルのためのソースコード修正、図に基づく LaTeX 原稿執筆を、単一の検査可能なワークフロー内で貫きます（43+ スター、Python）
- [Zephyrus (ICLR 2026)](https://github.com/Rose-STL-Lab/Zephyrus) - 気象科学のための初のエージェント型フレームワークで、LLM を ZephyrusWorld（WeatherBench 2 データ、地理的位置、予測、シミュレーション、気候学ツールを公開するコード実行環境）および ZephyrusBench（49 の気象科学タスクにわたる 2,230 の Q&A ペア）と組み合わせます。テキストのみのベースラインを最大 44.2 ポイント上回ります（UC San Diego Rose-STL-Lab、99+ スター、MIT License、2026）
- [BioDiscoveryAgent](https://github.com/snap-stanford/BioDiscoveryAgent) - 生物学的発見と研究自動化のための AI エージェント
- [Biomni](https://github.com/snap-stanford/Biomni) - LLM 推論と検索拡張プランニング、コードベースの実行を統合し、多様な生物医学研究タスクを自律的に実行して検証可能な仮説を生成する汎用生物医学 AI エージェントです（Stanford SNAP、bioRxiv 2025）
- [BioAgents](https://github.com/bio-xyz/BioAgents) - 生命科学における自律的な深い研究のための AI 科学者フレームワークで、文献分析エージェントとデータサイエンティストエージェントを組み合わせ、ユーザーフィードバックの統合を通じて反復的な科学的発見を可能にします。BixBench ベンチマークで最先端性能を達成し（自由回答 48.78%、多肢選択 64.39%）、Kepler と GPT-5 を上回ります（bio-xyz、arXiv 2601.12542、160+ スター、2025-2026）
- [SRAgent](https://github.com/ArcInstitute/SRAgent) - SRA（Sequence Read Archive）と関連するバイオインフォマティクスデータベースを扱うための LLM エージェントで、ゲノムリポジトリ全体にわたるハイスループットシーケンシングデータとメタデータを自然言語で照会できます（Arc Institute、169+ スター、2024-2026）
- [STAgent](https://github.com/LiuLab-Bioelectronics-Harvard/STAgent) - 空間トランスクリプトミクスにおける深い研究を可能にする、マルチモーダル LLM ベースの AI エージェントで、空間遺伝子発現データの解析と解釈を自動化します（Harvard LiuLab、bioRxiv 2025）
- [CellVoyager (Stanford, Nature Methods 2026)](https://github.com/zou-group/CellVoyager) - シングルセルデータ向けの自律型 LLM 計算生物学エージェント。分析コードの計画・作成・実行を反復し、結果を評価しながら方針を調整して、元の研究を超えた新たな科学的問いを生成・検証します（例：公開論文のデータセットを再解析して予期せぬ COVID-19 免疫パターンを発見し、脳老化に関する新たな問いを提案）。CellBench ベンチマークにおいて研究者が実行する解析の予測で主要 LLM を上回り、インタラクティブな Human-in-the-Loop フィードバックを備えたライブ Jupyter ノートブック上の Streamlit GUI およびターミナルインターフェースを提供（Stanford Zou Lab、DOI 10.1038/s41592-026-03029-6、286+ スター、MIT ライセンス、2026）
- [Camyla](https://github.com/yifangao112/Camyla) - 医用画像セグメンテーションの完全自律型研究システムで、データセットから人間の介入なしにエンドツーエンドで完全な原稿を生成し、31 データセット中 24 で最強のベースラインを上回り、二重盲検評価で T1-T2 水準の原稿品質を達成しました（USTC & Shanghai AI Lab、2026）
- [MOOSE](https://github.com/ZonglinY/MOOSE) - オープンドメインの科学的仮説発見を自動化する大規模言語モデル（ACL 2024、ICML Best Poster）
- [ChemCrow](https://arxiv.org/abs/2304.05376) - ツール統合を備えた化学研究用の LLM エージェント
- [Coscientist](https://www.nature.com/articles/s41586-023-06792-1) - 化学実験の自律的な計画と実行
- [SciAgents](https://github.com/lamm-mit/SciAgentsDiscovery) - 生体模倣型のマルチエージェント知的グラフ推論システムで、オントロジー知識グラフを自律的に辿って新規の研究仮説を生成・批評・洗練し、学際的な関連性のマイニングを伴う生体模倣材料の発見で実証されました（MIT Lamm Group、2024）
- [TxAgent](https://github.com/mims-harvard/TxAgent) - 膨大なツール群にわたる治療推論のための AI エージェントで、薬剤推論で 92.1% の精度を達成し、GPT-4o を 25.8% 上回ります（Harvard MIMS、2025）
- [ATHENA-R1 (Harvard MIMS)](https://github.com/mims-harvard/ATHENA) - 212 の生物医学ツール群にわたる治療推論のために強化学習で訓練された AI エージェントで、多段階の証拠収集を行い並列の推論分岐を生成して、証拠に基づく臨床判断に到達します（55+ スター、MIT License、2026）
- [ClawBio](https://github.com/ClawBio/ClawBio) - OpenClaw 上に構築された、ローカルファーストで再現可能なゲノム・集団遺伝学研究ワークフローを可能にする、初のバイオインフォマティクス特化型 AI エージェントスキルライブラリです（871+ スター、MIT License、2026）

---

## 🏷 データラベリングとキュレーション

### 弱教師あり学習と自動ラベリング
- [Snorkel](https://github.com/snorkel-team/snorkel) - 科学データセット向けのプログラムによるデータラベリングと弱教師あり学習
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 自然言語を用いた対話型のデータ分析と可視化
- [Cleanlab](https://github.com/cleanlab/cleanlab) - データ品質と機械学習のためのデータ中心 AI の標準パッケージで、ラベル誤り、外れ値、データセットの問題を自動検出し、科学データセットの信頼性とモデル性能を高めます（11K+ スター、MIT License）

---
## ⚗ 科学技術計算の機械学習

### ニューラル微分方程式
- [torchdiffeq](https://github.com/rtqichen/torchdiffeq) - ニューラル ODE の PyTorch 実装
- [torchdyn](https://github.com/DiffEqML/torchdyn) - PyTorch によるニューラル微分方程式
- [diffrax](https://github.com/patrick-kidger/diffrax) - JAX による微分方程式の数値解法
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - Julia の微分方程式スイート
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - Julia によるニューラル微分方程式

### 化学反応ネットワークとシステム生物学
- [Catalyst.jl](https://github.com/SciML/Catalyst.jl) - 科学的機械学習（SciML）向けの化学反応ネットワークとシステム生物学のインターフェースです。O(1) オーダーのソルバーを備え、複雑な生化学システムの高性能かつ GPU 並列化されたシミュレーションと解析を可能にします（SciML、518+ stars、Julia）

### 物理情報ニューラルネットワーク
- [DeepXDE](https://github.com/lululxvi/deepxde) - 偏微分方程式を解くための深層学習ライブラリ
- [Lang-PINN](https://openreview.net/forum?id=ONEyVpgK34) - 自然言語のタスク記述から学習可能な PINN を構築する LLM 駆動のマルチエージェントシステムで、MSE を 3〜5 桁削減し、実行成功率を 50% 以上向上させます（ICLR 2026）
- [PINNs](https://github.com/maziarraissi/PINNs) - 物理情報ニューラルネットワーク
- [NVIDIA PhysicsNeMo](https://github.com/NVIDIA/physicsnemo) - 物理-ML モデルを大規模に構築するためのオープンソースフレームワークです（2025 年に Modulus から改称）
- [PINA](https://github.com/mathLab/PINA) - PyTorch で高度なモデリングを行うための物理情報ニューラルネットワーク
- [NeuroMANCER (PNNL)](https://github.com/pnnl/neuromancer) - 物理情報に基づくシステム同定、パラメータ付き制約最適化、モデル予測制御のための PyTorch ベースの微分可能プログラミングフレームワークです。ニューラルオペレータ、ニューラル ODE、KAN、SINDy、微分可能予測制御を統合し、30 以上のチュートリアルを備えています（1.3k+ stars、BSD License）
- [SciANN](https://github.com/sciann/sciann) - Keras ベースの科学用ニューラルネットワーク
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - Julia による物理情報ニューラルネットワーク

### ニューラルオペレータとモデル発見
- [DeepONet](https://github.com/lululxvi/deeponet) - 非線形オペレータの学習
- [PySINDy](https://github.com/dynamicslab/pysindy) - 非線形力学系のスパース同定
- [PyDMD (JOSS 2021)](https://github.com/PyDMD/PyDMD) - 動的モード分解（DMD）とその変種（exact、incremental、マルチレゾリューション MR-DMD、高次 HODMD、パラメトリック、BOP-DMD、DMD-control、DL-DMD によるニューラルネットワーク拡張）のための Python パッケージです。データ駆動の低次元モデリング、Koopman オペレータ解析、流体力学や科学技術計算における高次元力学系の流れ場特徴抽出を可能にします（1.2K+ stars、MIT License、活発にメンテナンスされています）
- [PySR](https://github.com/MilesCranmer/PySR) - データから解釈可能な科学方程式を発見する高性能な記号回帰で、多母集団進化探索と Python/Julia バックエンドを備え、物理学や天文学で広く使われています（Cambridge、NeurIPS 2023）
- [LLM-SR](https://github.com/deep-symbolic-mathematics/LLM-SR) - LLM を用いた科学方程式の発見と記号回帰で、コード生成と進化探索を組み合わせています（ICLR 2025 Oral）
- [PSRN](https://github.com/x66ccff/PSRN) - GPU 上で数百万の式を評価し、部分木を自動的に再利用する並列記号回帰ネットワークです。Nature Computational Science のカバー論文（MIT、2026）
- [AutoSim (Sakana AI, arXiv 2026)](https://github.com/SakanaAI/AutoSim) - 軌跡データから物理ダイナミクスを発見するプログラム回帰システム：コーディングエージェント（Claude Code、Codex、Gemini CLI、OpenCode）が検証測定に対し、完全なシミュレータプログラム——方程式、境界条件、数値スキーム、フィットパラメータをまとめて——を記述・実行・反復修正し、バージョン管理されたプログラムとスコアをローカル SQLite 知識ベースに保存する。20 の物理データセットのうち 9 つで、比較 8 手法中最低の中央値末端予測誤差を達成。bubblewrap サンドボックス評価器、Web ビューア、npm CLI を同梱（arXiv 2612.11280、130+ stars、Apache 2.0）
- [pykan](https://github.com/KindXiaoming/pykan) - ノードの固定活性化ではなくエッジ上の学習可能な活性化関数を用いる Kolmogorov-Arnold ネットワークです。関数近似、PDE 解法、科学的発見で高い性能を発揮し、MLP の代替として解釈性も向上します（MIT、16.3K+ stars、2024）
- [JEPA-Anything (Gen-Verse, arXiv 2026)](https://github.com/Gen-Verse/JEPA-Anything) - 結合埋め込み予測アーキテクチャ（JEPA）に基づくドメイン非依存の予測型世界モデルフレームワークです。直交予測分解（OPF）によって潜在的な世界状態を相補的な因子に整理し、下流の読み出し、介入予測、計画、多段ロールアウトのために専用の予測経路を再結合します。細胞、分子、物理場、制御環境、臨床軌跡にわたって共通の予測コアと潜在状態インターフェースを共有し、再利用可能なコアライブラリ、タスク設計ツール、HuggingFace モデルコレクションを提供します（377+ stars、Apache 2.0、2026）
- [Fourier Neural Operator](https://github.com/neuraloperator/neuraloperator) - フーリエ空間でのオペレータ学習
- [Poseidon](https://github.com/camlab-ethz/poseidon) - 事前学習済みの Transformer ベースのニューラルオペレータと下流タスク向けファインチューニングパイプラインを備えた、PDE 向けの効率的な基盤モデルです。モデルとデータセットの HuggingFace 統合も提供します（ETH Zurich CAMLab、arXiv 2024）
- [Tadpole (NeurIPS 2026)](https://github.com/tum-pbs/tadpole) - オンライン学習で事前学習する 3D PDE 向けのオートエンコーダベース基盤モデルです。GPU ベースの合成データソルバーが学習サンプルをその場で生成するため（ストレージ/IO のボトルネックなし）、数百テラバイト相当までスケールします。状態変数や解像度が異なる異種の物理システム間で転移可能な表現を学習し、オートエンコード、パラメータ効率の高い LoRA ファインチューニングによるダイナミクス予測、生成モデリングをサポートします。事前学習済み重みは HuggingFace で公開されています（TU Munich Thuerey Group、29+ stars、Apache 2.0、2026）
- [GAOT (NeurIPS 2025)](https://github.com/camlab-ethz/GAOT) - 任意の領域における PDE の効率的で正確なニューラルサロゲートとして機能する幾何認識オペレータ Transformer で、科学技術計算のために幾何学的事前情報と Transformer アーキテクチャを組み合わせています（ETH Zurich CAMLab、92+ stars）
- [TensorMesh (ETH Zurich CAMLab, arXiv 2026)](https://github.com/camlab-ethz/TensorMesh) - PyTorch 向けの高速で微分可能な JIT 不要の有限要素ライブラリで、ネイティブ autograd、テンソル化されたアセンブリ、スパース線形代数によって GPU ネイティブな PDE 求解を可能にします。TensorGalerkin フレームワークの一部です（218+ stars、Apache 2.0）
- [PhiFlow](https://github.com/tum-pbs/PhiFlow) - 流体シミュレーションを内蔵した、機械学習向けの微分可能な PDE 求解フレームワークです。PyTorch/JAX/TensorFlow のバックエンドをサポートし、物理シミュレーション内でニューラルネットワークを学習できます（TUM、MIT License）
- [exponax](https://github.com/Ceyron/exponax) - JAX と Equinox 上に構築された効率的で微分可能な n 次元 PDE ソルバーです。46 以上の方程式を内蔵し、フーリエスペクトル法、指数時間差分、完全な自動微分を備え、物理ベースの深層学習ワークフローに適しています（MIT、200+ stars、2024）

### シミュレーションベース推論
- [sbi](https://github.com/sbi-dev/sbi) - 科学シミュレータからの尤度不要なベイズパラメータ推定を可能にするシミュレーションベース推論の Python パッケージです。ニューラル事後推定、逐次法、MCMC/変分バックエンドに柔軟なインターフェースを提供します（Mackelab、825+ stars）
- [DeepInverse (JOSS 2024)](https://github.com/deepinv/deepinv) - 深層学習で画像逆問題（MRI、CT、ぼけ除去、インペインティング、位相回復）を解くための PyTorch ライブラリ兼ベンチマークです。プラグアンドプレイ、アンロール、拡散、同変の事前分布を統合し、物理オペレータ、データセット、指標を内蔵しています（deepinv.org、846+ stars、BSD-3-Clause、活発にメンテナンスされています）

---

## 📖 論文とレビュー

### 基礎論文
- [Machine Learning for Scientometric Analysis](https://arxiv.org/abs/2109.10073)（2021.09）- 包括的レビュー
- [AI for Science: Progress and Challenges](https://arxiv.org/abs/2303.04346)（2023.03）- 分野の現状
- [Foundation Models for Science](https://arxiv.org/abs/2205.15075)（2022.05）- 研究における大規模モデル
- [Neural Ordinary Differential Equations](https://arxiv.org/abs/1806.07366)（2018.06）- ニューラル ODE の画期的成果
- [Physics-Informed Neural Networks](https://arxiv.org/abs/1711.10561)（2017.11）- 物理制約付き深層学習
- [Scientific Discovery in the Age of Artificial Intelligence](https://www.nature.com/articles/s41586-023-06221-2) - 科学における AI の役割に関する Nature のレビュー

### 📊 包括的サーベイとレビュー（2024-2025）

#### 科学研究のための AI
- [A Survey on AI-assisted Scientific Discovery](https://arxiv.org/abs/2502.05151)（2025.02）- 文献調査からピアレビューまでの研究ライフサイクルにおける LLM の包括的概観
- [AI4Research: A Survey of Artificial Intelligence for Scientific Research](https://arxiv.org/abs/2507.01903)（2025.07）- 研究における AI の体系的タクソノミー
- [Artificial Intelligence for Science in Quantum, Atomistic, and Continuum Systems](https://arxiv.org/abs/2307.08423)（2023.07）- 63 名の貢献者による科学スケール横断の統一技術サーベイ
- [From Automation to Autonomy: A Survey on Large Language Models in Scientific Discovery](https://arxiv.org/abs/2505.13259)（2025.05）- 3 段階のタクソノミー（ツール、アナリスト、サイエンティスト）
- [From AI for Science to Agentic Science: A Survey on Autonomous Scientific Discovery](https://arxiv.org/abs/2508.14111)（2025.08）- ライフサイエンス、化学、材料、物理にわたるエージェント型科学の包括的サーベイ
- [Agentic AI for Scientific Discovery: A Survey of Progress, Challenges, and Future Directions](https://arxiv.org/abs/2503.08979)（2025.03）- 科学における AI エージェントの包括的レビュー
- [Towards Scientific Intelligence: A Survey of LLM-based Scientific Agents](https://arxiv.org/abs/2503.24047)（2025.03）- 科学的 AI エージェントシステム

#### 科学大規模言語モデル  
- [A Comprehensive Survey of Scientific Large Language Models and Their Applications](https://arxiv.org/abs/2406.10833)（2024.06）- 各領域にわたる 260 以上の科学 LLM
- [A Survey of Scientific Large Language Models: From Data Foundations to Agent Frontiers](https://arxiv.org/abs/2508.21148)（2025.08）- 科学 LLM をデータ中心に概観
- [Scientific Large Language Models: A Survey on Biological & Chemical Domains](https://arxiv.org/abs/2401.14656)（2024.01）- ドメイン特化型の科学 LLM

#### 科学的機械学習
- [Scientific Machine Learning through Physics-Informed Neural Networks: Where we are and What's next](https://arxiv.org/abs/2201.05624)（2022.01）- PINN の包括的レビュー
- [Physics-Informed Neural Networks and Extensions](https://arxiv.org/abs/2408.16806)（2024.08）- PINN の最近の進展と変種
- [The frontier of simulation-based inference](https://www.pnas.org/doi/10.1073/pnas.1912789117)（PNAS 2020）- Cranmer らによる科学技術計算向け SBI の基礎的レビュー
- [From Theory to Application: A Practical Introduction to Neural Operators in Scientific Computing](https://arxiv.org/abs/2503.05598)（2025.03）- DeepONet、FNO、PCANet の実装重視のガイド
- [Architectures, variants, and performance of neural operators: A comparative review](https://www.sciencedirect.com/science/article/abs/pii/S0925231225011907)（2025）- DeepONet、積分核オペレータ、Transformer ベースのニューラルオペレータの体系的解析
- [Foundation Models for Environmental Science: A Survey](https://arxiv.org/abs/2504.04280)（2025.04）- 環境分野への応用
- [Foundation Models in Bioinformatics](https://academic.oup.com/nsr/article/12/4/nwaf028/7979309) - 生物学の基盤モデル
- [Foundation Models for Materials Discovery](https://www.nature.com/articles/s41524-025-01538-0)（2025）- 材料 AI に関する展望

#### 不確実性定量化
- [Uncertainty quantification in scientific machine learning: Methods, metrics, and comparisons](https://www.sciencedirect.com/science/article/abs/pii/S0021999122009652)（J. Comput. Phys. 2023）- Psaros らによる PINN とニューラルオペレータ向け UQ の包括的枠組み
- [A Survey on Uncertainty Quantification Methods for Deep Learning](https://arxiv.org/abs/2302.13425)（2023）- 不確実性の発生源の観点からの UQ 手法の体系的タクソノミー

#### 自動化と自走型実験室
- [Self-Driving Laboratories for Chemistry and Materials Science](https://pubs.acs.org/doi/10.1021/acs.chemrev.4c00055)（Chem. Rev. 2024）- SDL の技術、応用、インフラに関する 100 ページの包括的レビュー
- [Autonomous 'self-driving' laboratories: a review of technology and policy implications](https://royalsocietypublishing.org/doi/10.1098/rsos.250646)（Royal Soc. Open Sci. 2025）- 政策と安全の観点を含む技術レビュー

#### 政策と戦略的展望
- [Artificial Intelligence for Science](https://www.csiro.au/-/media/d61/ai4science-report/ai-for-science-report-2022.pdf)（CSIRO 2022）- 60 年間で科学分野の 98% に AI が普及したことを分析した画期的報告書
- [AI for Science 2025](https://www.nature.com/articles/d42473-025-00161-3)（Fudan University & Nature 2025）- 7 つの科学分野、28 の研究方向、90 以上の課題にわたる AI の変革的影響に関する包括的報告
- [AI in science evidence review](https://scientificadvice.eu/scientific-outputs/ai-in-science-evidence-review-report/)（European Scientific Advice 2024）- 研究における AI の影響に関する政策志向のエビデンスレビュー

### 🚀 AI サイエンティストと自律研究（2024-2025 のブレークスルー）
- [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292)（2024.08）- 初の完全自律型研究システム
- [The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search](https://arxiv.org/abs/2504.08066)（2025.04）- エージェント型木探索で強化された自律研究
- [AI-Researcher: Autonomous Scientific Innovation](https://arxiv.org/abs/2505.18705)（2025.05）- 文献から出版までの自律研究パイプラインと Scientist-Bench 評価フレームワーク
- [InternAgent: When Agent Becomes the Scientist -- Building Closed-Loop System from Hypothesis to Verification](https://arxiv.org/abs/2505.16938)（2025.05）- 閉ループの研究自動化により MLE-Bench で 1 位を獲得したマルチエージェントシステム
- [Autonomous Scientific Discovery Through Hierarchical AI Scientist Systems](https://arxiv.org/abs/2507.15951)（2025.07）- 自己進化するマルチエージェント研究システム
- [ChemCrow: Augmenting large-language models with chemistry tools](https://arxiv.org/abs/2304.05376)（2023.04）- 化学研究のための LLM エージェント
- [Autonomous chemical research with large language models](https://www.nature.com/articles/s41586-023-06792-0) - 自動化された化学実験
- [Coscientist: Autonomously planning and executing scientific experiments](https://www.nature.com/articles/s41586-023-06792-1) - ロボット実験室の自動化
- [The AutoResearch Moment: From Experimenter to Research Director](https://www.preprints.org/manuscript/202603.1329)（2026.03）- 自律研究における主張のガバナンスに関するポジションペーパーで、エージェント駆動型科学を評価するための「研究ディレクター」バンドル（目的シート、発見トレース、検証台帳、来歴バンドル）を提案しています

### 最近の進展と領域応用
- [AlphaFold: Protein Structure Prediction](https://www.nature.com/articles/s41586-021-03819-2)
- [AI for Materials Discovery](https://www.nature.com/articles/s41578-023-00540-6) 
- [Large Language Models in Chemistry](https://arxiv.org/abs/2402.05852)（2024.02）
- [Cell2Sentence: Teaching Large Language Models the Language of Biology](https://arxiv.org/abs/2405.06147)（ICML 2024）- 単一細胞トランスクリプトミクス向けの LLM
- [Scaling Large Language Models for Next-Generation Single-Cell Analysis](https://www.biorxiv.org/content/10.1101/2025.04.14.648850v2)（2025.04）- 270 億パラメータの生物学的言語モデル
- [Boltz-1: Democratizing Biomolecular Interaction Modeling](https://www.biorxiv.org/content/10.1101/2024.11.19.624167v2)（bioRxiv 2024）- AlphaFold3 級の精度を達成した初の完全オープンソースモデル
- [MOOSE: Large Language Models for Automated Open-domain Scientific Hypotheses Discovery](https://arxiv.org/abs/2309.02726)（ACL 2024）- LLM が新規かつ妥当な科学仮説を生成できることを示した最初の研究で、ICML ベストポスター賞を受賞
- [Earth-Agent: Unlocking the Full Landscape of Earth Observation with Agents](https://arxiv.org/abs/2509.23141)（2025.09）- 104 の専用ツールとマルチモーダル解析を備えた地球観測向け LLM エージェントフレームワーク
- [MedAgents: Large Language Models as Collaborators for Zero-shot Medical Reasoning](https://arxiv.org/abs/2311.10537)（ACL 2024）- ロールプレイ型 LLM エージェントによる医学推論の学際的協働フレームワーク
- [MedAgentGym: A Scalable Agentic Training Environment for Code-Centric Reasoning in Biomedical Data Science](https://arxiv.org/abs/2506.04405)（2025.06）- コード中心の推論に重点を置いた、生物医学 AI エージェント向けの専用学習環境
- [Paper2Web: Let's Make Your Paper Alive!](https://arxiv.org/abs/2510.15842)（2025.10）- 学術論文をインタラクティブなウェブサイトへと AI で変換し、包括的な評価フレームワークを備えた取り組み
- [DeepAnalyze: Agentic Large Language Models for Autonomous Data Science](https://arxiv.org/abs/2510.16872)（2025.10）- カリキュラムベースの学習を用いた、自律的データサイエンス向け初のエージェント型 LLM
- [Democratizing AI scientists using ToolUniverse](https://arxiv.org/abs/2509.23426)（2025.09）- 600 以上の科学ツールを用いて任意の LLM から AI サイエンティストを構築できる汎用エコシステム
- [TxAgent: An AI Agent for Therapeutic Reasoning Across a Universe of Tools](https://arxiv.org/abs/2503.10970)（2025.03）- 薬剤推論で 92.1% の精度を達成し、GPT-4o を 25.8% 上回る AI エージェント
- [Aviary: Training Language Agents on Challenging Scientific Tasks](https://arxiv.org/abs/2412.21154)（2024.12）- 科学的発見のための言語エージェント学習フレームワーク
- [Feynman-0 Flash: First Steps Toward Scalable RL on Science Tasks](https://arxiv.org/abs/2612.07814) (2026.12) - GLM-5.3-Flash をベースに物理学者が作成した物理研究タスクでプログラムによるテスト報酬のみで RL 学習した科学向けエージェンティックモデル。Terminal-Bench-Science で pass@1 10.0%（ベース 4.8%）を達成し、転移による向上の大半は物理学以外の分野に波及
- [Galactica: A Large Language Model for Science](https://arxiv.org/abs/2211.09085)（2022.11）

### 📈 評価とベンチマーク
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 4 分野の査読済み論文 44 本に由来する 102 の実行可能タスクとコンテナ化された評価
- [Scientist-Bench](https://github.com/HKUDS/AI-Researcher) - LLM エージェントが生成した研究成果を高品質な科学研究と比較するための包括的ベンチマーク
- [SciTrust: Evaluating the Trustworthiness of Large Language Models for Science](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-)（2024）- 科学 LLM の信頼性評価フレームワーク
- [SciBench: Evaluating College-Level Scientific Problem-Solving Abilities](https://arxiv.org/abs/2307.10635)（2023）- 科学推論のベンチマーク
- [ChartCoder Evaluation](https://aclanthology.org/2025.acl-long.363/) - グラフからコード生成までのベンチマーク

---
## 🔬 ドメイン特化型アプリケーション

### 🧬 生物学と医学

#### タンパク質・創薬
- [AtomWorks (RosettaCommons, bioRxiv 2025)](https://github.com/RosettaCommons/atomworks) - RosettaCommons によるオープンソースの「生体分子モデリング版 Torchvision」：atomworks.io は生体分子の構造と配列（mmCIF、PDB、FASTA、SMILES、MOL）を解析・クリーニング・変換し、biotite 上に構築された一貫した AtomArray 表現に統合します。atomworks.ml は深層学習パイプラインにおけるデータセットの特徴量変換およびサンプリング用に、組み合わせ可能な事前構築済み Transforms を提供します。RosettaCommons Foundry モデル（RF3、RFD3、ProteinMPNN）の学習・推論に共通する構造基盤です（DOI 10.1101/2025.08.14.670328、479+ スター、BSD-3-Clause、活発にメンテナンス中）
- [CryoDRGN](https://github.com/ml-struct-bio/cryodrgn) - ニューラルネットワークに基づくクライオ電子顕微鏡の不均一構造再構成で、単粒子像から連続的な3次元構造分布をモデル化します。CryoDRGN-ET は細胞内クライオ電子線トモグラフィーへと拡張されています（MIT CSAIL、Nature Methods 2021/2024）
- [ModelAngelo](https://github.com/3dem/model-angelo) - 深層学習を用いてクライオ電顕マップから原子モデルを自動構築するプログラムで、電子密度から高精度にタンパク質構造を迅速に de novo 決定できます（3DEM/EMBL、169+ stars）
- [Topaz (Nature Communications 2019)](https://github.com/tbepler/topaz) - クライオ電子顕微鏡向けの深層学習による粒子選択フレームワークで、positive-unlabeled 畳み込みニューラルネットワークを用いてマイクログラフ中のタンパク質粒子を競争力のある精度で検出し、完全教師ありのベースラインよりはるかに少ないラベル付き事例で学習できます。クライオ電顕構造決定パイプラインの自動化フロントエンドとして機能し、CryoSPARC/RELION のワークフローと併用され、事前学習済み汎用モデル、マイクログラフのノイズ除去、CPU/GPU 推論を備えています（Bepler Lab、MIT、222+ stars、GPL-3.0、2019-2026 継続的にメンテナンス）
- [AlphaFold](https://github.com/google-deepmind/alphafold) - タンパク質構造予測
- [AlphaFold3](https://github.com/google-deepmind/alphafold3) - タンパク質、核酸、低分子、イオン、翻訳後修飾を統一して生体分子構造を予測する AlphaFold 3 の推論パイプライン（Google DeepMind、Nature 2024）
- [AlphaFold Server](https://alphafoldserver.com/) - Google DeepMind と Isomorphic Labs による無料で使いやすいウェブプラットフォームで、AlphaFold 3 による生体分子の構造と相互作用の予測を実行できます。ローカル環境を持たない研究者でも、検索可能なプロテオームインターフェースを通じてタンパク質、核酸、低分子、イオン、翻訳後修飾をモデリングできます（2024）
- [AlphaProteo](https://github.com/google-deepmind/alphaproteo) - 高親和性タンパク質バインダーの de novo 設計のための深層学習システムで、扱いの難しい細胞内タンパク質を含む多様な標的クラスで強い結合を達成し、従来のウェットラボスクリーニングより大幅に高い成功率を示します（Google DeepMind、Nature 2024）
- [AlphaPulldown](https://github.com/KosinskiLab/AlphaPulldown) - AlphaFold-Multimer と AlphaFold 3 によるプロテオーム規模のタンパク質間相互作用スクリーニングの自動化パイプラインで、柔軟な入力（UniProt ID、FASTA、残基領域、マルチマー、AF3 JSON 特徴）とヒット優先順位付けのための統合下流解析をサポートします（Kosinski Lab、EMBL、Nature Protocols 2024、317+ stars、GPL-3.0）
- [RareFold](https://github.com/PatrickBryant1/RareFold) - 非天然アミノ酸を含むタンパク質の構造予測と設計を可能にし、合成生物学の構築物や拡張遺伝暗号系を AI でモデリングできます（133+ stars、2025）
- [ColabFold (2025 Updates)](https://github.com/sokrypton/ColabFold) - AF3 JSON エクスポートとデータベース更新に対応した AlphaFold/ESMFold の利用しやすい実装
- [OpenFold](https://github.com/aqlaboratory/openfold) - 学習可能でメモリ効率の高い AlphaFold2 の PyTorch 再実装・再学習版で、学習ダイナミクスと分布外汎化について新たな洞察を提供します。多くの下流のタンパク質構造予測・設計パイプラインを支えるオープンソースの AlphaFold2 バックボーンとして広く使われています（Columbia AlQuraishi Lab & OpenFold Consortium、Nature Methods 2024）
- [OpenFold3](https://github.com/aqlaboratory/openfold-3) - AlphaFold3 を再現した完全オープンソース（Apache 2.0）の生体分子構造予測モデルで、学術・商用ともに無料で利用できます（Columbia AlQuraishi Lab & OpenFold Consortium、2025）
- [Protenix](https://github.com/bytedance/Protenix) - AlphaFold 3 の学習可能な PyTorch 再実装
- [HelixFold3](https://github.com/PaddlePaddle/PaddleHelix/tree/dev/apps/helixfold3) - 百度が PaddlePaddle で AlphaFold3 をオープンソース実装したもので、PaddleHelix バイオコンピューティング基盤内で、タンパク質、核酸、リガンド、イオン、翻訳後修飾にわたる統一的な生体分子構造予測のための事前学習済み重みと推論パイプラインを提供します（Baidu、bioRxiv 2024）
- [RoseTTAFold-All-Atom](https://github.com/baker-laboratory/RoseTTAFold-All-Atom) - タンパク質-核酸-低分子-金属イオン複合体に対する全原子生体分子構造予測で、タンパク質を超えた共有結合修飾や会合体の正確なモデリングを可能にします（Baker Lab、Science 2024）
- [Chai-1](https://github.com/chaidiscovery/chai-lab) - 生体分子構造予測（タンパク質、低分子、DNA、RNA、グリカン）のためのマルチモーダル基盤モデルで、各ベンチマークで SOTA を達成し、MSA/テンプレートの任意サポートを備えています（Chai Discovery、2024）
- [Chai-2 (Chai Discovery, 2025)](https://github.com/chaidiscovery/chai-lab) - 生体分子構造予測のための次世代マルチモーダル基盤モデルで、CASP16 で 1 位となり、CASP16 データセットで AlphaFold 3 を上回り、抗体-抗原およびタンパク質-タンパク質複合体で大きな改善を示します。重みは公開され、無料のウェブインターフェースも提供されています（リポジトリ 2K+ stars）
- [IntelliFold](https://github.com/IntelliGen-AI/IntelliFold) - タンパク質、核酸、複合体にわたる汎用および専門的な生体分子構造予測のための制御可能な基盤モデルで、対話的な予測ワークフロー向けの公開ウェブサーバーを備えています（IntelliGen AI、223+ stars、Apache 2.0、2025）
- [SimpleFold (Apple, arXiv 2025)](https://github.com/apple/ml-simplefold) - 汎用 Transformer 層のみを用いたフローマッチングによるタンパク質フォールディングモデルで、3B パラメータにスケールし、860 万以上の蒸留構造で学習されています。複雑なドメイン特化アーキテクチャへの依存に疑問を投げかけ、PyTorch と MLX のバックエンドをサポートし、モデル規模は 100M から 3B パラメータです（985+ stars、MIT License）
- [NeuralPLexer](https://github.com/zrqiao/NeuralPLexer) - マルチスケール深層生成モデルによる状態特異的なタンパク質-リガンド複合体構造予測で、分子相互作用をコンホメーション状態に配慮してモデリングできます（329+ stars、2024）
- [Boltz](https://github.com/jwohlwend/boltz) - AlphaFold3 級の精度を達成した初の完全オープンソースモデルで、結合親和性予測は 1000 倍高速です（MIT）
- [Boltz-2 (MIT & Recursion, 2025)](https://github.com/jwohlwend/boltz) - タンパク質-リガンド複合体構造と結合親和性を単一のフレームワークで同時に予測する次世代生体分子基盤モデルです。FEP+ ベンチマークで約 20 秒で FEP 級の精度（Pearson 相関約 0.62）を達成し、CASP16 の親和性チャレンジですべての手法を上回り、MF-PCBA のヒット探索スクリーニングで平均適合率を 2 倍にします（MIT License）
- [BoltzGen](https://arxiv.org/abs/2511.18345) - 生成モデルによる de novo タンパク質バインダー設計で、試験した新規標的の 66% でナノモル級の結合を達成します（MIT、2025）
- [Proteina-Complexa](https://github.com/NVIDIA-Digital-Bio/Proteina-Complexa) - テスト時最適化を伴うフローベースの生成モデルによる原子レベルのタンパク質バインダー設計で、バインダーベンチマークで SOTA です（ICLR 2026 Oral、NVIDIA）
- [PXDesign (ByteDance, 2025)](https://github.com/bytedance/PXDesign) - Protenix 基盤モデルに基づく高速・モジュール式・高精度の de novo タンパク質バインダー設計で、多様な標的で 17〜82% のナノモルヒット率を達成し、AlphaProteo や RFdiffusion などの従来手法より 2〜6 倍改善しています（229+ stars、Apache 2.0）
- [ODesign (OTeam-AI4S, 2025)](https://github.com/OTeam-AI4S/ODesign) - 全対全の生体分子相互作用設計のための全原子生成的ワールドモデルで、タンパク質、核酸、低分子、環状ペプチドのモダリティ横断的な生成をエピトープレベルの細かい制御で可能にし、モダリティ特化ベースラインより 2〜4 桁高速な設計スループットを実現します（316+ stars、Apache 2.0）
- [OpenDDE (Aureka Research, 2026)](https://github.com/aurekaresearch/OpenDDE) - 共フォールディングを創薬におけるタンパク質、核酸、低分子の構造予測・設計・最適化のスケーラブルなエンジンに変える、オープンソースの全原子生体分子基盤モデルです。PXMeter-AB、FoldBench-AB、2026ARK-AB の抗体-抗原ベンチマークで 1 位を獲得しています（263+ stars、Apache 2.0）
- [La-Proteina (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/la-proteina) - タンパク質のアミノ酸配列と、主鎖・側鎖を含む完全な原子構造を同時生成する部分的潜在フローマッチングモデル（2025）
- [Proteina (NVIDIA, ICLR 2025 Oral)](https://github.com/NVIDIA-Digital-Bio/proteina) - 階層的なフォールドクラスラベルを条件として用いる大規模フローベースのタンパク質主鎖生成器で、調整されたスケーラブルな Transformer アーキテクチャにより制御可能な de novo タンパク質設計を可能にします（264+ stars）
- [xfold](https://github.com/Shenggan/xfold) - AlphaFold3 を民主化：タンパク質構造予測研究を加速する PyTorch 再実装
- [MegaFold](https://github.com/Supercomputing-System-AI-Lab/MegaFold/) - AlphaFold3 の学習を加速するクロスプラットフォームのシステム最適化で、1.73 倍の高速化と 1.23 倍のメモリ削減を実現
- [BioNeMo Inference Runtime (NVIDIA BioNeMo, 2026)](https://github.com/NVIDIA-BioNeMo/BioNeMo-Inference-Runtime) - 生体分子構造予測・設計向けの GPU 高速化推論ランタイム。Boltz-1/2（親和性予測を含む）、OpenFold2/3、Protenix、RFProteína を融合 CUDA/CuTeDSL カーネル、CUDA グラフ、TensorRT エンジンビルド不要の GPU 常駐特徴量化・リサイクリングを備えた 5 段階の FASTA/MSA-to-PDB/mmCIF パイプラインに統合し、H100 上でリファレンス PyTorch `torch.compile`/eager 比で OpenFold3 6.27x/8.20x、Boltz-2 3.81x/6.35x の幾何平均高速化を達成。PyPI パッケージ `bionemo-ir` として配布（90+ スター、Apache 2.0）
- [Biomolecular Inference Optimization Kits (Anthropic, 2026)](https://github.com/anthropics/uplifting-biomolecular-modeling) - オープンなタンパク質・ゲノミクス ML ツール向けの 36 個のドロップイン推論最適化キット — 共折りたたみ（AlphaFold3、Boltz-2、OpenFold3、Protenix v1/v2、Chai-1、RoseTTAFold3、OpenDDE）、バインダー・バックボーン設計（RFdiffusion1/3、Proteina-Complexa、Genie 3、BoltzGen、BindCraft、PXDesign）、タンパク質・ゲノム言語モデル（ProteinMPNN、ESMFold2、ESMC、Evo 2）、制御ゲノミクス（Enformer、Borzoi、ChromBPNet、GPN-Star）を網羅 — 融合 CUDA/Triton/XLA カーネル（FlashPairformer、三角アテンション／乗算）、統一された `off`/`exact`/`fast`/`big` モード（`exact` ではビット完全一致出力、H100 の `big` モードは単一 GPU で最大 3,000 Boltz-2 トークンまたは 6,000 OpenFold3 トークンに対応）、マルチ GPU 分割（`--n_gpu P`）を備えた共通ランタイムを共有し、H100 80 GB 向けにバージョン固定された Docker/Apptainer/venv スタックとして提供（416+ スター、Apache 2.0）
- [Graphormer](https://github.com/microsoft/Graphormer) - 分子モデリングのための汎用深層学習バックボーン
- [DiffDock](https://github.com/gcorso/DiffDock) - 拡散ベースの分子ドッキングで、ブラインドドッキングにおいて SOTA を達成します。リガンドポーズ予測を SE(3) 上の生成的拡散として扱い、DiffDock-L アップデートで汎化性能を改善しています（MIT CSAIL、ICLR 2023）
- [GNINA](https://github.com/gnina/gnina) - AutoDock Vina を畳み込みニューラルネットワークのスコア関数で拡張した分子ドッキングの深層学習フレームワークで、多様な標的クラスで優れた仮想スクリーニングのエンリッチメントとポーズ予測を達成します。創薬の構造ベース設計で広く採用されています（J. Cheminformatics、915+ stars、継続的にメンテナンス）
- [DynamicBind (NeurIPS 2024)](https://github.com/luwei0917/DynamicBind) - リガンド特異的なタンパク質-リガンド複合体構造を、動的な受容体コンホメーションの柔軟性とともに予測する深い等変生成モデルで、柔軟なタンパク質標的に対する正確なドッキングを可能にします
- [PLACER](https://github.com/baker-laboratory/PLACER) - 完全に原子レベルで動作するグラフニューラルネットワークで、タンパク質-リガンドのコンホメーションアンサンブル予測とドッキングを行い、高速な確率的デノイジングで多様な解を生成してコンホメーションの不均一性をモデル化します（Baker Lab、bioRxiv 2025）
- [targetdiff](https://github.com/guanjq/targetdiff) - 標的認識型分子生成のための 3D 等変拡散（ICLR2023）
- [DiffSBDD (Nature Machine Intelligence 2024)](https://github.com/arneschneuing/DiffSBDD) - 構造ベース創薬のための E(3) 等変拡散モデルで、連続的な原子座標と離散的な原子・結合種を同時にデノイズし、タンパク質結合ポケットの形状を条件として 3D 分子を生成します。スキャフォールドホッピングやリンカー設計のワークフローを可能にし、CrossDocked2020 ベンチマークで強い結合親和性と妥当性を示します（MIT、534+ stars、多数引用）
- [SeFMol (Science Advances 2026)](https://github.com/ispc-lab/SeFMol) - 強化学習を用いた構造ベース創薬のための半柔軟分子拡散モデルで、20 倍高速なサンプリングを達成し、分子設計のためのノーコードウェブプラットフォームを提供します（ISPC Lab、同済大学、2026）
- [LDDM (bioRxiv 2026)](https://github.com/LPDI-EPFL/lddm) - 合成可能な構造ベース創薬のための統一的なポケット条件付き 3D 生成モデルで、de novo 設計、フラグメント成長と連結、ドッキング、共有結合リガンドの部分ドッキング、局所的にプログラム可能な設計を単一モデルでカバーします。仮想化学空間における合成可能な生成は、前向きなリガンド設計ケーススタディで検証されています。モデルとデータは Zenodo で公開（EPFL LPDI、105+ stars、MIT License、2026）
- [ShEPhERD-2 (MIT Coley Lab, bioRxiv 2026)](https://github.com/coleygroup/shepherd2) - 分子設計のための合成可能な言語として、明示的な相互作用プロファイル（形状、静電相互作用、ファーマコフォア）を条件とする 3D 分子生成拡散モデル。ファーマコフォアの優先順位付け、部分構造制約、複数プロファイルの組み合わせによる生物等排フラグメントの融合、デュアルターゲット設計、選択性エンジニアリング、モダリティジャンプをサポートします。HuggingFace 重み、xTB 緩和を含む CLI/Python API、MolGenBench/MOSES 評価スクリプトを同梱（[bioRxiv 2026.09.10.750648](https://doi.org/10.64898/2026.09.10.750648)、72+ stars、MIT License）
- [ReQFlow](https://github.com/AngxiaoYue/ReQFlow) - 効率的なタンパク質主鎖生成のための Rectified Quaternion Flow で、RFDiffusion より 37 倍高速、設計可能性 0.972（ICML 2025）
- [AlphaFlow](https://github.com/bjing2016/alphaflow) - フローマッチングで AlphaFold をファインチューニングし、タンパク質のコンホメーションアンサンブルを生成します。実験的な PDB 状態と生理的温度での分子動力学アンサンブルの両方をカバーし、ESMFlow 変種も含みます（MIT、526+ stars、2024）
- [BioEmu](https://github.com/microsoft/bioemu) - タンパク質の平衡コンホメーションを MD シミュレーションより 10 万倍高速にサンプリングする Microsoft の生成モデルで、単一の GPU 上でドメイン運動、局所的なアンフォールディング、隠れた結合ポケットを予測します（Science 2025）
- [STARLING (Holehouse Lab, Nature 2026)](https://github.com/idptools/starling) - 配列から天然変性タンパク質および領域の粗視化コンホメーションアンサンブルを予測する潜在空間確率的デノイジング拡散モデルで、GPU/CPU 推論、トラジェクトリのエクスポート、FAISS ベースの類似検索を備えています（67+ stars、LGPL-3.0）
- [dynamicPDB (AAAI 2025)](https://github.com/fudan-generative-vision/dynamicPDB) - 新しいデータセットと SE(3) モデル拡張により、動的挙動と物理的性質をタンパク質構造に統合した動的タンパク質データバンクで、タンパク質のコンホメーション景観をより豊かに理解できます（復旦大学、784+ stars）
- [ProteinMPNN](https://github.com/dauparas/ProteinMPNN) - 主鎖構造からの深層学習ベースのタンパク質配列設計（インバースフォールディング）で、配列回復率 52.4%（Rosetta は 32.9%）を達成し、現代のタンパク質設計パイプラインの中核ツールです（Baker Lab、Science 2022）
- [LigandMPNN](https://github.com/dauparas/LigandMPNN) - 低分子リガンド、金属イオン、核酸の文脈でタンパク質配列を設計する ProteinMPNN の拡張で、結合部位のエンジニアリングや補因子の再設計を可能にします（Baker Lab）
- [ColabDesign](https://github.com/sokrypton/ColabDesign) - Google Colab 経由で利用できるタンパク質設計プラットフォームで、AlphaFold2、RoseTTAFold、ProteinMPNN を統合し、de novo ハルシネーション、固定主鎖設計、バインダー設計を可能にします（Sergey Ovchinnikov、2022+）
- [BindCraft](https://github.com/martinpacesa/BindCraft) - AlphaFold2 の逆伝播、MPNN、PyRosetta を用いた、シンプルで正確な de novo タンパク質バインダー設計パイプラインで、バインダー発見を自動化します（bioRxiv 2024）
- [BindCraft2](https://github.com/PacesaLab/BindCraft2) - BindCraft の後継として、de novo ミニタンパク質、大型バインダー、直鎖・環状ペプチド、ホモオリゴマー、マルチドメインバインダー、抗体フォーマット（VHH、scFv、Fab）、さらにアンキリンリピートスキャフォールドを 1 つのプリセット駆動ワークフローに統合。AlphaFold2 配列最適化と ProteinMPNN リデザイン、独立した AlphaFold モデル評価、構造・界面フィルターを組み合わせ、段階的 JSON 設定、ホットスポットターゲティング、任意の VHH ヒト化、PDB/mmCIF/FASTA 入力に対応（チューリッヒ大学 Pacesa Lab、Zenodo DOI 10.5281/zenodo.24438235、490+ スター、ホスティング制限付きソース公開ライセンス、2026）
- [Genie 2](https://github.com/aqlaboratory/genie2) - マルチモチーフのスキャフォールディング機能を備えたスケーラブルなタンパク質構造設計のための拡散モデルで、SE(3) 等変アテンションと大規模データ拡張により、設計可能性・多様性・新規性で最先端を達成します（AlQuraishi Lab、2024）
- [Genie 3 (AlQuraishi Lab, 2026)](https://github.com/aqlaboratory/genie3) - タンパク質設計のための高速な全原子 SE(3) 等変拡散モデルで、無条件生成、モチーフスキャフォールディング、バインダー設計で最先端の性能を達成しつつ、等変アーキテクチャの計算効率を維持します（bioRxiv 2026）
- [Chroma](https://github.com/generatebio/chroma) - 拡散モデリング、等変グラフニューラルネットワーク、条件付き確率場を用いて多様な全原子構造を効率的にサンプリングする、プログラム可能なタンパク質設計の生成モデルです。サブ構造、対称性、形状、ニューラルネットワーク予測のための組み合わせ可能な条件付け器による条件付き生成をサポートし、結晶学的に検証されています（Generate Biomedicines、Nature 2023）
- [EvoDiff](https://github.com/microsoft/evodiff) - 進化的規模のデータベース上での生成的タンパク質配列設計のための離散拡散フレームワークで、無条件生成、進化に導かれた条件付き設計、モチーフスキャフォールディング、天然変性領域の生成を順序非依存の自己回帰拡散でサポートし、構造事前分布なしで配列のみからのタンパク質設計を可能にします（Microsoft Research、Nature Communications 2024）
- [DISCO](https://github.com/DISCO-design/DISCO) - 化学の DNA エンコードを可能にする汎用マルチモーダルタンパク質設計フレームワークで、プログラム可能な酵素設計と拡散ベースの生成モデリングによる多様なタンパク質生成を実現します（190+ stars、Apache 2.0、2026）
- [SwitchCraft](https://github.com/bjing2016/switchcraft) - 構造予測モデルでパラメータ化された構成可能な設計制約を通じた逆伝播により、状態スイッチングタンパク質を設計するプログラマティックなフレームワークです。任意の低分子アナライトに対するアロステリック制御因子や蛍光バイオセンサーの de novo 設計を可能にします（79+ stars、MIT License、ICML 2026）
- [RFdiffusion3](https://github.com/RosettaCommons/RFdiffusion) - タンパク質構造設計のための最新の RFdiffusion で、10 倍の高速化と原子レベルの精度を実現します（2025 年 12 月）
- [RFD4-Proteina (Baker Lab × NVIDIA, 2026)](https://github.com/RosettaCommons/RFD4-Proteina) - 配列-構造の共同設計を伴う生体分子設計のためのフローマッチング基盤モデルで、モノマー、タンパク質および DNA バインダー、抗体とナノボディ、酵素とモチーフスキャフォールディング、低分子ポケットをカバーします。注釈付き CIF 入力やテキストベースの YAML 仕様（固定モチーフ、ホットスポット、埋没、水素結合）による豊富な条件付け、構造予測オラクルで採点される報酬誘導ビームサーチ、既存構造を精緻化・多様化する部分拡散を備えています。PyPI パッケージ、Hugging Face の重み・データセット・Diffusers パイプライン、ブラウザの Studio Spaces を提供します（bioRxiv 2026、637+ stars、BSD-3-Clause）
- [RFantibody](https://github.com/RosettaCommons/RFantibody) - RFdiffusion 上に構築された構造ベースの de novo 抗体設計パイプラインで、標的特異的抗体を計算的に生成します（RosettaCommons、2025）
- [IgGM](https://github.com/TencentAI4S/IgGM) - 機能的な抗体・ナノボディ設計のための生成的基盤モデルで、de novo 生成、親和性成熟、逆設計、構造予測、ヒト化をサポートします（Tencent AI4S、ICLR 2025）
- [DrugAssist](https://github.com/blazerye/DrugAssist) - LLM ベースの分子最適化ツール
- [GenMol](https://github.com/NVIDIA-Digital-Bio/genmol) - マスク付き離散拡散と分子コンテキスト誘導によるフラグメントベース生成を用いた、ICML 2025 の創薬ジェネラリスト（NVIDIA）
- [FoldBack (AISciLab, 2026)](https://github.com/AISciLab/FoldBack) - タンパク質言語モデルのマルチモーダルアダプターチューニング（ESMC + ProteinMPNN 特徴）を通じて受容体の配列と構造をコンテキストとして扱う、標的認識型ペプチド設計フレームワークです。強化学習ベースの 3D 動的フィードバック（ESMFold 構造評価）により非現実的なペプチドコンホメーションを抑制します。ペプチド-標的親和性、構造品質、物理化学的性質、多様性、新規性をカバーする体系的な評価パイプラインを備えています（142+ stars、Apache 2.0、2026）
- [REINVENT](https://github.com/MolecularAI/Reinvent) - Transformer アーキテクチャを用いた、de novo 分子設計のための産業グレードの強化学習ベース生成プラットフォームで、多目的最適化、スキャフォールド装飾、カリキュラム学習をサポートします（AstraZeneca MolecularAI、REINVENT 4、2024）
- [mint](https://github.com/VarunUllanat/mint) - タンパク質間相互作用の言語を学ぶ
- [Mol-Instructions](https://github.com/zjunlp/Mol-Instructions) - 化学・生物学 LLM 向けの大規模生体分子インストラクションデータセット（ICLR2024）
- [Uni-Mol](https://github.com/deepmodeling/Uni-Mol) - 2 億 900 万のコンホメーションを備えた汎用 3D 分子事前学習フレームワークで、Uni-Mol2 では 8 億のコンホメーション上で 11 億パラメータにスケールし、分子性質予測、ドッキング、量子化学に用いられます（ICLR 2023、NeurIPS 2024）
- [ChemBERTa](https://github.com/seyonechithrananda/bert-loves-chemistry) - 化学言語モデル
- [DeepChem](https://github.com/deepchem/deepchem) - 化学のための機械学習
- [TorchDrug](https://github.com/DeepGraphLearning/torchdrug) - 創薬のための強力で柔軟な機械学習プラットフォームで、PyTorch バックエンドによる分子性質予測、生成モデル、知識グラフ推論、反応予測の包括的なツールを提供します（1.5K+ stars）
- [DeepMol](https://github.com/BioSystemsUM/DeepMol) - 創薬ワークフローのための統合 ML/DL フレームワークで、RDKit、DeepChem、scikit-learn を SHAP による説明性とともに統合します
- [Chemprop](https://github.com/chemprop/chemprop) - 分子性質予測、ADMET モデリング、反応予測のためのメッセージパッシングニューラルネットワークで、MoleculeNet で SOTA を達成し、製薬の創薬で広く使われています（MIT、2.3K+ stars）
- [KERMT (NVIDIA BioNeMo, arXiv 2025/2026)](https://github.com/NVIDIA-BioNeMo/KERMT) - 低分子医薬品の物性予測（ADMET および速度論）向けの事前学習済み Graph-Transformer モデル。GROVER をマルチ GPU 分散事前学習、タスク親和性グループ化マルチタスクファインチューニング、および cuik-molmaker による GPU 高速化特徴量化で拡張。HuggingFace で対照学習済み重み NV-KERMT-70M v2.1 を公開し、KERMT ベースライン比で Biogen 7.6%、ExpansionRX 9.9%、ChEMBL-MT 9.5% の精度向上を達成。さらに 2 種類のマルチタスク ADMET ベンチマーク分割とエージェントスキルを提供（109+ stars、コードは Apache 2.0 / 重みは NVIDIA Open Model Agreement）
- [Madrigal (Harvard Zitnik Lab, arXiv 2025)](https://github.com/mims-harvard/Madrigal) - 前臨床データから薬剤併用の臨床アウトカムを予測する統合マルチモーダルモデル。21,842 化合物の分子構造、ナレッジグラフ、細胞生存率、トランスクリプトミクスの各モダリティを共通の潜在空間に整列させ、一部のモダリティでしか観測されていない薬剤でも併用アウトカムを予測可能。専門家キュレーション 158 件および患者報告 795 件の併用アウトカムで学習され（[arXiv 2503.02781](https://arxiv.org/abs/2503.02781)）、臨床試験群の直接比較 28 件中 25 件（好中球減少症・貧血・脱毛症・低血糖の発症率）に加え、縦断患者コホート、独立した腫瘍学コホート、AML 患者由来異種移植モデルで検証済み。DrugBank/TWOSIDES の事前計算済み正規化ランク予測スコア、Harvard Dataverse 経由のモダリティ事前学習・ファインチューニング済みチェックポイント、クイックスタートノートブックを提供（45+ スター、MIT ライセンス、継続メンテナンス中）
- [RDKit](https://github.com/rdkit/rdkit) - ケモインフォマティクスツールキット
- [ParetoMol (Digital Discovery 2026)](https://github.com/IlkhamFY/paretomol) - 査読付き（DOI 10.1039/D6DD00366D）のブラウザベース・ワークベンチ。医薬品様分子の多目的パレートフロンティア解析を、サーバーへのアップロードなしで RDKit.js により完全にクライアントサイドで実行でき、CLI パッケージと MCP／エージェント用ベンチマーク環境を備えます。内蔵の ParetoADMET モデルは 22 の TDC ADMET エンドポイントでベンチマーク評価されています（10+ スター、MIT License、2026）
- [nvMolKit (NVIDIA BioNeMo, 2025)](https://github.com/NVIDIA-BioNeMo/nvMolKit) - 分子類似性、コンホマー生成、幾何緩和などの計算化学の主要タスク向けの高性能 GPU 加速ライブラリで、創薬や分子モデリングのワークフローを加速するために設計されています（264+ stars、Apache 2.0）
- [Open Targets](https://www.opentargets.org/) - 創薬標的の体系的同定と優先順位付けのためのオープンソースデータ統合プラットフォームで、EMBL-EBI、Wellcome Sanger Institute、製薬パートナーの遺伝学、ゲノミクス、化学、薬理学のデータを組み合わせ、治療薬の発見を加速します
- [ESM3](https://github.com/evolutionaryscale/esm) - タンパク質の配列・構造・機能を同時に推論する 980 億パラメータのフロンティア生成モデルで、27 億 8000 万のタンパク質で学習されています。既知の GFP との配列同一性がわずか 58% の新規蛍光タンパク質（esmGFP）を生成しました（EvolutionaryScale、2024）
- [ESM Cambrian / ESMC (EvolutionaryScale & Chan Zuckerberg Biohub, arXiv 2025)](https://github.com/Biohub/esm) - 数十億のタンパク質配列で学習されたフロンティアタンパク質言語モデル（300M/600M/6B）で、ESM2 を超える新たな教師なしスケーリングのフロンティアを確立し、長距離の構造理解が創発します。ESMFold2 構造予測（Foldbench のタンパク質間・抗体-抗原複合体で SOTA の DockQ 通過率、実験室で検証された de novo バインダー/scFv 設計プロトコル）と、68 億のタンパク質を疎オートエンコーダで解釈可能なワールドモデル特徴でマッピングする ESM Atlas を備えています（2.9K+ stars、2025-2026）
- [ProtTrans](https://github.com/agemagician/ProtTrans) - 数千の GPU と Google TPU 上で Transformer アーキテクチャを用いて学習された最先端のタンパク質事前学習言語モデルで、タンパク質性質予測、特徴抽出、多様な下流タスクへの転移学習を可能にします（1.3K+ stars、MIT、2020-2026）
- [ProGen3 (Profluent, 2025)](https://github.com/profluent-ai/progen3) - Profluent の ProGen3 タンパク質言語モデルファミリーの公開版で、配列・構造条件付き生成をサポートする PMC-15B を含み、タンパク質設計、ゼロショット適応度予測、抗体エンジニアリングで、適応度とドッキングのベンチマークにおいて最先端の性能を示します（114+ stars、Apache 2.0）
- [ProstT5 (NAR Genomics and Bioinformatics 2024)](https://github.com/mheinzinger/ProstT5) - タンパク質配列と構造の間を翻訳するバイリンガルなタンパク質言語モデルで、Foldseek の 3Di 構造アルファベットを用いて 1700 万の AlphaFoldDB 構造で ProtT5-XL からファインチューニングされています。配列から構造への予測、構造から配列への逆フォールディング、統一的なタンパク質表現学習を可能にします（RostLab、310+ stars）
- [ESMFold](https://github.com/facebookresearch/esm) - ESM モデルからのタンパク質構造予測
- [SaProt](https://github.com/westlake-repl/SaProt) - 3D 構造語彙（Foldseek）を用いて配列-構造の共同事前学習を行う構造認識型タンパク質言語モデルで、タンパク質エンジニアリングと適応度予測のベンチマークで SOTA を達成します（ICML 2024、西湖大学 & Repl）
- [InterPLM (Nature Methods 2025)](https://github.com/ElanaPearl/InterPLM) - 疎オートエンコーダを通じてタンパク質言語モデルにおける解釈可能な特徴を発見し、タンパク質エンジニアリングと設計のための PLM 表現の機構的理解を可能にします（288+ stars、MIT License）
- [AiCE (Cell 2025)](https://github.com/ScorpioLea/AiCE) - 構造的・進化的制約をタンパク質逆フォールディングモデルに統合してタンパク質機能を最適化する AI 支援の変異提名アプローチで、ProteinMPNN、LigandMPNN、ESM-IF1、SaProt と互換です（中国科学院、359+ stars）
- [EVOLVEpro](https://github.com/mat10d/EvolvePro) - 少数ショットの能動学習を用いてタンパク質活性を最適化する in silico 定向進化フレームワークで、最小限の実験データで迅速なタンパク質エンジニアリングを可能にします（352+ stars、2023）
- [MULTI-evolve (Arc Institute, Science 2026)](https://github.com/ArcInstitute/MULTI-evolve) - 複雑な多重変異タンパク質をエンジニアリングするためのラボ・イン・ザ・ループ型定向進化フレームワークです。タンパク質言語モデルのゼロショットアンサンブルが単一変異を提名し、実験で測定した単一/二重変異の適応度が、相乗的な 5〜7 以上の変異組み合わせへ外挿するニューラルネットワークを学習させます。さらに MULTI-assembly が遺伝子合成用のニッキングベース変異オリゴを生成し、約 200 回の測定という少ない実験でエンジニアリングキャンペーンを 1 ラウンドに圧縮します。APEX で 100 倍超、dCasRx で 10 倍の触媒活性向上、抗 CD122 抗体での多目的な改善により検証されています（Science、DOI 10.1126/science.aea1820、96+ スター、Apache 2.0）
- [DPLM (ByteDance, ICML 2024 / ICLR 2025)](https://github.com/bytedance/dplm) - タンパク質配列と構造に対する多様な生成・予測能力を示す拡散タンパク質言語モデルのファミリーで、マルチモーダル共生成、条件付きフォールディング、逆フォールディング、モチーフスキャフォールディング、表現学習を含み、事前学習済み重みと学習スクリプトを公開しています（327+ stars、ICML 2024、ICLR 2025、ICML 2025 Spotlight）
- [Foldseek](https://github.com/steineggerlab/foldseek) - 学習された 3Di 構造アルファベット（VQ-VAE）を用いた高速で正確なタンパク質構造検索で、三次相互作用を構造トークンに離散化し、配列検索の速度でタンパク質宇宙規模の構造アラインメントを可能にします（DALI/TM-align より 4〜5 桁高速）。SaProt、ESMAtlas 検索、AFDB クラスタリングパイプラインなど多くの AI4S ツールを支えています（Steinegger Lab、Nature Biotechnology 2023）
- [ImmunoStruct (Nature Machine Intelligence 2025)](https://github.com/KrishnaswamyLab/ImmunoStruct) - ペプチド-MHC タンパク質の配列、構造、生化学的性質を統合し、感染症エピトープやがんネオエピトープのクラス I 免疫原性を、がん-野生型の対照学習で予測するマルチモーダル深層学習フレームワークで、個別化ワクチン設計を可能にします（Krishnaswamy Lab、イェール大学）
- [mosaic](https://github.com/escalante-bio/mosaic) - Boltz、AlphaFold2、OpenFold3、ProteinMPNN、ESM を統合し、JAX ベースの勾配最適化を連続的な緩和配列空間上で行う複合目的のタンパク質設計フレームワークで、多性質バインダー設計に用います（319+ stars、MIT License、2025）
- [Chaperone (RosettaCommons, bioRxiv 2026)](https://github.com/RosettaCommons/chaperone) - 信頼性の高いエージェンティックタンパク質設計のために構造生物学ツールを相互運用可能にする統合ツールセットハーネス。設計・フォールディング・配列・解析ブロック（RFD3/RFD2、Proteina-Complexa、BindCraft、BoltzGen、DISCO、Protein/LigandMPNN、AF3、RF3、Boltz-2、Chai-1、Protenix、OpenFold3、ESMFold2、および RMSD/Foldseek/RASA/H-bond メトリクス）を自動 SLURM オーケストレーション・チャンク分割・パス追跡付きの再現可能なパイプラインへ接続。Claude Code/Codex がパイプラインを作成・実行・デバッグできるよう Agent Skills と AGENTS.md プロジェクトコンテキストを同梱し、低分子バインダー、ナノ粒子、対称集合体、酵素設計で実証済み（184+ スター、MIT ライセンス）
- [TxGemma (Google DeepMind, 2025)](https://huggingface.co/collections/google/txgemma-release-67dd92e931c857d15e4d1e87) - 治療薬開発のためのオープンな Gemma-2 ベースの LLM ファミリー（2B/9B/27B）で、Therapeutics Data Commons の 700 万例でファインチューニングされています。低分子、タンパク質、核酸、疾患、細胞株にわたる分類・回帰・生成タスクをサポートし、科学的対話やエージェント統合（Agentic-Tx）向けのチャット変種も用意され、66 の治療タスク中 64 で SOTA に匹敵または上回ります（重みは HuggingFace で公開）
#### ゲノム学とバイオインフォマティクス
- [RhoFold+](https://github.com/ml4bio/RhoFold) - 2,370万配列で事前学習した RNA 言語モデルを用いたエンドツーエンドの RNA 3次元構造予測です。RNA-Puzzles と CASP15 で既存手法や人間の専門家グループを上回ります（Nature Methods 2024）
- [NuFold (Nature Communications 2025)](https://github.com/kiharalab/NuFold) - 柔軟な核酸塩基中心表現を用いた RNA 3次構造予測のエンドツーエンド深層学習手法です。テスト RNA 全体で約 7 Å の C1' RMSD を達成し、2,200 以上の RNA ファミリーをカバーする約 545,000 個の構造を予測します（Kihara Lab、Purdue University、50+ stars）
- [RNA-FM (Nature Methods 2024)](https://github.com/ml4bio/RNA-FM) - 数百万の RNA 配列で学習した RNA 基盤モデルで、汎用的な RNA 配列理解を担い、非コード RNA の構造予測・機能アノテーション・表現学習を可能にします（ml4bio、372+ stars）
- [RiNALMo (Nature Communications 2025)](https://github.com/lbcb-sci/RiNALMo) - 6億5,000万パラメータの汎用 RNA 言語モデルで、3,600万の非コード RNA 配列で事前学習されています。二次構造予測、スプライス部位予測、平均リボソーム負荷、ncRNA 分類などの構造予測タスクで高い汎化性能を示します（lbcb-sci、165+ stars、Apache-2.0）
- [RNAPro (NVIDIA, 2026)](https://github.com/NVIDIA-Digital-Bio/RNAPro) - Stanford Das Lab と Kaggle コンペの受賞者と共同開発した最先端の RNA 3次元フォールディングモデルです。4億8,800万パラメータの AF3 類似アーキテクチャに MSA とテンプレートベースのモデリングを組み合わせ、構造駆動型の創薬と RNA 治療薬設計を可能にします（NVIDIA-Digital-Bio、Apache 2.0）
- [gRNAde](https://github.com/chaitjo/geometric-rna-design) - 幾何学的深層学習を用いて 3次元 RNA 構造と機能の逆設計を行う生成 AI フレームワークです。3次元構造から設計規則を学び、複雑な三次相互作用（シュードノット、非標準塩基対）を捉え、アプタマーやリボザイムなどの機能性 RNA を専門家レベルの精度で設計します（bioRxiv 2025）
- [AIDO.ModelGenerator](https://github.com/genbio-ai/ModelGenerator) - 「AI 駆動型デジタル生物」に向けた GenBio AI のソフトウェアスタックです。DNA・RNA・タンパク質・構造・単一細胞のタスクにわたる多階層の生物基盤モデルの適応とファインチューニングを、再現可能な CLI と事前学習済みモデル群で支援します（2025）
- [Evo 2](https://github.com/ArcInstitute/evo2) - Arc Institute の400億パラメータのゲノム基盤モデルです。すべての生命のドメインに由来する9兆ヌクレオチドで学習し、100万塩基対のコンテキストに対応して汎用的な DNA/RNA/タンパク質の予測と設計を行います（Nature 2026）
- [Carbon (Hugging Face, 2026)](https://github.com/huggingface/carbon) - Carbon Pretraining Corpus の1兆トークン（約6兆 DNA 塩基対）で学習した因果的ゲノム基盤モデル群です。真核生物の遺伝子、mRNA 転写産物、原核生物ゲノムをハイブリッドなテキスト/6-mer トークナイザで統合します。Carbon-3B は配列復元、変異効果予測、摂動を含むゼロショット DNA 評価で Evo2-7B に匹敵するか上回ります（Apache 2.0、201+ stars）
- [Nucleotide Transformer](https://github.com/instadeepai/nucleotide-transformer) - 3,000 以上のヒトゲノムと 850 以上の多様な種で事前学習したゲノム・トランスクリプトーム基盤モデルです。クロマチンアクセシビリティ予測、スプライス部位検出、プロモーター分類を複数のモデル規模で可能にします（InstaDeep、NVIDIA & TUM、Nature Methods 2023）
- [HyenaDNA](https://github.com/HazyResearch/hyena-dna) - Transformer のアテンションの代わりに準二次の Hyena 演算子を用いた長距離ゲノム基盤モデルです。最大100万ヌクレオチドのコンテキスト長により、染色体スケールの DNA 配列モデリングと下流のゲノムタスクを可能にします（Stanford Hazy Research、NeurIPS 2023、784+ stars、Apache 2.0）
- [Caduceus (ICML 2024)](https://github.com/kuleshov-group/caduceus) - Mamba 状態空間アーキテクチャに基づく双方向 DNA 言語モデルです。線形時間計算量で長距離のゲノム配列を効率的にモデリングし、逆相補等変性を備えます。クロマチンアクセシビリティ、エンハンサー、プロモーター予測のベンチマークで高い性能を発揮します（Stanford & UC Berkeley、500+ stars）
- [CodonFM (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/CodonFM) - 2万種以上の生物由来の1億3,000万のタンパク質コード配列で学習したコドン解像度の言語モデル群です。種を超えた遺伝子発現予測とコドンレベルの機能ゲノム学を可能にします（2025）
- [LucaOne](https://github.com/LucaOne/LucaOne) - 核酸とタンパク質を統一した言語を持つ汎用生物基盤モデルで、DNA/RNA/タンパク質配列を統合します（Nature Machine Intelligence 2025）
- [Geneformer](https://github.com/lcrawlab/Geneformer) - マスク遺伝子予測により1億400万のヒトトランスクリプトームで事前学習した単一細胞 Transformer 基盤モデルです。ラベル付きデータが限られる状況でも、細胞種分類、遺伝子ネットワーク解析、in silico 摂動への転移学習を可能にします（Nature 2023、V2 2024）
- [Nicheformer](https://github.com/theislab/nicheformer) - 単一細胞データと空間トランスクリプトームデータで共同学習した基盤モデルです。細胞と組織の空間的文脈をまたぐ統一的な表現学習により、細胞種予測、空間ドメイン推論、モダリティ横断的な統合を可能にします（theislab、bioRxiv 2024、164+ stars）
- [scFoundation](https://github.com/biomap-research/scFoundation) - 約2万遺伝子をカバーする5,000万以上のヒト単一細胞トランスクリプトームで事前学習した1億パラメータの基盤モデルです。遺伝子発現の強化、薬剤応答、摂動予測で SOTA を達成します（Nature Methods 2024）
- [scPRINT (Nature Communications 2025)](https://github.com/cantinilab/scPRINT) - 大規模 Transformer ベースの単一細胞基盤モデルで、5,000万細胞で事前学習されています。ESM2 タンパク質埋め込みと双方向 Transformer アーキテクチャを活用し、堅牢な遺伝子ネットワーク推論、発現のノイズ除去、細胞埋め込み、ゼロショットのラベル予測を実現します（Cantini Lab、148+ stars、GPL-3.0）
- [Tahoe-x1](https://github.com/tahoebio/tahoe-x1) - Apache 2.0 の単一細胞基盤モデル群で、30億パラメータまで拡張できます。摂動データを含む2億6,600万の細胞プロファイルで事前学習し、疾患関連の単一細胞タスク向けの学習・埋め込み・下流ベンチマークのワークフローとともに公開されています（2025）
- [Stack](https://github.com/ArcInstitute/stack) - Arc Institute の単一細胞基盤モデルです。新しい表形式アテンションアーキテクチャにより推論時のインコンテキスト学習を可能にし、1億5,000万の均一に前処理された細胞で学習して、生物学的効果の一般化と新しい文脈での未見の細胞プロファイル生成を行います（2025）
- [CellFM (Nature Communications 2025)](https://github.com/biomed-AI/CellFM) - 約1億のヒト細胞で事前学習した8億パラメータの単一細胞基盤モデルで、単一生物種として現時点で最大の単一細胞コーパスを用います。標準の Transformer アテンションの代わりに線形時間計算量の Enhanced Retentive Network（ERetNet）を採用し、細胞種アノテーション、摂動応答予測、遺伝子機能予測、遺伝子ネットワーク解析を支援します。事前学習済み重みと LoRA ファインチューニング用スクリプトも提供します（Sun Yat-sen University、Chongqing University & Huawei、117+ stars、CC BY-NC-ND 4.0）
- [State (Arc Institute, bioRxiv 2025)](https://github.com/ArcInstitute/state) - 多様な文脈で細胞の摂動応答を予測する機械学習モデルで、State Transition（ST）と State Embedding（SE）の2つの変種があります。CLI ツール、PyPI 配布、Virtual Cell Challenge との統合を備えています（575+ stars）
- [TranscriptFormer (Chan Zuckerberg Initiative, bioRxiv 2025)](https://github.com/czi-ai/transcriptformer) - 生成的な単一細胞基盤モデル群（TF-Metazoa、TF-Exemplar、TF-Sapiens）で、発現量を意識した自己回帰 Transformer により遺伝子とその発現量を同時にモデリングします。15億3,000万年の進化にわたる12種、最大1億1,200万細胞で学習し、種を超えた堅牢なゼロショット細胞種分類、ヒト細胞での疾患状態の識別、細胞種特異的な転写因子と遺伝子間制御関係の予測を実現します。pip でインストール可能で、事前学習済み重みも提供されます（CZI、166+ stars、MIT License）
- [scvi-tools](https://github.com/scverse/scvi-tools) - 単一細胞および空間オミクス解析のための深層確率的フレームワークです。scVI、scANVI、totalVI などの VAE ベースモデルを統合し、バッチ補正、細胞アノテーション、マルチオミクス統合、RNA ベロシティに対応します（scverse/NumFOCUS、Nature Methods 2018/2024）
- [CellRank](https://github.com/scverse/cellrank) - マルコフ連鎖と機械学習を用いて、多面的な単一細胞データから細胞運命の決定と軌道ダイナミクスを推論する確率的フレームワークです。RNA ベロシティ、擬似時間、代謝標識を統合し、分化経路と終末状態を予測します（scverse/Theis Lab、449+ stars、BSD 3-Clause）
- [cellxgene (Chan Zuckerberg Initiative)](https://github.com/chanzuckerberg/cellxgene) - 単一細胞トランスクリプトームデータの対話型エクスプローラです。高速な Web インターフェースで UMAP/t-SNE 埋め込みの可視化、差次発現解析、データセット間比較ができます。アトラス規模の単一細胞データの探索や AI/ML 解析ワークフローとの統合に広く採用されています（773+ stars、MIT License）
- [Helical](https://github.com/helicalAI/helical) - ゲノム学とトランスクリプトーム学の最先端の事前学習済み生物基盤モデル向けの統一フレームワークです。Evo 2、Geneformer、scGPT、UCE などの DNA・RNA・単一細胞モデルに標準化されたインターフェースとパイプラインを提供し、推論、ベンチマーク、ファインチューニングのワークフローを簡素化します（213+ stars、2024-2025）
- [GEARS](https://github.com/snap-stanford/GEARS) - 遺伝子間ナレッジグラフを用いて新規の単一遺伝子および多遺伝子摂動の転写結果を予測する幾何学的深層学習モデルです。組み合わせ摂動予測では従来手法より精度が40%高くなります（Stanford、Nature Biotechnology 2024）
- [scDFM (ICLR 2026)](https://github.com/AI4Science-WestlakeU/scDFM) - 堅牢な単一細胞摂動予測のための分布型フローマッチングモデルです。PAD-Transformer とマルチカーネル MMD 正則化により、対照状態を条件として摂動後の細胞発現プロファイルの完全な分布をモデリングします。組み合わせ設定では最強のベースライン比で MSE を19.6%削減します（Westlake University、41+ stars、MIT License）
- [scTranslator (Nature Biomedical Engineering 2025)](https://github.com/TencentAILabHealthcare/scTranslator) - 単一細胞トランスクリプトームをアラインメントなしでプロテオームに翻訳する事前学習済み大規模生成モデルです。CITE-seq、空間 CITE-seq、REAP-seq、NEAT-seq において組織や疾患をまたいで欠損しているタンパク質存在量データを生成します。200万ヒト細胞、16万 PBMC、1万8,000のバルクサンプルで事前学習した3つの変種を提供します（Tencent AI Lab Healthcare、96+ stars）
- [scGPT](https://github.com/bowang-lab/scGPT) - Transformer による単一細胞解析
- [UCE (Stanford SNAP, Nature 2024)](https://github.com/snap-stanford/UCE) - Universal Cell Embeddings：1,100万種にわたる3,600万細胞で事前学習したゼロショット単一細胞基盤モデルです。タンパク質言語モデルに着想を得たトークン空間を通じて種を超えた遺伝子機能表現を学習し、ファインチューニングなしでゼロショットの細胞種アノテーション、埋め込み、未見のデータセットや種の統合を可能にします（338+ stars、MIT License）
- [CellWhisperer (Nature Biotechnology 2025)](https://github.com/epigen/cellwhisperer) - トランスクリプトームデータと自然言語をつなぐマルチモーダル AI です。コーディングなしの対話的操作で単一細胞 RNA-seq データセットを直感的に探索・解析できます。ファインチューニングした Mistral 7B LLaVA モデルが生物学者とバイオインフォマティシャンの議論を模倣します（207+ stars、GPL-3.0）
- [CellTypist](https://github.com/Teichlab/celltypist) - 勾配ブースティングとロジスティック回帰、参照アトラスを用いた単一細胞トランスクリプトームの自動細胞種アノテーションツールです。データセット間で標準化された分類を可能にします（Wellcome Sanger Institute、Nature Biotechnology 2022）
- [mLLMCelltype](https://github.com/cafferychen777/mLLMCelltype) - 単一細胞トランスクリプトームの自動細胞種アノテーション向けのマルチ LLM 合意フレームワークです。10以上の大規模言語モデルの予測を反復討論と不確実性定量化で統合し、単一モデルのバイアスを低減します。参照データセットなしで最大95%の精度を達成し、CRAN の R パッケージと PyPI の Python パッケージとして Scanpy/Seurat 連携で提供されます（2025）
- [Cell2Sentence](https://github.com/vandijklab/cell2sentence) - 単一細胞トランスクリプトームを通じて大規模言語モデルに生物学の言語を教えます（ICML 2024）
- [OmicVerse](https://github.com/Starlitnightly/omicverse) - バルク・単一細胞・空間 RNA-seq のマルチオミクス解析のための統一 Python フレームワークです。深層学習によるデコンボリューション（VAE）とグラフニューラルネットワークを備え、Bindea、scanpy、squidpy のエコシステムをつなぎます（Nature Communications 2024）
- [SAVE (ICLR 2026)](https://github.com/fdu-wangfeilab/sc-save) - LLM ガイド型 Optimal Transport Gene Block Attention、Gene-Block Attention VAE、および DiT 条件付き OT フローマッチングを組み合わせた、マルチ条件シングルセル RNA-seq 生成・ゼロショットバッチ効果補正・摂動予測フレームワーク。GenePT 埋め込みを用いて約 2 万個の順序なし遺伝子をパスウェイ整合的なブロックにグループ化し、RTX 3090 での学習時間を 191 倍短縮（2,391 分から 12.5 分）しつつ、2 条件および未知の 5 条件生成ベンチマークで scDiffusion や CFGen より低い Wasserstein 距離を達成。事前学習済み Hugging Face モデルと再現可能な Colab ノートブックを備えた PyPI パッケージおよび CLI `sc-save` として提供（復旦大学、arXiv 2604.16776、スター 4+、MIT ライセンス、2026）
- [ChatSpatial](https://github.com/cafferychen777/ChatSpatial) - 自然言語で空間トランスクリプトーム解析を可能にする MCP サーバーです。SpaGCN、Cell2location、LIANA+、CellRank など60以上の手法を統合し、Visium、Xenium、MERFISH プラットフォームに対応します
- [Enformer](https://github.com/google-deepmind/deepmind-research/tree/master/enformer) - 遺伝子発現予測
- [Borzoi (Nature Genetics 2025)](https://github.com/calico/borzoi) - 52万4,000塩基の DNA 配列から32 bp 解像度で細胞・組織特異的な RNA-seq カバレッジを直接予測する深層畳み込み Transformer ゲノムモデルです。転写、スプライシング、ポリアデニル化の制御を統一し、複数の制御層にわたって非コード変異の効果をスコア化します。QTL ベンチマークでは専用モデル（APARENT2、Pangolin）と同等以上で、7,611のヒト + 2,608のマウス ENCODE/GTEx トラックで事前学習し、重みは HuggingFace で公開されています（Calico Life Sciences、268+ stars、Apache 2.0、2023-2026）
- [DNABERT](https://github.com/jerryji1993/DNABERT) - DNA 配列解析
- [DNABERT-2 (ICLR 2024)](https://github.com/MAGICS-LAB/DNABERT_2) - 文脈を意識したヌクレオチド表現による多種ゲノム理解のための効率的な基盤モデルとベンチマークです。多様なゲノムタスクへの転移学習で DNABERT を改善します（UIUC MAGICS Lab、484+ stars）
- [gReLU (Genentech, 2024)](https://github.com/Genentech/gReLU) - DNA 配列に対して深層学習モデルを学習・解釈・適用する Python ライブラリです。CNN と Transformer アーキテクチャ、変異効果予測、帰属分析をサポートし、制御ゲノム学の統一フレームワークを提供します（325+ stars）
- [BioReason (NeurIPS 2025)](https://github.com/bowang-lab/BioReason) - DNA 基盤モデルと LLM を深く統合した初のマルチモーダル生物学的推論アーキテクチャです。KEGG 疾患パスウェイ予測で98%、変異効果予測で平均15%以上の改善を達成し、解釈可能なステップごとの推論トレースを提供します（bowang-lab、390+ stars）
- [scBERT](https://github.com/TencentAILabHealthcare/scBERT) - 遺伝子発現のための単一細胞 BERT
- [GenePT](https://github.com/yiqunchen/GenePT) - ゲノム学のための生成的プレトレーニング
- [DNA Claude Analysis](https://github.com/shmlkv/dna-claude-analysis) - Claude Code と Python を使った対話型の個人ゲノム解析ツールキットです。消費者向け DNA サービスの生のジェノタイピングデータを解析し、健康リスク、薬理ゲノム学、祖先、栄養など17カテゴリの SNP を分析します。ターミナル風の HTML ダッシュボードを備えています。
- [OpenCRISPR](https://github.com/profluent-ai/opencrispr) - タンパク質言語モデルで開発された初の AI 生成オープンソース遺伝子編集システムです。合成生物学と治療用ゲノム編集に向けたプログラマブルな CRISPR-Cas ヌクレアーゼを提供します（Profluent、2024）
- [AlphaMissense](https://github.com/google-deepmind/alphamissense) - AlphaFold 由来の Google DeepMind の分類器で、プロテオーム全体のミスセンス変異効果予測を行います。約7,100万のヒトミスセンス変異すべてに病原性スコアを付与し、89%を90%の精度で分類します。計算済みの予測は Ensembl VEP と UCSC Genome Browser に統合され、臨床的な変異解釈を支援します（Science 2023）
- [AlphaGenome](https://github.com/google-deepmind/alphagenome) - Google DeepMind の統一 DNA 配列基盤モデルです。単一塩基解像度から100万塩基のコンテキストまで遺伝子変異の分子的影響を予測し、ヒトとマウスのゲノムについて数千の制御トラック（RNA 発現、スプライシング、クロマチンアクセシビリティ、転写因子結合、接触マップ）を Python クライアントと非商用 API 経由で同時に出力します（2025）
- [GPN-Star (Song Lab, UC Berkeley, bioRxiv 2025)](https://github.com/songlab-cal/gpn) - 複数の進化的時間スケールにわたる全ゲノムアラインメントで学習した系統発生を考慮したゲノム言語モデルです。ヒト、マウス、ニワトリ、ハエ、線虫、シロイヌナズナのゲノムについて機能的制約と変異効果を予測します（344+ stars、MIT License）
- [GENERanno (bioRxiv 2025)](https://github.com/GenerTeam/GENERanno) - メタゲノムとゲノムアノテーションのためのゲノム基盤モデルです。8k 塩基対のコンテキストと5億パラメータを備え、3,860億塩基対の真核生物 DNA で学習しています。原核/真核生物のコード配列アノテーション用の専門モデルと統一 CLI を提供し、Genomic Benchmarks、Nucleotide Transformer のタスク、独自の Gener タスクで高い性能を示します（GenerTeam、314+ stars、MIT License）
- [GENERator (bioRxiv 2026)](https://github.com/GenerTeam/GENERator) - 6-mer トークナイズによる長文脈の生成的ゲノム基盤モデルで、DNA 配列のモデリングと生成を行います。原核生物と真核生物ゲノム向けの v2 モデル群を備え、事前学習済み重みは HuggingFace で公開されています（GenerTeam、460+ stars、MIT License、2025-2026）
- [DeepVariant](https://github.com/google/deepvariant) - 次世代 DNA シーケンシングデータから遺伝子変異（SNP とインデル）を検出する Google DeepMind の深層学習解析パイプラインです。人間の専門家レベルの精度を達成し、臨床ゲノム学、集団遺伝学、精密医療で広く採用されています。複数のシーケンシングプラットフォームと生物ゲノム向けの事前学習済みモデルを提供します（Nature Biotechnology 2018、3.7K+ stars）
- [DeepConsensus (Nature Biotechnology 2022)](https://github.com/google/deepconsensus) - PacBio HiFi シーケンシング向けの深層学習エラー訂正ツールです。Transformer を用いて生の環状コンセンサス subread を最大限正確な HiFi リードに統合します。Human Pangenome Reference Consortium の生産パイプラインにおける標準的な前処理ステップで、下流の変異検出精度を測定可能な形で向上させます（Google/Verily、264+ stars、BSD-3-Clause）
- [Clair3 (Nature Computational Science 2022)](https://github.com/HKU-BAL/Clair3) - ロングリードシーケンシング（PacBio HiFi/ONT）向けの深層学習生殖細胞系列小変異検出器です。高速なパイルアップ検出とハプロタイプ解決型のフルアラインメント検出を組み合わせます。Human Pangenome Reference Consortium の生産パイプラインや PrecisionFDA の真値チャレンジで標準として広く採用され、複数プラットフォーム向けの事前学習済みモデル、bioconda/Docker 配布、Claude Code/Codex 向けの Clair-skills エージェントプラグインを備えています（HKU-BAL、394+ stars、BSD-3-Clause、活発に維持）
- [Casanovo](https://github.com/Noble-Lab/casanovo) - タンデム質量分析からの de novo ペプチドシーケンシング用 Transformer エンコーダ・デコーダです。MS/MS スペクトルを参照データベースなしで直接ペプチド配列に翻訳し、免疫ペプチドミクス、抗体レパートリー、メタプロテオームにおける新規ペプチドの同定を可能にします（Noble Lab UW、Nature Communications 2024）
- [InstaNovo (InstaDeep, Nature Machine Intelligence 2025)](https://github.com/instadeepai/InstaNovo) - フラグメントイオンピークをペプチド配列に翻訳し、大規模プロテオミクスでデータベース不要の de novo シーケンシングを行う Transformer です。InstaNovo+ は多項拡散モデルとして予測配列を反復的に精緻化し、リン酸化プロテオミクス向けの InstaNovo-P と FDR 制御を伴う校正済み信頼度の Winnow も用意されています（130+ stars、Apache 2.0、活発に維持）
- [DreaMS (Nature Biotechnology 2025)](https://github.com/pluskal-lab/DreaMS) - タンデム質量分析（MS/MS）向けの Transformer 基盤モデルです。GeMS データセットの数百万の未アノテーションスペクトルに対し、マスクピーク予測とクロマトグラフィー保持順序の目的関数で自己教師あり学習を行い、1024次元の分子表現を生成します。スペクトル類似度、化学的性質、分子フィンガープリント予測で SOTA を達成し、2億100万以上の MS/MS スペクトルをアノテーションする DreaMS Atlas を支え、メタボロミクスと天然物探索に貢献します（Pluskal Lab、IOCB Prague & MIT、211+ stars、MIT License）
- [Sage (J. Proteome Res. 2023)](https://github.com/lazear/sage) - Rust で書かれた高性能オープンソースのプロテオミクスデータベース検索エンジンです。フラグメント索引検索により生の質量スペクトルをペプチド同定に変換し、機械学習による PSM 再スコアリング（LDA）、保持時間予測、キメラ/共フラグメントスペクトル検索、大規模な TMT/ラベルフリー定量を組み合わせます。S3/GCS/Azure ストリーミング対応のクラウドネイティブ設計、Percolator/Mokapot 互換出力、quantms と OpenMS パイプラインへの統合を備え、AI 駆動型プロテオミクスワークフローで広く採用されています（312+ stars、MIT License、活発に維持）
- [Dorado](https://github.com/nanoporetech/dorado) - Oxford Nanopore のナノポアシーケンシング向け公式深層学習ベースコーラーです。生の電気信号を DNA/RNA 配列に変換し、修飾塩基（メチル化）検出と効率的な CPU/GPU 推論を統合します。ロングリードゲノム学、エピジェネティクス、リアルタイムシーケンシング解析の基盤ツールです（nanoporetech、846+ stars、活発に維持）
- [BRAKER3 (Nature Protocols 2023)](https://github.com/Gaius-Augustus/BRAKER) - 真核生物ゲノムの完全自動アノテーションパイプラインです。自己学習した GeneMark-ETP と機械学習で最適化した AUGUSTUS パラメータを組み合わせ、RNA-seq とタンパク質相同性の証拠からタンパク質コード遺伝子構造を予測します。動物・植物・真菌のゲノムプロジェクトにおける標準的なアノテーションエンジンです（University of Greifswald、471+ stars、Artistic License 1.0、活発に維持）
- [geNomad (Nature Biotechnology 2023)](https://github.com/apcamargo/genomad) - 分離株、メタゲノム、メタトランスクリプトーム中のウイルス、プラスミド、その他の可動性遺伝因子を同定する、深層学習とアラインメントを組み合わせたハイブリッドツールです。ニューラルネットワークによる遺伝子内容分類器とヌクレオチド配列シグネチャを組み合わせ、ウイルスの分類学的割り当て、宿主ゲノム中のプロウイルス検出、機能アノテーションも行います。20万以上のウイルスと100万以上のプラスミドゲノムの計算済みデータベースを備え、Galaxy と NMDC EDGE で Web アプリも提供します（Berkeley Lab & DOE Joint Genome Institute、334+ stars、活発に維持）
- [VAMB (Nature Biotechnology 2021)](https://github.com/RasmussenLab/vamb) - 共存在量とテトラヌクレオチド k-mer 組成に対する変分オートエンコーダを用いたメタゲノムビニングの深層学習ツールです。参照データベースなしでメタゲノムから直接、非冗長な微生物ゲノムビン（MAG）を再構築し、大規模に組成のみ・存在量のみの手法より高品質なビンを生成します。Unified Human Gastrointestinal Genome collection（UHGG）など大規模マイクロビオームカタログを支え、現在も活発に維持されています（Rasmussen Lab、Technical University of Denmark、335+ stars、MIT License）
- [Metabuli (Nature Methods 2024)](https://github.com/steineggerlab/Metabuli) - アミノ酸配列と DNA 配列を新しい k-mer 構造（metamer）で同時に解析する、高感度かつ特異的なメタゲノム分類器です。アミノ酸の保存性を感度の高い相同性検出に、DNA の変異を近縁分類群の特異的な識別に活用します。ユーザー指定の RAM 上限内（多くの解析では 8 GiB で十分）でショートリード、ロングリード、コンティグを分類し、ベンチマークでは k-mer ベースやアラインメントベースの分類器を上回ります。クリック操作のデスクトップアプリ、Krona/Sankey 可視化、bioconda 配布も提供します（Kim & Steinegger、Seoul National University、187+ stars、GPL-3.0、活発に維持）
- [glycowork (Glycobiology 2021)](https://github.com/BojarLab/glycowork) - グリカンデータサイエンスと機械学習のための Python パッケージです。主要な表記法（IUPAC-condensed、GlycoCT、WURCS、LinearCode、Oxford、GLYCAM）のグリカン配列を解析・正規化し、グリカンを有向グラフとして扱ってグリカン正規表現によるモチーフアノテーションと分岐特異的解析を行います。統計的エンリッチメントのワークフロー、出版可能な SNFG 描画、pip でインストール可能な事前学習済み深層学習モデル（グリカン特性予測の SweetNet グラフ畳み込みネットワーク、レクチン-グリカン結合特異性の LectinOracle など）を提供し、キュレーション済みグリカンデータセットとタンパク質-グリカン結合測定値も含みます（Bojar Lab、105+ stars、MIT License、活発に維持）
#### 神経科学と行動解析
- [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) - ヒトを含むあらゆる動物を対象に、ユーザー定義の特徴点を深層学習でマーカーレスに姿勢推定するツールで、神経科学や動物行動学における定量的な行動解析を可能にします（Nature Neuroscience 2018、5.6K+ stars）
- [SLEAP](https://github.com/talmolab/sleap) - 深層学習による多動物の姿勢追跡と行動分類を行い、種を超えた社会的相互作用や集団行動の自動定量化を可能にします（Nature Methods 2022、2.2K+ stars）
- [NeuroAI (Meta FAIR)](https://github.com/facebookresearch/neuroai) - あらゆるモダリティに対応する Neuro-AI 研究向けのモジュール式 Python スイートです。効率的なデータローダ（NeuralSet）、キュレーション済みデータセット（NeuralFetch）、スケーラブルな学習（NeuralTrain）、統一ベンチマーク（NeuralBench）を提供し、神経科学の基盤モデルの構築と評価を支援します（Meta FAIR、270+ stars、MIT License、2026）
- [Universal Brain Model (Meta FAIR, 2026)](https://github.com/facebookresearch/universal-brain) - 5 種類の脳記録モダリティ（EEG、MEG、iEEG、fMRI、fNIRS）に対応する統合基盤モデル。11.3 万時間のヒト脳活動をマスク信号再構成と刺激予測（モダリティ別の入力層）で事前学習し、NeuralBench の 74 タスク・60 モデルで全デバイス首位を獲得。1.6M〜85M パラメータのオープンウェイト・エンコーダ（308M の大規模版は近日公開）、pip で導入できるパッケージ、CPU で実行可能な Colab デコーディングチュートリアルを公開（Meta FAIR、729+ スター、MIT コード / CC BY-NC 4.0 ウェイト）
- [CEBRA (Nature 2023)](https://github.com/AdaptiveMotorControlLab/CEBRA) - 行動と神経活動の同時解析のための学習可能な潜在埋め込みです。モダリティ、種、実験を超えて、神経活動から行動への一貫した解釈可能な対応付けを可能にします（EPFL & Harvard、1K+ stars）
- [Kilosort (Nature Methods 2024)](https://github.com/MouseLand/Kilosort) - 細胞外電気生理向けの、ドリフト補正を備えた高速スパイクソーティングです。高密度神経プローブ記録に対する深層学習により、汎用的な神経スパイクソーティングを可能にします（MouseLand、609+ stars）
- [SpikeInterface](https://github.com/SpikeInterface/spikeinterface) - 細胞外電気生理のための統一 Python フレームワークです。Kilosort を含む 10 以上の機械学習ベースのスパイクソーティングアルゴリズムへの標準化されたインターフェースを提供し、再現可能なワークフローを実現します（792+ stars、活発に維持）
- [CaImAn (Flatiron Institute)](https://github.com/flatironinstitute/CaImAn) - 大規模カルシウムイメージング解析のための計算ツールボックスです。動画処理、動き補正、ソース抽出、スパイクデコンボリューション、結果の可視化を含み、二光子・一光子カルシウムイメージングデータで機械学習によりニューロン検出と活動推定を自動化します（723+ stars、活発に維持）
- [TRIBE v2](https://github.com/facebookresearch/tribev2) - インシリコ神経科学のための、Meta FAIR の視覚・聴覚・言語基盤モデルです。皮質表面にマッピングされた統一 Transformer アーキテクチャにより、自然なマルチモーダル刺激（映像・音声・テキスト）に対する fMRI 脳応答を予測します（2026）
- [Brain2Qwerty (Meta FAIR, Nature Neuroscience 2026)](https://github.com/facebookresearch/brain2qwerty) - 畳み込みエンコーダ、Transformer、文字レベルの言語モデルを用いて、MEG と EEG の脳記録からタイピングされた文を非侵襲的にデコードします。Nature Neuroscience 論文とブレイン-AI コミュニケーションに関する Meta ブログの公式コードです（Meta FAIR、894+ stars、CC BY-NC 4.0、2026）
- [braindecode](https://github.com/braindecode/braindecode) - EEG、ECG、MEG 信号をデコードする深層学習ソフトウェアです。標準化されたニューラルネットワークモデル、前処理パイプライン、評価ワークフローを提供し、ブレイン・コンピュータ・インターフェースや認知神経科学研究に貢献します（1.2K+ stars、BSD 3-Clause、活発に維持）
- [LaBraM (ICLR 2024 Spotlight)](https://github.com/935963004/LaBraM) - 大規模で複数機関の EEG コーパスに対する自己教師あり事前学習により、汎用的な EEG 表現を学習する大規模脳モデルです。ベクトル量子化ニューロントークナイザを導入し、異種の電極配置を共有のニューロンコードブック語彙に統一することで、多様なモンタージュをまたぐ単一モデルの事前学習とファインチューニングを可能にし、睡眠段階分類、異常 EEG 検出、イベント種別分類のベンチマークへ強く転移します（674+ stars、MIT License、2024）
- [snntorch](https://github.com/jeshraghian/snntorch) - Python でスパイキングニューラルネットワークによる深層学習を行うライブラリです。PyTorch の自動微分による SNN の勾配学習を提供し、脳に着想を得た計算やニューロモルフィック研究に用いられます。オンライン学習機能と豊富なチュートリアルを備えます（1.9K+ stars、活発に維持）
- [nilearn](https://github.com/nilearn/nilearn) - Python における神経画像向けの機械学習と統計学習のライブラリです。fMRI と MRI 解析のための使いやすいツール（デコーディング、結合性推定、パーセレーション）を提供し、scikit-learn とシームレスに統合できます（INRIA Parietal team、1.4K+ stars）
- [BrainIAC (Nature Neuroscience 2026)](https://github.com/AIM-KannLab/BrainIAC) - 汎用的な構造脳 MRI 解析のための自己教師あり視覚基盤モデルです。多様なデータセットの約 4 万 9,000 スキャンで事前学習され、脳年齢予測、認知症/MCI 分類、IDH 変異検出、グリオーマ生存予測、脳卒中発症時間推定、MR シーケンス分類、脳腫瘍セグメンテーションに汎化します。特に学習データが限られる場合にタスク特化モデルを上回ります（Mass General Brigham & Harvard Medical School、129+ stars）
- [Zapbench (Google Research, 2025)](https://github.com/google-research/zapbench) - 脊椎動物の脳全体にわたる細胞解像度の神経活動を予測するためのゼブラフィッシュ活動予測ベンチマークです。ライトシート顕微鏡のカルシウムイメージングデータ、予測タスク、評価ツールを組み合わせ、全脳神経動態のモデリングを前進させます（77+ stars、Apache 2.0）

#### 計算病理学とデジタル病理学
- [UNI (Nature Medicine 2024)](https://github.com/mahmoodlab/UNI) - 20 種類の主要組織型にわたる 10 万枚以上の診断用ホールスライド画像で事前学習された汎用病理基盤モデルです。30 以上の臨床タスクで最先端の転移学習を達成し、デジタル病理の汎用特徴抽出器として機能します（Mahmood Lab、722+ stars）
- [Prov-GigaPath (Nature 2024)](https://github.com/prov-gigapath/prov-gigapath) - 17 万 1,000 枚のスライドから得た 13 億の画像タイルで学習したホールスライド病理基盤モデルです。LongNet ベースのアーキテクチャでギガピクセル規模の WSI を符号化し、がんのサブタイピングやバイオマーカー予測に用います（Microsoft Research & Providence、601+ stars）
- [GigaTIME (Cell 2025)](https://github.com/prov-gigatime/GigaTIME) - H&E およびマルチプレックス免疫蛍光病理画像から腫瘍微小環境モデリング用の仮想集団を生成するマルチモーダル AI システムです。がん生物学の大規模空間解析と治療応答予測を可能にします（Microsoft Research & Providence、370+ stars）
- [CONCH (Nature Medicine 2024)](https://github.com/mahmoodlab/CONCH) - 組織病理画像-テキストペアに対する対照学習を用いた視覚言語病理基盤モデルです。多様ながん種にわたるゼロショット分類、スライドレベルの検索、マルチモーダル推論を可能にします（Mahmood Lab、494+ stars）
- [PLIP (Nature Medicine 2023)](https://github.com/PathologyFoundation/plip) - 病理 AI 初の視覚言語基盤モデルで、24 万 9,000 の画像-キャプションペアで CLIP からファインチューニングされています。組織病理における開かれた視覚-意味検索とゼロショット診断を可能にします（Pathology Foundation、376+ stars）
- [TITAN (Nature Medicine 2024)](https://github.com/mahmoodlab/TITAN) - H&E 組織像と診断テキストレポートで共同学習したマルチモーダルなホールスライド病理基盤モデルです。多様ながん種にわたるゼロショットのサブタイピング、バイオマーカー予測、マルチモーダル推論を可能にします（Mahmood Lab、341+ stars）
- [Virchow (Nature Medicine 2024)](https://huggingface.co/paige-ai/Virchow) - 自己教師あり病理基盤モデル（ViT-Huge、6 億 3,200 万パラメータ）で、Memorial Sloan Kettering の 17 種類のがんにわたる 150 万枚のホールスライド画像で DINOv2 により事前学習されています。後継の Virchow2 は 310 万枚のスライドと混合倍率に拡張し、バイオマーカー予測、変異分類、希少がん検出で SOTA を達成します（Paige AI & MSK）
- [H-Optimus (Bioptimus, Nature Medicine 2025)](https://huggingface.co/bioptimus/H-optimus-0) - オープンウェイトの病理基盤モデル群です（H-Optimus-0：11 億パラメータの ViT を 5 億以上の診断画像タイルで DINOv2 により事前学習、後継の H-Optimus-1 もあり）。ホールスライド画像解析に用い、バイオマーカー予測、がんサブタイピング、変異分類で強いゼロショットおよびファインチューニング転移を示します（Bioptimus、Apache 2.0）
- [TRIDENT (2025)](https://github.com/mahmoodlab/TRIDENT) - 大規模ホールスライド画像処理のツールキットです。22 以上のパッチエンコーダ（UNI、CONCH、Virchow、H-Optimus-0 など）、スライドエンコーダ（TITAN、GigaPath、PRISM、CHIEF、Madeleine、Feather）、組織セグメンテーション、マルチ GPU 推論をサポートし、エンドツーエンドのパイプラインとスマートレジュームにより計算病理基盤モデルの標準化された導入を可能にします（Mahmood Lab、Harvard Medical School、553+ stars）
- [Feather (Mahmood Lab, ICML 2025 Spotlight)](https://github.com/mahmoodlab/MIL-Lab) - 90 万パラメータの軽量な教師ありスライド基盤モデルで、2 万 4,000 枚のホールスライド画像で汎がん形態学的分類のために事前学習されています。はるかに大規模な自己教師ありモデル（TITAN、GigaPath）と競合する性能を持ちながら、コンシューマ向け GPU でファインチューニングできます。標準化された MIL 実装と 15 以上の分類タスクにわたるベンチマークを含みます（Mahmood Lab、Harvard Medical School、153+ stars）
- [PathChat (Nature Medicine 2024)](https://github.com/MahmoodLab/PathChat) - 計算病理のためのマルチモーダル生成 AI アシスタントで、組織病理画像について対話的に視覚言語の会話を行い、診断推論、症例検討、教育を支援します。Mistral-7B バックボーンにドメイン特化のファインチューニングを施しています（Mahmood Lab、Harvard Medical School、1.2K+ stars）
- [SlideChat (CVPR 2025)](https://github.com/uni-medical/SlideChat) - ギガピクセル級のホールスライド病理画像理解のための初の大規模視覚言語アシスタントで、SlideInstruction データセットと SlideBench ベンチマークとともに公開されています（uni-medical、Apache 2.0、2025）
- [HEST (NeurIPS 2024)](https://github.com/mahmoodlab/HEST) - 組織学と空間トランスクリプトームを統合したデータセットとベンチマークフレームワークです。対応する空間的遺伝子発現を伴うホールスライド画像のマルチモーダル解析を可能にし、計算病理と組織微小環境研究を前進させます（Mahmood Lab、Harvard Medical School、411+ stars）
- [spmind (ICML 2026)](https://github.com/tomtommyyuan/spmind) - エンドツーエンドの空間プロテオミクス解析のための自律型 AI エージェントで、エージェント型マルチプレックスイメージングワークフロー向けの SP-Bench を備えています（tomtommyyuan、140+ stars、2026）

#### 医療 AI と臨床応用
- [Cellpose](https://github.com/MouseLand/cellpose) - 多様な画像タイプにわたる細胞と核のセグメンテーションのための汎用深層学習アルゴリズムです。ヒューマン・イン・ザ・ループ学習（2.0）とワンクリック画像復元（3.0）を備え、7 万以上の学習オブジェクトを用います（Nature Methods 2021/2022/2025）
- [StarDist](https://github.com/stardist/stardist) - 星状凸形状に対する深層学習ベースの物体検出とセグメンテーションです。コンパクトなニューラルネットワークアーキテクチャに非最大値抑制と形状ベースの後処理を組み合わせ、蛍光・電子顕微鏡における細胞と核のセグメンテーションに広く採用されています（Nature Methods 2020、1.2K+ stars）
- [InstanSeg (Nature Methods 2025)](https://github.com/instanseg/instanseg) - PyTorch ベースの埋め込みインスタンスセグメンテーションアルゴリズムです。蛍光および明視野顕微鏡画像における細胞と核の正確・効率的・移植性の高いセグメンテーションに最適化され、エッジ展開に適した軽量モデルで最先端の速度と精度を達成します（224+ stars、Apache 2.0）
- [napari](https://github.com/napari/napari) - Python 向けの高速でインタラクティブな多次元画像ビューアです。科学イメージング AI の基盤プラットフォームであり、深層学習セグメンテーション、物体追跡、顕微鏡解析のワークフローを統合する豊富なプラグインエコシステムを持ちます（2.6K+ stars）
- [cellSAM](https://github.com/vanvalenlab/cellSAM) - 汎用細胞セグメンテーションの基盤モデルで、細菌、組織、酵母、細胞培養、多様なイメージングモダリティ（明視野、蛍光、位相差）で最先端の性能を達成します。pip でインストール可能な推論と Napari プラグインを提供します（vanvalenlab/Caltech、bioRxiv 2024）
- [micro-sam](https://github.com/computational-cell-analytics/micro-sam) - 顕微鏡向け Segment Anything Model です。光学・電子・蛍光顕微鏡画像を 2D および 3D で対話的かつ自動的にセグメンテーションし、科学イメージング向けのドメイン特化ファインチューニングワークフローを提供します（1.5K+ stars）
- [MedSAM](https://github.com/bowang-lab/MedSAM) - 汎用医療画像セグメンテーション基盤モデルで、10 のイメージングモダリティと 30 以上のがん種にわたる 157 万の画像-マスクペアで学習されています（Nature Communications 2024）
- [MedSAM2](https://github.com/bowang-lab/MedSAM2) - 3D 医療画像と動画で何でもセグメンテーションするモデルで、SAM2 をボリュームおよび時間方向の医療イメージングに拡張し、CT、MRI、手術動画で最先端のゼロショットセグメンテーション性能を実現します（arXiv 2025）
- [Medical SAM3 (AIM Research Lab, arXiv 2026)](https://github.com/AIM-Research-Lab/Medical-SAM3) - 汎用的なプロンプト駆動の医療画像セグメンテーション基盤モデルで、SAM3 を臨床イメージングに拡張し、2D 公開ベンチマークとテキスト・ボックスプロンプトを用いた 3D 学習/評価をサポートします。事前学習済み重みは HuggingFace で公開されています（189+ stars）
- [MedSegX](https://github.com/MedSegX/MedSegX-code) - オープンワールド医療画像セグメンテーションのための汎用基盤モデルとデータベースです。多様な解剖学的構造と病変の汎用セグメンテーションを可能にし、未見のタスクやモダリティへゼロショットで汎化します（Nature Biomedical Engineering 2025）
- [VoxTell (MIC-DKFZ, 2025)](https://github.com/MIC-DKFZ/VoxTell) - 自由テキストでプロンプト可能な汎用 3D 医療画像セグメンテーション基盤モデルです。自然言語プロンプトにより、CT、MRI などのボリュームイメージングで多様な解剖学的構造と病変をゼロショットでセグメンテーションします（DKFZ、195+ stars、Apache 2.0）
- [LLaVA-Med (NeurIPS 2023)](https://github.com/microsoft/LLaVA-Med) - 生物医学向けの大規模言語・視覚アシスタントです。GPT-4 が生成した生物医学マルチモーダル指示追従データで指示チューニングされ、放射線、病理、顕微鏡画像について対話型の視覚的質問応答を可能にします。汎用視覚言語モデルを生物医学領域に適応させるためのオープンなレシピを確立しました（Microsoft Research & University of Washington、2.2K+ stars）
- [BiomedParse](https://github.com/microsoft/BiomedParse) - 9 つのイメージングモダリティにわたる生物医学オブジェクトの分割・検出・認識を統合的に行う基盤モデルで、v2 ではエンドツーエンドの 3D 推論のための BoltzFormer アーキテクチャを導入します（Microsoft、Nature Methods 2025）
- [UniBiomed (Nature Communications 2026)](https://github.com/Luffy03/UniBiomed) - 根拠付き生物医学画像解釈のための汎用基盤モデルです。多様な生物医学イメージングモダリティにわたる包括的な視覚理解、推論、グラウンディングを可能にし、強いゼロショット汎化を示します（55+ stars、Apache 2.0、2025-2026）
- [MIRA (NeurIPS 2025)](https://github.com/microsoft/MIRA) - 医療時系列基盤モデルで、ICU の生理学的信号と病院 EHR を含む異種の臨床コーパスから得た 4,540 億の時点で事前学習されています。連続時間回転位置エンコーディング、周波数特化型の Mixture-of-Experts、ニューラル ODE 外挿を備え、不規則でマルチモーダルな時間的ヘルスデータに対するゼロショット予測を行います（Microsoft、399+ stars、MIT License）
- [HealthGPT (ICML 2025 Spotlight)](https://github.com/ZJU4HealthCare/HealthGPT) - 異種知識適応により理解と生成を統合する医療用大規模視覚言語モデルです。多様なモダリティにわたる包括的な医療画像理解、視覚的質問応答、臨床レポート生成を可能にします（ZJU4HealthCare、1.6K+ stars）
- [Merlin (Stanford MIMI, Nature 2026)](https://github.com/StanfordMIMI/Merlin) - コンピュータ断層撮影のための 3D 視覚言語モデルです。事前学習に構造化された電子健康記録（EHR）と非構造化の放射線レポートの両方を活用し、マルチモーダルな医療理解と放射線レポート生成を可能にします（447+ stars、MIT License、2026）
- [MedAgents](https://github.com/gersteinlab/MedAgents) - ロールプレイ型 LLM エージェントを用いたゼロショット医療推論のための学際的協働フレームワークです（ACL 2024）
- [MedAgentGym](https://github.com/wshi83/MedAgentGym) - 生物医学データサイエンスにおけるコード中心の推論のためのスケーラブルなエージェント学習環境です
- [MedRAX (ICML 2025)](https://github.com/bowang-lab/MedRAX) - 胸部 X 線解釈のための初の多機能医療推論エージェントです。最先端の CXR 解析ツールとマルチモーダル LLM を統合フレームワークに動的に統合し、7 カテゴリ・2,500 件の複雑な医療クエリを含む ChestAgentBench を導入します（bowang-lab、1.1K+ stars）
- [MedRAG](https://github.com/Teddy-XiongGZ/MedRAG) - PubMed、StatPearls、教科書、Wikipedia 上での質問応答のための体系的な医療 RAG ツールキットです。複数の検索器、ドメイン LLM、フォローアップクエリのワークフローをサポートし、ベンチマーク化された臨床/生物医学 QA に用います（ACL Findings 2024）
- [OpenMed (2025-2026)](https://github.com/maziyarpanahi/openmed) - 臨床 NLP と 12 言語の PHI/PII 匿名化のための、ローカルファーストのオープンソース医療 AI ツールキットです。完全にデバイス上で動作し、1,000 以上の専門医療モデルを備えます。Python SDK、REST API、Docker デプロイ、Apple MLX/CoreML アクセラレーション付き OpenMedKit によるネイティブ Swift アプリを提供し、247 の PII チェックポイントによる HIPAA 対応の匿名化をサポートします（3K+ stars、Apache 2.0、arXiv 2508.01630）
- [NVIDIA Biomedical AI-Q Research Agent](https://github.com/NVIDIA-AI-Blueprints/biomedical-aiq-research-agent) - オンプレミスのマルチモーダル RAG、レポート生成、ヒューマン・イン・ザ・ループ編集、MolMIM と DiffDock による仮想スクリーニングを組み合わせた、導入可能な生物医学ディープリサーチエージェントのブループリントです（2025）
- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) - 手動のハイパーパラメータ調整を必要としない、生物医学画像のセマンティックセグメンテーション向け自己設定型深層学習フレームワークです。前処理、ネットワークトポロジ、学習パラメータを自動適応し、120 以上の国際コンペティションとベンチマークでそのまま最先端の結果を達成します（DKFZ、Nature Methods 2021、8.3k+ stars）
- [TotalSegmentator](https://github.com/wasserth/TotalSegmentator) - CT および MR 画像における 100 以上の解剖学的構造の堅牢な深層学習ベースセグメンテーションです。nnU-Net 上に構築され、臨床放射線科や手術計画のワークフローで広く採用されています（2.6K+ stars）
- [MONAI](https://github.com/Project-MONAI/MONAI) - NVIDIA と King's College London による医療イメージング向けオープンソース AI ツールキットです。医用画像アノテーション（MONAI Label）、学習（MONAI Core）、デプロイ（MONAI Deploy）の基盤フレームワークを提供し、放射線、病理、内視鏡をカバーします（8K+ stars、Apache 2.0）
- [ZeroCostDL4Mic](https://github.com/HenriquesLab/ZeroCostDL4Mic) - プログラミング経験のない生物学者のために顕微鏡分野の深層学習を民主化する、Google Colab ベースのノーコードツールボックスです。多様なイメージングモダリティで AI による画像セグメンテーション、ノイズ除去、超解像、物体追跡を可能にします（Henriques Lab、640+ stars）
- [BiaPy](https://github.com/BiaPyX/BiaPy) - バイオイメージ解析のためのオープンソース深層学習ツールボックスです。設定駆動型の統一フレームワークで 2D/3D セマンティックセグメンテーション、インスタンスセグメンテーション、分類、ノイズ除去、超解像、自己教師あり学習を提供します。U-Net、Vision Transformers、ConvNeXt などの最先端アーキテクチャを統合し、高度なコーディング知識を持たない顕微鏡・生物医学イメージング研究者を対象としています（MIT License、活発に維持）
- [QuPath](https://github.com/qupath/qupath) - デジタル病理と研究のためのオープンソースバイオイメージ解析プラットフォームです。AI による細胞検出、組織分類、ホールスライド画像解析を備え、拡張可能なスクリプトとプラグインアーキテクチャを持ちます（1.3K+ stars、活発に維持）
- [BioImage.IO](https://github.com/bioimage-io/core-bioimage-io-python) - AI バイオイメージ解析のためのコミュニティ主導のモデルズーとデプロイ基盤です。深層学習モデルを Fiji、Ilastik、napari などの科学イメージングツール間で標準的に共有・検証・クロスプラットフォーム実行できるようにします（EPFL、EMBL および世界的な協力者、活発に維持）
- [CAREamics (Jug Lab, EMBL / Human Technopole)](https://github.com/CAREamics/careamics) - AI 顕微鏡画像復元のための深層学習ライブラリです。CARE（コンテンツ認識復元、Nature Methods 2018）、Noise2Void/Noise2Fast 自己教師ありノイズ除去、関連するピクセル復元アルゴリズムを、PyTorch Lightning バックエンド上の統一された pip インストール可能な学習/推論 API として実装します。Fiji プラグインと napari 統合を備え、光学・電子顕微鏡におけるノイズ除去、デコンボリューション、超解像、仮想染色のワークフローに対応します（CSBDeep の後継、157+ stars、BSD-3-Clause、活発に維持、2023-2026）
- [VisCy (Chan Zuckerberg Biohub, Nature Machine Intelligence 2025)](https://github.com/Biohub/VisCy) - 画像ベースのシングルセル表現型解析向けコンピュータビジョンモデルの学習・デプロイを行うディープラーニングパイプライン。無標識位相差顕微鏡および DIC 顕微鏡画像から核・細胞膜・複数の蛍光オルガネラマーカーを頑健に仮想染色する Cytoland（Liu, Hirata-Miyasaki et al., Nature Machine Intelligence 2025）と、タイムラプス顕微鏡画像から細胞・オルガネラの動態を自己教師あり対照学習する DynaCLR を収録。モジュラーな PyPI パッケージ、統合 CLI `viscy`、SLURM/Nextflow ワークフローを備えた uv モノレポとして構成（スター 108+、BSD-3-Clause、活発にメンテナンス中）
### ⚛ 化学・材料

#### 化学のための LLM
- [LLM4Chemistry](https://github.com/OpenDFM/LLM4Chemistry) - 化学分野の LLM に関する論文をまとめたキュレーションリストです。ファインチューニング、推論、マルチモーダルモデル、エージェント、ベンチマークを網羅しています（COLING 2025）
- [ChemMCP](https://github.com/OSU-NLP-Group/ChemMCP) - MCP 対応の AI アシスタント向けに拡張可能な化学ツールキットです。分子解析、物性予測、反応合成を統一された Python/MCP インターフェースで提供し、化学エージェントや研究ワークフローで利用できます（Apache 2.0、2025）
- [MoleCode](https://github.com/AtomFlow-AI/MoleCode) - 分子を明示的なグラフベースのコードとして表現する、LLM ネイティブな分子言語です。LLM が化学を直接操作・推論できるようにし、トークンコストを 5 分の 1 に抑えつつ、新規分子での精度は約 76～80% に達します（SMILES では約 20%）。低分子・ポリマー・Markush 構造に対応し、RDKit への可逆変換と Claude Code/Codex のエージェント Skill も提供します（AtomFlow、arXiv:2605.16480、281+ stars、MIT License、2026）

#### 材料探索
- [GNoME](https://github.com/google-deepmind/materials_discovery) - DeepMind のグラフニューラルネットワークによる材料探索ツールです。220 万件の新規結晶構造（うち最も安定なもの 38 万件）を発見し、これは従来の研究 800 年分に相当します。52 万件超の材料データセットもオープンソース化しています（Nature 2023）
- [FAIRChem (OMat24)](https://github.com/FAIR-Chem/fairchem) - Meta による材料・化学向けの包括的な ML エコシステムで、1 億 1800 万件超の DFT 計算を収録しています。EquiformerV2 モデルは Matbench Discovery で最高性能を達成しています
- [UMA (Meta FAIR, 2025-2026)](https://huggingface.co/facebook/UMA) - Universal Model for Atoms。無機材料（OMat24、sAlex）と分子（OMol25）にわたる 2 億 3500 万件超の DFT 計算で共同学習された、単一の事前学習済み汎用原子間ポテンシャルです。材料・分子・触媒・ポリマー・生体分子に対して量子精度のエネルギーと力を提供します。UMA-1.2 は分子で約 50% 高速かつ約 40% 高精度で、重みは公開され、pip でインストール可能な `fairchem-core` と LAMMPS／マルチ GPU 推論に対応しています（Meta FAIR、2026）
- [Skala 1.1 (Microsoft Research, 2026)](https://github.com/microsoft/skala) - 密度汎関数理論（DFT）向けのニューラル交換相関汎関数です。主要元素の熱化学、反応速度、非共有結合相互作用において、最先端のハイブリッド汎関数を半局所 DFT のコストで精度上回ります。PySCF/GPU4PySCF/ASE のバインディングと C++/Fortran 統合を含みます（248+ stars、MIT License）
- [All-atom Diffusion Transformers (ADiT)](https://github.com/facebookresearch/all-atom-diffusion-transformer) - 周期的な結晶と非周期的な分子を同時に生成する統一的な潜在拡散トランスフォーマーです。最大 5 億パラメータまで拡張でき、QM9、MP20、GEOM-DRUGS で SOTA を達成しています（Meta FAIR、ICML 2025、310+ stars）
- [JARVIS](https://github.com/usnistgov/jarvis) - NIST のデータ駆動型原子論的材料設計のためのオープンソースプラットフォームです。DFT データセット（JARVIS-DFT）、ML による物性予測（JARVIS-ML）、元素周期表全体にわたる材料 AI 手法のベンチマーク用リーダーボードを統合しています（384+ stars）
- [NVIDIA ALCHEMI Toolkit](https://github.com/NVIDIA/nvalchemi-toolkit) - 化学・材料科学における AI の学習と推論を高速化する開発者向けツールキットです。分子・材料 ML 向けに GPU で最適化されたワークフローを提供します（NVIDIA、2026）
- [CatGo (UCSD)](https://github.com/Hello-QM/catgo-LRG) - AI 駆動の材料計算科学デスクトップワークベンチです。インタラクティブな 3D 構造エディタ、自然言語アシスタント CatBot、ビジュアル DAG ワークフローエンジン、リモートクラスタへのアクセス、VASP・ORCA・CP2K・Quantum ESPRESSO・GPAW・DFTB+・SIESTA・LAMMPS への HPC ジョブ投入を備えています（172+ stars、AGPL-3.0、2026）
- [NequIP](https://github.com/mir-group/nequip) - E(3) 同変ニューラルネットワーク原子間ポテンシャルです。不変モデルより最大 1000 倍少ない学習データで DFT 精度を達成し、MACE や Allegro の基礎となったアーキテクチャです（Harvard、MIT、Nature Communications 2022）
- [Nequix (Meta FAIR, NeurIPS 2025 AI4Mat / ICML 2026)](https://github.com/atomicarchitects/nequix) - 「低予算」で使える材料向け同変基盤モデルです。事前学習済みの汎用原子間ポテンシャル（MPtrj 上の nequix-mp-1、OMat24 上の nequix-omat-1、OMat24・sAlex・MPtrj を組み合わせた nequix-oam-1）を公開し、フォノンファインチューニング（PFT）による高精度な格子動力学と解析的ヘッセ行列に対応しています。ASE 計算機と JAX/PyTorch バックエンド、OpenEquivariance カーネルを備え、pip でインストールできます（Atomic Architects、76+ stars、MIT License、2025-2026）
- [Allegro](https://github.com/mir-group/allegro) - 高度にスケーラブルな同変ディープラーニングポテンシャルです。第一原理精度で数百万原子の分子動力学を可能にし、大規模原子論モデリング向けの E(3) 同変アーキテクチャに基づいています（mir-group、MIT License、480+ stars）
- [SchNetPack](https://github.com/atomistic-machine-learning/schnetpack) - 原子論シミュレーションにおけるディープニューラルネットワークのための PyTorch ツールキットです。分子動力学と量子化学向けに SchNet、DimeNet++、PaiNN、GemNet を実装しています（900+ stars）
- [TorchANI (J. Chem. Inf. Model. 2020)](https://github.com/aiqm/torchani) - ANI 系ニューラル原子間ポテンシャルの公式な無料オープンソース PyTorch 実装です。エネルギーと力で学習した ANI-1ccx/ANI-1x/ANI-2x の事前学習済みアンサンブル、単位変換、ASE 統合を備えています。有機分子・生体分子の ML 力場ワークフローで広く使われる ANI エコシステムの基盤です（AIQMS、560+ stars、MIT License、活発にメンテナンス中）
- [MLatom](https://github.com/dralgroup/mlatom) - ML と量子化学手法による原子論シミュレーションのオープンソースパッケージです。半経験的コストで DFT を超える精度を実現する AI 拡張量子手法 AIQM1/AIQM2 の本拠地であり、カーネルリッジ回帰（KREG）ポテンシャル、ANI ネットワークのネイティブ実装、Δ 学習ワークフロー、MDtrajNet トラジェクトリモデルを備えています。Python ライブラリ、入力ファイル、コマンドラインから利用できます（Dral group / Xiamen University、168+ stars、Apache 2.0、活発にメンテナンス中）
- [pymatgen](https://github.com/materialsproject/pymatgen) - Python Materials Genomics。構造と分子のクラスを備え、多数の電子構造コードをサポートする堅牢な材料解析ライブラリです。Materials Project を支える基盤ツールキットです（Berkeley Lab、1.8K+ stars）
- [MACE](https://github.com/ACEsuit/mace) - 機械学習原子間ポテンシャル
- [graph-pes (University of Oxford)](https://github.com/vldgroup/graph-pes) - グラフベースの機械学習原子間ポテンシャルを構築・学習・配備するための統一フレームワークです。単一の graph-pes-train パイプラインで PaiNN、NequIP、MACE など多くのアーキテクチャをゼロから学習したり、既存の基盤モデルをファインチューニングしたりできます。ASE、LAMMPS、torch-sim を介した構造最適化と MD のドライバを備え、pip/conda でインストール可能で、新しい MLIP 手法の試作に向けた明確で文書化された API を提供します（Deringer group、131+ stars、MIT、v1.0.2、Zenodo DOI 付き、2026）
- [psiflow (npj Comput. Mater. 2024)](https://github.com/molmod/psiflow) - 機械学習原子間ポテンシャルを生成するためのスケーラブルなアクティブラーニングワークフローエンジンです。学習・サンプリング・ラベリングのループ全体（CP2K/ORCA/GPAW による結合クラスタレベルまでの QM 参照計算、ポテンシャル学習、i-PI と PLUMED メタダイナミクスによる強化サンプリング MD）を Parsl 管理のパイプラインで、データベースやウェブサーバなしにローカル・HPC・クラウドのノード上で編成します。設定済みの Apptainer コンテナは LUMI や MeluXina といった大型スーパーコンピュータで本番利用できます（UAntwerp molmod group、144+ stars、MIT License、活発にメンテナンス中）
- [DeepMD-kit (Science Advances 2018 / JCP 2022)](https://github.com/deepmodeling/deepmd-kit) - 多体ポテンシャルエネルギー表現と分子動力学のためのディープラーニングパッケージです。Deep Potential フレームワークを実装し、LAMMPS、GROMACS、AMBER、OpenMM、i-PI への GPU 加速モデルインターフェースを提供します。材料・分子・生体分子にわたってファインチューニング可能な事前学習済み汎用原子間ポテンシャル DPA-2（NeurIPS 2024）を提供し、オープンな DeepModeling エコシステムの中心となっています（DeepModeling、2.1K+ stars、LGPL-3.0、活発にメンテナンス中）
- [matgl (Materials Virtual Lab)](https://github.com/materialyzeai/matgl) - 材料科学向けのグラフディープラーニングライブラリです。元素周期表全体にわたる汎用原子間ポテンシャル M3GNet を支え、PyTorch と DGL 上で物性予測、構造緩和、結晶生成を提供します（576+ stars、BSD-3-Clause、活発にメンテナンス中）
- [CHGNet](https://github.com/CederGroupHub/chgnet) - 電荷と磁気モーメントを考慮した事前学習済み汎用ニューラルポテンシャルです。Materials Project の 150 万件超の無機材料構造で学習され、電荷を考慮した分子動力学と状態図予測を可能にします（Berkeley、Nature Machine Intelligence 2023 表紙）
- [MatterGen](https://github.com/microsoft/mattergen) - 無機材料設計のための拡散ベース生成モデルです。化学組成、対称性、体積弾性率、バンドギャップ、磁気特性で生成を誘導し、従来手法より 2 倍高い確率で安定な新規構造を生成します。合成された TaCr₂O₆ で実験的に検証されています（Microsoft、Nature 2025）
- [MatterSim](https://github.com/microsoft/mattersim) - 元素・温度・圧力にわたるディープラーニング原子論モデル
- [ORB](https://github.com/orbital-materials/orb-models) - 元素周期表全体にわたる材料・分子・生体分子の原子論シミュレーション向けの汎用機械学習原子間ポテンシャルです。オープンな事前学習済みモデルと推論ツールを提供します（Orbital Materials、2024-2025）
- [SevenNet (JCTC 2024)](https://github.com/MDIL-SNU/SevenNet) - グラフニューラルネットワーク原子間ポテンシャルのパッケージです。効率的なマルチ GPU 並列分子動力学シミュレーションに対応し、ML ポテンシャルによる大規模原子論モデリングを可能にします（MDIL-SNU、MIT License）
- [TorchMD-NET (ICLR 2022)](https://github.com/torchmd/torchmd-net) - Equivariant Transformer（ET）アーキテクチャとその効率的な後継である TensorNet を用いてニューラル原子間ポテンシャルを学習する PyTorch フレームワークです。テンソル次数に対して線形の計算量で同変メッセージパッシングを実現します。MACE-OFF や SPICE モデルを支え、分子動力学や材料シミュレーションのワークフローで広く採用されています（Amsterdam Machine Learning Lab / De Fabritiis Group、483+ stars、MIT License、活発にメンテナンス中）
- [TMol (RosettaCommons)](https://github.com/RosettaCommons/tmol) - 微分可能な Rosetta：全原子 Rosetta スコアリングスタック（全原子スコアリング、側鎖パッキング、最小化、FastRelax）を PyTorch と JAX で再実装し、座標スコアリングを通じた勾配計算に対応。CPU または CUDA（Apple silicon 上での Metal オフロードを含む）上でバッチ化されたタンパク質・核酸・リガンド・複合体を処理でき、Rosetta 基盤モデルと組み合わせた勾配ベースのタンパク質設計・精密化パイプラインを実現（RosettaCommons、248+ スター、BSD-3-Clause、PyPI `tmol`、活発にメンテナンス中）
- [LLaMat (Nature Machine Intelligence 2026)](https://github.com/M3RG-IITD/llamat) - 材料科学研究向けの大規模言語モデルファミリーです。約 300 億の材料科学トークンで LLaMA-2/3 を継続事前学習することで、材料タスクで商用 LLM を上回り、過学習モデルにおける「適応の硬直性」を明らかにします。MatNLP ベンチマークと CIF 結晶生成を含みます（IIT Delhi M3RG、MIT License）
- [Crystal Graph CNNs](https://github.com/txie-93/cgcnn) - 結晶物性予測
- [MatBench](https://github.com/materialsproject/matbench) - マテリアルズインフォマティクスのベンチマーク
- [matminer (Computational Materials Science 2018)](https://github.com/hackingmaterials/matminer) - 材料科学向けのデータマイニングツールキットです。結晶構造、組成、バンド構造を ML に使える記述子に変換する 100 以上の特徴量化機能に加え、Materials Project、AFLOW、Citrination からのプログラム的な取得を提供します。MatBench エコシステムと数百のマテリアルズインフォマティクス研究を支えています（Berkeley Lab / LBNL、624+ stars、BSD 系 LBNL ライセンス、活発にメンテナンス中）
- [Best of Atomistic Machine Learning](https://github.com/JuDFTteam/best-of-atomistic-machine-learning) - 材料科学向け原子論 ML プロジェクトのキュレーションリスト
- [Materials Simulation Skills](https://github.com/HeshamFS/materials-simulation-skills) - テスト済みの Python 計算ツールを備えた 24 種類の Agent Skills により、AI コーディングエージェントに計算材料科学および数値シミュレーションの実践的専門知識を付与：CFL/数値安定性チェック、ソルバー選定、メッシュ生成、収束診断、検証と妥当性確認（V&V）、FAIR データ、材料オントロジー、HPC ワークフローに対応。オープンな Agent Skills 規格に準拠し、Claude Code、Codex、Cursor など 20 以上のエージェントツールで動作し、PyPI パッケージと CI を提供（ICAMS、ルール大学ボーフム、96+ スター、Apache 2.0、2025）

#### 化学合成
- [AiZynthFinder](https://github.com/MolecularAI/aizynthfinder) - AstraZeneca の産業レベルの逆合成計画ツールです。MCTS を用いて分子を購入可能な前駆体へ再帰的に分解し、多段階ルートのスコアリングとカスタムの単段階モデルに対応します（v4.0、2024）
- [Molecular Transformers](https://github.com/pschwllr/MolecularTransformer) - 化学反応予測と合成計画のための AI
- [Syntheseus (Microsoft Research, Faraday Discussions 2024)](https://github.com/microsoft/syntheseus) - エンドツーエンドの逆合成計画のためのオープンソースフレームワークです。多段階探索アルゴリズム（MCTS、retro*、retro-fallback）を標準化された API の背後で最先端の単段階反応モデルのラッパーと組み合わせ、合成計画パイプラインのベンチマークと迅速な試作を可能にします。RetroGFN、TANGO、SimpRetro で採用されています（arXiv 2310.19796、217+ stars、MIT License、活発にメンテナンス中）
- [SyntheMol (Stanford, Nature Machine Intelligence 2024)](https://github.com/swansonk14/SyntheMol) - 抗生物質探索のための生成 AI システムです。実際の化学反応を介して分子ビルディングブロックを組み合わせることで数十億の合成可能な分子を探索し、耐性菌に有効な新規化合物を実験的に検証します
- [ReaSyn V3 (NVIDIA BioNeMo, ICLR 2026 Oral)](https://github.com/NVIDIA-BioNeMo/ReaSyn) - 立体化学を考慮した生成型合成経路モデルです。購入可能なビルディングブロックから標的分子までの完全な反応ツリーを、ボトムアップおよびトップダウン探索を備えたエンコーダ・デコーダ Transformer により Chain-of-Reaction 系列として符号化します。単一の約 143M パラメータの V3 モデル（2026-12-16 公開）が V2 のデュアルモデルパイプラインを置き換え、推論を 6〜20 倍高速化し、nvMolKit により GPU 常駐のビルディングブロックインデックスを 40 分の 1 に縮小（830 万個のビルディングブロックで 130 GB → 3.3 GB）しつつ、ChEMBL-1K の再構築率を約 25% から約 43% へ引き上げました。学習／推論コードと HuggingFace／NGC の重みを公開しています（122+ stars、Apache 2.0 コード／NVIDIA Open Model License 重み）

#### 実験自動化とロボティクス
- [PyLabRobot](https://github.com/PyLabRobot/pylabrobot) - 実験自動化のためのインタラクティブでハードウェア非依存の SDK です。複数メーカーの分注装置、プレートリーダー、その他の実験機器をプログラムで制御でき、自己駆動型ラボや AI 駆動の実験実行の基盤インフラとなります（447+ stars）
- [RoboChem-Flex](https://github.com/Noel-Research-Group/Robochem_Flex) - 低コストでモジュール式の自己駆動型ラボプラットフォームです。オープンな制御ソフトウェア、装置の CAD/PCB ファイル、サンプル最適化キャンペーンによって自律的な化学実験を民主化します（Noël Research Group、University of Amsterdam、Apache 2.0、2026）
- [BayBE (EMD Group / Merck KGaA)](https://github.com/emdgroup/baybe) - ベイズ最適化と実験計画のオープンソースフレームワークで、自律合成プラットフォーム AlphaFlow（Nature 2024）を含む自己駆動型ラボキャンペーンの最適化エンジンとして機能します。サロゲートモデル、アクティブ／転移学習戦略、化学を考慮したエンコーディング（RDKit フィンガープリント、記述子）、botorch ベースの不確実性処理を統一された pip インストール可能な API で提供します（513+ stars、Apache 2.0、2023-2026）
### 🌌 物理学と天文学

#### 物理学のための機械学習
- [AlphaQubit](https://github.com/google-deepmind/alphaqubit) - Google DeepMind と Google Quantum AI による量子誤り訂正向けの Transformer ベースのニューラルネットワークデコーダです。実際の Sycamore 量子プロセッサのデータで学習し、コード距離 3 と 5 においてテンソルネットワークや相関マッチングのデコーダを上回り、フォールトトレラント量子計算を可能にする ML の役割を示しています（Nature 2024）
- [FermiNet](https://github.com/google-deepmind/ferminet) - DeepMind の ab initio 量子化学向けニューラルネットワークです。反対称波動関数を用いた変分モンテカルロで多電子シュレーディンガー方程式を直接解き、励起状態へ拡張されています（Phys. Rev. Research 2020、Science 2024）
- [NetKet](https://github.com/netket/netket) - 多体量子系のための機械学習ツールキットです。ニューラル量子状態、変分モンテカルロ、テンソルネットワークアルゴリズムを実装し、凝縮系物理学や量子化学の基底状態・動力学問題を解きます（EPFL および共同研究者、Nature Physics 2019/2022+、670+ stars）
- [DeepQMC](https://github.com/deepqmc/deepqmc) - 深層分子波動関数の変分最適化のための JAX ベースのオープンソースソフトウェアスイートです。設定可能な FermiNet、PauliNet、Psiformer、LapNet、DeepErwin のアンザッツによるニューラル試行波動関数で電子の基底・励起状態を解き、分子配置間の幾何学的転移性と有効内殻ポテンシャルをサポートします（FU Berlin / Noé group、J. Chem. Phys. 2023、420+ stars、MIT License）
- [ParT / Particle Transformer (Nature Machine Intelligence 2024)](https://github.com/jet-universe/particle_transformer) - 高エネルギー物理学向けの Transformer アーキテクチャです。粒子ジェットを構成粒子の順序のない集合として扱い、粒子間のペアワイズアテンションで相互作用を捉えます。大規模な JetClass ベンチマークで最先端のジェットタギングを達成し、LHC のフレーバータギングパイプラインで広く採用されています（Meta FAIR & Penn State、135+ stars、MIT License、2023-2024）
- [GraphNeT (JOSS 2022)](https://github.com/graphnet-team/graphnet) - ニュートリノ望遠鏡における深層学習イベント再構成のためのオープンソース Python フレームワークです。疎なチェレンコフ検出器の読み出しをグラフ構造の入力に変換し、グラフニューラルネットワークに渡します。任意の検出器形状（IceCube、KM3NeT、ESSνSB、Baikal-GVD）に対応し、従来の再構成より数桁高速な推論を実現します。低エネルギーニュートリノ分類や北天拡張点源探査など、公開された IceCube 解析を支えています（IceCube Collaboration とパートナー、118+ stars、Apache 2.0、活発にメンテナンス中）
- [JAX-MD](https://github.com/jax-md/jax-md) - JAX による分子動力学
- [Neural ODEs](https://github.com/rtqichen/torchdiffeq) - ニューラルネットワークによる微分方程式
- [Physics-Informed Neural Networks](https://github.com/maziarraissi/PINNs) - 物理制約付き機械学習
- [EquiformerV2](https://github.com/atomicarchitects/equiformer_v2) - 3D 原子グラフ向けの改良された等変 Transformer（ICLR2024）
- [EquiformerV3](https://github.com/atomicarchitects/equiformer_v3) - 原子系および機械学習原子間ポテンシャル向けの、効率的で表現力が高く汎用的な SE(3) 等変グラフアテンション Transformer のスケーリング（MIT License、2026）
- [Equiformer](https://github.com/atomicarchitects/equiformer) - 等変グラフアテンション Transformer（ICLR2023）
- [TORAX](https://github.com/google-deepmind/torax) - 核融合研究向けの微分可能なトカマク炉心輸送シミュレータです。PDE ソルバを JAX の自動微分とニューラルネットワークサロゲートに結合し、高速な順方向モデリング、パルス設計、軌道最適化を実現します（Google DeepMind、Apache 2.0）
- [DiffPhysDrone (Nature Machine Intelligence 2025)](https://github.com/HenryHuYu/DiffPhysDrone) - 視覚ベースの敏捷な飛行のために微分可能物理でエンドツーエンドに学習された初の実機クアッドローターです。物理情報を組み込んだニューラルコントローラでシミュレーション学習と実環境展開を橋渡しします（558+ stars）
- [Walrus (arXiv 2025)](https://github.com/PolymathicAI/walrus) - 連続体力学のための分野横断基盤モデルです。63 変数にわたる 19 の物理シナリオで学習され、ストライド変調とパッチジッタリングによる適応計算で長期安定性を確保します（Polymathic AI、293+ stars、MIT License）
- [GeoPT (ICML 2026)](https://github.com/Physics-Scaling/GeoPT) - 持ち上げ幾何事前学習による汎用物理シミュレーションの統合事前学習モデルです。静的幾何を合成ダイナミクスで拡張し、物理ラベルなしでダイナミクス認識の自己教師あり学習を可能にします。流体力学・固体力学にわたる産業グレードのベンチマークを改善しつつ、ラベル付きデータ要件を 20〜60% 削減します（Physics-Scaling、224+ stars）

#### 天文学と天体物理学
- [AstroCLIP](https://github.com/PolymathicAI/AstroCLIP) - Polymathic AI による銀河向けのクロスモーダル自己教師あり基盤モデルです。マルチバンド銀河画像と光学スペクトルを共有潜在空間に同時に埋め込み、ゼロショット／少数ショットの赤方偏移推定、銀河物性予測、形態分類、クロスモーダル類似検索を可能にします（MNRAS Letters 2024）
- [AION (arXiv 2025)](https://github.com/PolymathicAI/AION) - Polymathic AI の天文サーベイ向け大規模オムニモーダル基盤モデルです。画像、スペクトル、測光、カタログ項目を含む 39 種類のデータモダリティをシームレスに統合し、過去のサーベイにまたがる類似検索、物性予測、生成モデリングを実現します（MIT）
- [Tyche-1](https://huggingface.co/tyche-space/tyche-1) - Thinking Machines の Inkling-2-Mini を事後学習した、自律的で実行可能な観測天文学向けのオープンウェイト 26B パラメータモデルです。可視光、赤外線、サブミリ波、電波、X 線のアーカイブデータにわたり、科学計算用 Python（`astropy`、`scipy`、`numpy`）を記述・実行・自己修復します。NVFP4/MLX のローカルビルド、2 ターンの ReTool スキャン CLI、再現可能な評価ログを同梱し、Astro2Method-50 で 86.0%、181 タスクの全波長実行可能ベンチマークで 89.75% を達成しており、実観測データから隠れた TESS 食連星を検出しています（Tyche Labs、Apache 2.0、2026）
- [ML4GW (A3D3 Institute, JOSS 2025)](https://github.com/ML4GW/ml4gw) - 重力波物理でニューラルネットワークを学習するための PyTorch ライブラリです。微分可能な PSD 推定、ホワイトニング、SNR 計算、干渉計応答の投影、波形シミュレーション、ストリーミングデータローダを提供します。LIGO–Virgo–KAGRA の観測運転でコンパクト連星合体のリアルタイム検出に展開される NSF A3D3/ML4GW パイプラインの共通バックエンドです（35+ stars、GPL-3.0、2022-2026）
- [DINGO (PRL 2021 / ICLR 2022)](https://github.com/dingo-gw/dingo) - 重力波のベイズパラメータ推定のための償却型シミュレーションベース推論です。数百万のシミュレーション波形と検出器ノイズ PSD で条件付き正規化流を学習し、実際のコンパクト連星合体イベントの事後推論を MCMC の約 1 日に対し約 1 分で完了させます。物理的対称性を利用する群等変 GNPE、漸近的に正確な DINGO-IS ニューラル重要度サンプリング補正、柔軟な推論のための Transformer ベースの DINGO-T1 変種、中性子星合体の電磁波フォローアップのためのサブ秒推論を可能にする BNS 拡張を導入しています（Max Planck Institute for Intelligent Systems & AEI Potsdam、132+ stars、MIT License、活発にメンテナンス中）
- [AstroPy](https://github.com/astropy/astropy) - Python 天文学ツール
- [Gaia Archive](https://gea.esac.esa.int/archive/) - ML 向け恒星データ
- [DeepSphere](https://github.com/deepsphere/deepsphere-pytorch) - 天文学向け球面 CNN
- [exoplanet](https://github.com/exoplanet-dev/exoplanet) - PyMC と Aesara/JAX 上に構築された、系外惑星の特性評価のための高速でスケーラブルな MCMC ツールキットです。トランジット光度曲線、動径速度、アストロメトリのための微分可能な確率モデルを提供し、勾配ベース推論（NUTS）とハミルトニアンモンテカルロによる頑健なパラメータ推定、モデル比較、不確実性定量を時系列天文学で可能にします（exoplanet-dev、JOSS 2021、242+ stars、MIT License、活発にメンテナンス中）

### 🌍 地球・気候科学

#### 気候モデリング
- [GenCast](https://github.com/google-deepmind/graphcast) - Google DeepMind の拡散ベースの 0.25° 解像度アンサンブル天気予報モデルです。15 日先までの 97.2% のターゲットで ECMWF ENS を上回り、コードと重みが公開されています（Nature 2024）
- [WeatherNext (Google DeepMind, 2025-2026)](https://github.com/google-deepmind/weathernext) - DeepMind と Google Research による運用品質のオープンな天気モデル群です。WeatherNext Graph（決定論的 GNN 中期予報、GraphCast として公開）、WeatherNext Gen（拡散アンサンブル、GenCast として公開）、WeatherNext 2（最先端の全球中期・サイクロン予報で 15 日超も有効、0.25° で運用）、WeatherNext Cyclones（熱帯低気圧の進路予報の突破口、Nature 2026）を含み、公式コードとオープンな重みを提供します（Apache 2.0、7.6K+ stars）
- [Aurora](https://github.com/microsoft/aurora) - Microsoft の地球システム基盤モデルで、複数解像度での天気、大気汚染、海洋波の予報をサポートし、100 万時間超の多様な大気データで学習されています（Nature 2025）
- [Aardvark Weather (Cambridge MLIP, Nature 2025)](https://github.com/anna-allen/aardvark-weather-public) - 物理ベースの再解析ではなく、生の異種地球観測から直接学習する初のエンドツーエンドのデータ駆動型天気予報システムです。全球格子予報と任意地点予報の両方を出力し、モデル重み、学習コード、将来のエンドツーエンド天気モデル構築のための ML 対応観測データセット（2007-2019）を公開します（221+ stars、CC0-1.0）
- [Earth-Copilot](https://github.com/microsoft/Earth-Copilot) - Microsoft の AI 駆動型地理空間地球科学アプリケーションで、130 以上の衛星コレクションを自然言語で探索・可視化・分析できます。STAC 統合、マルチエージェントバックエンド、MCP サーバー、デプロイ可能な React/FastAPI スタックを備えています（MIT、2025）
- [U-Cast (Rose-STL-Lab, ICML 2026)](https://github.com/Rose-STL-Lab/u-cast) - 標準的な U-Net 上に構築された、驚くほどシンプルで効率的な最先端の確率的天気予報器です。決定論的 MAE 事前学習の後、モンテカルロドロップアウトによる短い CRPS 微調整を行い、1.5° 解像度で GenCast や IFS ENS の確率的スキルに匹敵または上回ります。主要な CRPS モデルより 10 倍以上少ない学習計算量、拡散モデルより 10 倍以上低い推論レイテンシを実現し、H200 GPU 12 日未満で学習、15 日アンサンブル予報を 3 秒で生成します。公式コードと学習済みチェックポイント付きです（UCLA、41+ stars、Apache 2.0）
- [OneForecast (ICML 2025)](https://github.com/YuanGao-YG/OneForecast) - 全球から領域までの地球システム予報のための汎用グラフニューラルネットワークフレームワークです。マルチグリッド理論と動的システムの視点を組み合わせ、対象領域を高密度化して局所的な高周波特徴を捉えるマルチスケールグラフを構築します。動的ゲーティングユニットを備えた適応的メッセージパッシングがオーバースムージングに対するハイパスフィルタとして機能することが理論的に証明され、ニューラルネストグリッド法が高解像度領域予報の境界情報損失を緩和します。因果的に結合された海洋-大気の圏間モデリングへ拡張され、極端現象予測に強みを持ち、推論／学習コード、学習済み重み、前処理済みデータを公開しています（中国人民大学 & 香港理工大学、213+ stars、MIT License）
- [WeatherGenerator (ECMWF, 2025-2026)](https://github.com/ecmwf/WeatherGenerator) - ECMWF が NVIDIA と WeatherGenerator コンソーシアムとともに開発したオープンソースの機械学習地球システムモデルです。再解析、予報データ、大気・海洋・陸域の多様な観測で学習され、地球システム力学の頑健なマルチスケールモデルを提供します。最初のリリース（v0.1、ERA5 で学習）は既存の AI モデルに匹敵する全球確率予報スキルを示し、オープンな学習フレームワークと設定駆動のマルチデータセット取り込みパイプラインを備えています（Apache 2.0）
- [ClimaX](https://github.com/microsoft/ClimaX) - Microsoft 初の天気・気候基盤モデルで、Vision Transformer ベースのアーキテクチャを異種データセットで学習しています（ICML 2023）
- [NeuralGCM](https://github.com/neuralgcm/neuralgcm) - Google Research の ML／物理ハイブリッド大気モデルで、学習された力学と物理的制約を組み合わせ、2〜15 日予報と 40 年気候シミュレーションで従来モデルを上回ります。ECMWF と共同開発されました（Nature 2024）
- [NVIDIA Earth-2](https://github.com/NVIDIA/earth2studio) - 世界初の完全にオープンで高速化された天気 AI ソフトウェアスタックで、生成 AI を用いた中期予報とナウキャストモデルを提供します（2026 年 1 月）
- [Pangu-Weather](https://github.com/198808xc/Pangu-Weather) - ファーウェイの 0.25° 解像度の 3 次元高解像度全球天気予報モデルです。すべての変数と予報時間で従来の数値予報を包括的に上回った最初の AI 手法で、ECMWF の運用予報に統合されています（Nature 2023）
- [FuXi (Nature 2023)](https://github.com/tpys/FuXi) - 復旦大学のカスケード機械学習予報システムで、15 日全球天気予報を行います。ハード制約手法を備えた 3D 地球専用 Transformer を採用し、従来の数値予報や AI ベースラインに対して最先端の精度を達成しています
- [FengWu](https://github.com/OpenEarthLab/FengWu) - 上海 AI Lab の深層学習ベースの全球天気予報モデルで、有効な予報を 10 日先超まで押し広げ、推論コードと学習済み ONNX 重みをオープンソース化しています（arXiv 2023）
- [Stormer (Argonne National Lab & U Chicago, NeurIPS 2024)](https://github.com/tung-nd/stormer) - 最小限の変更を加えた Vision Transformer による、有効で信頼性の高い中期天気予報です。天気特有のパッチ埋め込み、可変時間間隔にわたるランダム化ダイナミクス予報、気圧重み付き損失を導入しています。短期で競争力があり、WeatherBench 2 で 7 日以降は従来手法を上回りつつ、学習データと計算量は桁違いに少なく、モデルサイズと学習トークンに対して良好なスケーリングを示します（MIT License）
- [ai-models (ECMWF)](https://github.com/ecmwf-lab/ai-models) - ECMWF の統合フレームワークとコマンドラインツールで、ECMWF の運用データ基盤上で AI ベースの天気予報モデル（GraphCast、Aurora、Pangu、NeuralGCM、FourCastNet）を実行できます。最先端の気象 AI システム間の標準化された推論とベンチマークを可能にします（ECMWF、576+ stars）
- [Anemoi (ECMWF)](https://github.com/ecmwf/anemoi-core) - ECMWF のデータ駆動型天気モデル構築のための統合オープンソースフレームワークです。GRIB/NetCDF アーカイブから ML 対応の学習データセットを作成し（anemoi-datasets）、グラフニューラルネットワークや Transformer を学習し（anemoi-training、ECMWF の AIFS 予報を支える）、分散推論を実行する（anemoi-inference）モジュール式パッケージを備え、実運用で実証された HPC スケーラビリティを持つ設定駆動型レシピを使用します（174+ stars、Apache 2.0、活発にメンテナンス中、2026）
- [Prithvi WxC](https://huggingface.co/ibm/prithvi-wxc) - IBM と NASA のオープンソース 23 億パラメータの天気・気候基盤モデルで、160 の MERRA-2 変数で学習され、デスクトップで動作します。気候ダウンスケーリングや重力波パラメータ化向けの微調整済み変種もあります
- [ClimateBench](https://github.com/duncanwp/ClimateBench) - ML モデル向け気候データベンチマーク
- [WeatherBench](https://github.com/pangeo-data/WeatherBench) - 天気予報ベンチマーク
- [WeatherBench2](https://github.com/google-research/weatherbench2) - データ駆動型全球天気モデルの次世代ベンチマークで、標準化された評価フレームワークと ML 予報向けのキュレーション済みデータセットを提供します（Google Research、2024）
- [WeatherGFT](https://github.com/black-yt/WeatherGFT) - 細粒度の天気予報のための物理-AI ハイブリッドモデリング（NeurIPS'24）
- [GeoAI](https://github.com/opengeos/geoai) - 衛星／航空画像解析、モデル学習、推論、インタラクティブな可視化、QGIS 統合のための高レベルなオープンソース地理空間 AI パッケージで、PyTorch/Transformers とリモートセンシングワークフローを橋渡しします（MIT、2026）
- [segment-geospatial](https://github.com/opengeos/segment-geospatial) - Segment Anything Model（SAM）で地理空間データをセグメント化する Python パッケージで、衛星・航空画像におけるゼロショット物体セグメンテーションを可能にし、リモートセンシングや地球観測に役立ちます（MIT、4k+ stars）
- [Awesome Large Weather Models](https://github.com/jaychempan/Awesome-LWMs) - AI 地球科学向け大規模天気モデルのキュレーションリスト
- [TorchGeo (JOSS 2022)](https://github.com/torchgeo/torchgeo) - 地理空間データの深層学習のための PyTorch ドメインライブラリで、70 以上の標準ベンチマークデータセット（Landsat、Sentinel-1/2、NAIP、MODIS、CDL）、地理空間を考慮したサンプラーと変換、衛星／航空画像解析・土地被覆マッピング・変化検出向けの学習済み重みを提供します。地理空間 ML エコシステムの基盤となるデータ／学習レイヤーであり、TerraTorch の基盤でもあります（当初は Microsoft Research、現在は TorchGeo コミュニティ、4.2K+ stars、MIT License、活発にメンテナンス中）
- [TerraTorch](https://github.com/IBM/terratorch) - 地理空間基盤モデルを微調整するための Python ツールキット
- [Earth-Agent](https://github.com/opendatalab/Earth-Agent) - 地球観測向けの LLM エージェントフレームワークで、5 つの機能キットにわたる 104 の専門ツールを備えています
- [AI for Earth](https://planetarycomputer.microsoft.com/) - Microsoft の環境 AI
- [ClimateKG (AACL 2026)](https://github.com/aayushacharya/climatekg) - 気候モデル向けの LLM ベースの知識グラフ構築パイプラインで、検証済みの情報源と気候科学の出版物を組み合わせます。抽出コード、KG 構築スクリプト、公開データを提供します（MIT License、2+ stars）
- [IceNet (Nature Communications 2021)](https://github.com/icenet-ai/icenet) - 英国南極調査所とアラン・チューリング研究所の、季節的な北極海氷予測のための確率的深層学習システムです。CMIP6 の歴史シミュレーションと ERA5/OSI-SAF 観測で U-Net アンサンブルを学習し、数か月先までの月別海氷密集度を予測して短いリードタイムで SEAS5 を上回ります。icenet-ai ライブラリは pip でインストール可能な運用予報パッケージで、データダウンロード、学習、予測のパイプラインを含みます（MIT License、34+ stars、活発にメンテナンス中）

#### 水文学と水資源
- [NeuralHydrology (KIT, HESS 2019/2021)](https://github.com/neuralhydrology/neuralhydrology) - カールスルーエ工科大学（KIT）の、大規模サンプル水文学で深層学習モデルを学習するための Python ライブラリです。数百の流域から普遍的・地域的・局所的な水文挙動を学習する LSTM ベースの降雨-流出モデリングを導入しています。流量予報、洪水予測、干ばつ研究で広く使われ、CAMELS と Caravan のベンチマークデータセットをサポートします（581+ stars、BSD-3-Clause、活発にメンテナンス中）

#### 地球物理学と地震学
- [SeisBench](https://github.com/seisbench/seisbench) - 地震学における機械学習のためのツールボックスで、深層学習による地震相ピッキング、地震検出、波形解析のための統一インターフェースを複数のベンチマークデータセットと学習済みモデルにわたって提供します（397+ stars、活発にメンテナンス中）
- [EQTransformer (Nature Communications 2020)](https://github.com/smousavi05/EQTransformer) - 連続地震波形上で地震検出と P/S 相ピッキングを同時に行う自己注意 Transformer です。大規模な STEAD ベンチマークデータセットで学習され、従来の検出手法よりはるかに少ない誤検出で済みます。地震観測所で地震モニタリングに広く採用され、SeisBench のモデルコレクションに含まれ、リアルタイム展開向けの効率的な後継 EQT-Mini/EQT-Lite に拡張されています（Stanford、418+ stars、MIT License、活発にメンテナンス中）
- [PhaseNet (GJI 2019)](https://github.com/AI4EPS/PhaseNet) - P/S 地震到達時刻ピッキングのための U-Net 型深層ニューラルネットワークです。北カリフォルニア地震データセンターの数百万の波形で学習され、解析者に近いピッキング精度を数桁高い速度で達成し、STA/LTA が失敗する低 SN 比のトレースでも頑健です。深層学習フェーズピッキングの基礎的リファレンスであり、SeisBench のモデルコレクションや国家地震ネットワークに統合され、PhaseNet-DAS が分散音響センシングへ拡張しています（Stanford AI4EPS、386+ stars、MIT License、活発にメンテナンス中）

#### リモートセンシングと地理空間 AI
- [TorchGeo](https://github.com/microsoft/torchgeo) - 地理空間深層学習のための PyTorch ドメインライブラリで、リモートセンシング、土地被覆マッピング、環境モニタリング向けの標準データセット、サンプラー、変換、学習済みモデルを提供します（Microsoft、4K+ stars）
- [Prithvi-EO-2.0 (IBM & NASA, 2024)](https://github.com/NASA-IMPACT/Prithvi-EO-2.0) - 地球観測向けの多用途なマルチテンポラル地理空間基盤モデルです。ViT ベースのマスク付きオートエンコーダに 3D 時空間パッチ埋め込みと地理位置／時間メタデータのエンコーディングを組み合わせています。NASA の調和済み Landsat・Sentinel-2 アーカイブの 30m 解像度の全球時系列サンプル 420 万件で事前学習され、300M/600M パラメータ変種と、洪水検出、山火事跡、地滑り検出、作物セグメンテーション、土地被覆、バイオマス推定の微調整設定を提供します（258+ stars、MIT License）
- [Clay Foundation Model](https://github.com/Clay-foundation/model) - 非営利の Clay Foundation による地球観測向けオープンソース自己教師あり視覚基盤モデルです。マルチモーダル衛星画像（Sentinel-1/2、Landsat 8-9、NAIP、MODIS、LINZ DEM）で事前学習されたマスク付きオートエンコーダ ViT で、位置／時間埋め込みを備え、分類、セグメンテーション、変化検出、類似検索、少数ショットの下流地理空間タスクをサポートします（Apache 2.0、v1.5 2024-2025）
- [Complementarity of Remote Sensing Foundation Models (GIScience & Remote Sensing 2026)](https://github.com/DavidePiccinini98/Complementarity_of_Remote_Sensing_Foundation_Models) - Politecnico di Torino による相補的リモートセンシング基盤モデルの研究（DOI 10.1080/15481603.2026.2775164）の公式コードおよびチェックポイント。6 つの Pangaea-bench ベンチマークにおける分類・セグメンテーション・変化検出を対象に、個別の凍結エンコーダー（DOFA、Prithvi、RemoteCLIP、TerraMind、BaseMixer）と、チャネル連結／ゲーティングおよび線形ミキサーによるペア・トリプレット融合を比較しています（MIT License、2026）
- [Satlas](https://github.com/allenai/satlas) - Allen Institute for AI の衛星画像解析向け全球地理空間基盤モデルで、Sentinel-2 データから建物、風力タービン、樹木、土地被覆を大規模にマッピングできます。オープンソースの重みと推論ツールを提供します（2024）
- [SkySensePlusPlus](https://github.com/kang-wu/SkySensePlusPlus) - 地球観測向けの意味強化型マルチモーダルリモートセンシング基盤モデルです（Nature Machine Intelligence 2025）。多様な衛星画像モダリティにわたる汎用解釈を可能にし、重みとベンチマークを公開しています
- [TESSERA (CVPR 2026)](https://github.com/ucam-eo/tessera) - ケンブリッジ大学の時系列衛星画像向け基盤モデルで、地球観測から時間パターンを効率的に抽出し、土地分類、林冠高予測などのリモートセンシングタスクに活用できます
- [TerraMind (IBM & ESA, 2025)](https://github.com/IBM/terramind) - 地球観測向け初の任意対任意生成基盤モデルで、単一アーキテクチャにより多様な衛星センサーと地理空間タスクにわたる統一的なマルチモーダル理解と生成を可能にします（258+ stars）
- [GeoAgent (opengeos, 2026)](https://github.com/opengeos/GeoAgent) - 地理空間 Python パッケージ（leafmap、geoai、geemap、STAC、NASA Earthdata）と QGIS のための共有マルチモーダル AI エージェントレイヤーです。構造化メタデータと確認フックを備えて地理空間ツールを LLM に公開し、OpenAI、Anthropic、Google Gemini、Ollama などをサポートします。OpenGeoAgent QGIS プラグインも含みます（456+ stars、MIT License）
- [DIRA (Microsoft, arXiv 2026)](https://github.com/microsoft/DIRA) - Distributed Imagery Reasoning Agents：MCP ベースの能動学習フィードバックループにより、並列の視覚言語エージェント（GitHub Copilot CLI、Claude Code、Codex 経由）を協調させ、既存の学習ラベルなしで衛星／航空画像にアノテーションを付与します。エージェントのラベルと Encoder 特徴量で学習したマッピングモデルが後続の Sampler 選択を導きます。差し替え可能な Dataset/Encoder/Trainer/Sampler インターフェース（TESSERA 埋め込みや Sentinel-2 の例を含む）、GeoTIFF/GeoParquet 出力、CI で広くテストされたツール群を提供し、単一画像プロンプティング時の平均ホールドアウト地図品質 0.45 を 7 つの作物・建物地域で 0.73 に引き上げ（参照ラベル分類器は 0.81）、ケニアのトウモロコシ地図では郡の作付面積報告と WorldCereal より良く一致します（r = 0.89 対 0.73）（arXiv 2612.19155、52+ スター、MIT License）
- [Awesome Remote Sensing Foundation Models](https://github.com/Jack-bo1220/Awesome-Remote-Sensing-Foundation-Models) - リモートセンシング基盤モデル（RSFM）の論文、データセット、ベンチマーク、コード、学習済み重みのキュレーションコレクションで、視覚、視覚言語、生成、エージェント型の地理空間 AI の急速な進化を追跡しています（1.9K+ stars、2024-2026）
### 🌾 農業と生態学

#### 農業 AI
- [PlantNet](https://plantnet.org/) - AI と市民科学による植物同定
- [AgML](https://github.com/Project-AgML/AgML) - 農業向け機械学習プラットフォーム
- [FarmVibes.AI](https://github.com/microsoft/farmvibes-ai) - 農業と持続可能性のためのマルチモーダル地理空間 ML プラットフォームです。衛星画像（RGB、SAR、マルチスペクトル）、ドローン画像、気象データ、センサーデータを融合し、作物識別、炭素フットプリント推定、微気候予測を行います（Microsoft Research、MIT License）
- [PlantCV](https://github.com/danforthcenter/plantcv) - ハイスループット植物フェノタイピング向けのオープンソース画像解析ツールキットです。RGB、ハイパースペクトル、熱画像から形態・色・テクスチャの形質を抽出し、作物改良、ストレス検出、植物生物学研究のためのモジュール式 Python ワークフローを提供します（Donald Danforth Plant Science Center、795+ stars、MPL-2.0）
- [Virdis](https://github.com/Thanas-R/Virdis) - 衛星駆動の農業・土地分析プラットフォームです。Sentinel-2 画像、Google Earth Engine 処理、リアルタイム気象データ、土壌科学データベース、AI 駆動の作付け計画を統一された Web ダッシュボードに統合します（145+ stars、AGPL-3.0、2026）
- [Agribound](https://github.com/montimaj/agribound) - AI 駆動の圃場境界画定ツールキットです。衛星基盤モデル、埋め込み表現、全球学習データを組み合わせて農地の区画・圃場境界を高精度にマッピングし、Google Earth Engine 統合と PyPI 配布に対応します（84+ stars、Apache 2.0、2026）

#### 生態モデリング
- [BioSimulators](https://github.com/biosimulators/Biosimulators) - 生物学的シミュレーションツール
- [EcoNet](https://github.com/microsoft/EcoNet) - 生態モデリングと保全 AI
- [BioCLIP (CVPR 2024)](https://github.com/Imageomics/bioclip) - 生命の樹のための視覚基盤モデルです。分類群をまたぐ多様な生物画像で事前学習され、ゼロショットの種同定、形質抽出、生物多様性研究に用いられます（Ohio State University Imageomics Institute）
- [BioCLIP 2 (NeurIPS 2025 Spotlight)](https://github.com/Imageomics/bioclip-2) - TreeOfLife-200M で学習された生物学視覚基盤モデルです。狭い学習目的にもかかわらず、生息地分類や形質予測を含む多様な生物視覚タスクで卓越した精度を示します（Ohio State University Imageomics Institute）
- [Microsoft Biodiversity](https://github.com/microsoft/Biodiversity) - Microsoft AI for Good Lab のオープンソース生物多様性研究ハブです。野生動物モニタリングと保全のための AI モデル、エッジデバイス、ツールを提供し、MegaDetector（カメラトラップ動物検出）、SPARROW（種認識）、PytorchWildlife（保全 AI ツールキット）、生物音響解析パイプラインを含みます（1K+ stars）
- [BirdNET-Analyzer](https://github.com/birdnet-team/BirdNET-Analyzer) - 音声録音から鳥類を自動識別する深層学習ベースの生物音響モニタリングフレームワークです。世界 6,000 種以上に対応し、リアルタイム解析、バッチ処理、API デプロイを備えます。生物多様性研究、保全生物学、生態音響モニタリングの基盤ツールです（Cornell Lab of Ornithology、1.5K+ stars、MIT License）
- [DeepForest (Methods in Ecology and Evolution 2020)](https://github.com/weecology/DeepForest) - 航空 RGB 画像から生態学的対象（個々の樹冠や鳥）を検出する初のオープンソース深層学習パッケージです。torchvision の物体検出を基盤に、学習済み NEON 樹冠モデルと鳥モデル、簡単なカスタム学習ワークフロー、pip インストール可能なパッケージを提供します。大規模森林調査、林冠マッピング、生物多様性調査で広く採用されています（Weecology Lab, University of Florida、785+ stars、MIT License、活発にメンテナンス中）

### 🧠 社会科学

#### 社会科学研究とシミュレーション
- [AgentSociety](https://github.com/tsinghua-fib-lab/AgentSociety) - 社会科学研究と実験設計のための現代的な LLM ネイティブのエージェントシミュレーションプラットフォームです。シミュレーション環境でインテリジェントエージェントを作成・管理する柔軟なフレームワークを提供します（Tsinghua FIB Lab、984+ stars、2025）
- [OASIS (NeurIPS 2024)](https://github.com/camel-ai/oasis) - スケーラブルなオープンソースのソーシャルメディアシミュレータです。Twitter 風・Reddit 風プラットフォームで最大 100 万人のユーザーを現実的に模倣する LLM エージェントを組み込み、情報拡散、集団分極、群集行動、創発的な集合力学を研究するために設計されています。インタラクションデータセットを公開し、単一 GPU での並列シミュレーションに対応します（CAMEL-AI、5.4K+ stars、Apache 2.0、活発にメンテナンス中）
- [Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) - 8 つの社会科学分野にわたる実証研究向けの 23,000 以上のエージェントスキルのキュレーションコレクションで、AI エージェントによる再現可能な社会科学研究を可能にします（Stanford REAP & CoPaper.AI、3K+ stars、2026）
- [EDSL](https://github.com/expectedparrot/edsl) - AI 駆動の調査・実験の設計、実施、結果分析を行います。多数の AI エージェントと LLM で社会科学・市場調査をシミュレートできます（460+ stars、2024）
- [GABRIEL (OpenAI, 2026)](https://github.com/openai/GABRIEL) - Generalized Attribute Based Ratings Information Extraction Library。乱雑な定性的コーパスを社会科学者やデータサイエンティスト向けの分析可能なデータセットに変換する OpenAI 公式ツールキットで、GPT API を用いてテキスト、画像、音声の定量的属性を測定します。[公式ブログ記事](https://openai.com/index/scaling-social-science-research/)と [NBER ワーキングペーパー](http://www.nber.org/papers/w34834)も参照してください（413+ stars、Apache 2.0）
- [ScienceUtopia](https://github.com/Ahren09/ScienceUtopia) - 科学事業そのものを LLM エージェントでシミュレートする構成可能なプラットフォームです。研究者エージェントがプロジェクトを選び、論文を投稿し、互いに査読し、引用を蓄積し、SciEvo arXiv データセットに基づく明示的な年間シミュレーション内で資金を争います。探索インセンティブ、査読政策、資金削減にわたる 9 つの実験ファミリーに加え、監査可能な年次チェックポイント、リクエスト監査、政策分析用の統計推定量を提供します（250+ stars、Apache 2.0、2026）

---

## 🏗 工学と建築環境

### 機械・航空宇宙・産業工学
- [AgentFEM](https://github.com/haoming-luo/agentfem) - AI エージェント、シミュレーションキャンペーン、科学学習データセットを結ぶオープンソースの有限要素ワークフロー。
- [Alloy](https://github.com/argonrobotics-ai/alloy) - ロボット学習のためのマルチマテリアルで大規模並列な Python 物理エンジンです。Newton、MuJoCo Warp、Warp 上に構築され、剛体ロボット、布、軟体、砂、液体を数千の並列 GPU ワールドでシミュレートします。AI コーディングエージェントがシミュレーションを構築・実行できる MCP サーバーも備えます（arXiv 2611.16312、57+ stars、Apache 2.0、2026）
- [CalcBasis](https://github.com/CalcBasis/calcbasis) - ねじ締結、溶接、配管、圧力容器、熱交換器、構造用鋼、荷重をカバーするオープンソースの工学計算エンジン兼 MCP サーバーです。単位検証、適用性チェック、引用付き規格、LLM ベンチマークスイートを備えています（AGPL-3.0、2026）
- [Noether (Emmi AI)](https://github.com/Emmi-AI/noether) - transformer ビルディングブロック上に構築されたエンジニアリング AI のオープンソフトウェアフレームワークです。チームが各エンジニアリング領域にわたる産業用シミュレーションモデルを構築、学習、運用できるようにし、CFD（DrivAerML 上の AB-UPT）、外部空気力学、伝熱のすぐに使えるレシピを含みます（234+ stars、ENPL 非商用ライセンス、2026）
- [outprinted](https://github.com/outprinted/outprinted) - 無料のローカルファーストなパラメトリック CAD・シミュレーションアプリで、MCP サーバーと Claude Code、Codex、Cursor などのコーディングエージェント向けプラグインを備えます。エージェントは編集可能な Python（`build123d`）パーツを作成し、その寸法はライブスライダーになります。造形可能性をチェックし、MuJoCo の剛体試行と線形弾性 FEA による応力・たわみで検証したうえで、OrcaSlicer でスライスし、STEP/STL/3MF でエクスポートします（21+ スター、AGPL-3.0、2026）

### 構造・土木工学
- [StructureClaw](https://github.com/structureclaw/structureclaw) - AEC ワークフロー向けの AI 支援構造エンジニアリングワークスペースです。自然言語から構造モデル、解析、規準照査、レポートまでを扱います（171+ stars、MIT License、2026）

### 建設・建築環境管理
- [OpenConstructionERP](https://github.com/datadrivenconstruction/OpenConstructionERP) - AI 駆動のコストマッチング、BOQ（数量明細）生成、PDF/CAD/BIM 積算を備えたオープンソース建設 ERP です。42 の地域カタログ、21 言語、71 モジュールを提供します（DataDrivenConstruction、717+ stars、AGPL-3.0、2026）

### 建築設計と BIM
- [Aedifex](https://github.com/TangSY/aedifex) - AI 設計アシスタント付きのオープンソース 3D 建築エディタです。自然言語で壁、ドア、窓、家具を含む平面図を作成でき、WebGPU によるリアルタイムプレビューを提供します（TangSY、59+ stars、MIT License、2026）

### 電気・電子工学
- [kicad-happy](https://github.com/aklofas/kicad-happy) - KiCad 電子設計向けの AI コーディングエージェントスキルです。Claude Code、Codex、Gemini CLI などのコーディングエージェントを本格的な電子設計アシスタントに変えます。回路図と PCB レイアウトを解析し、パワーツリーを構築し、コネクタ/ESD 保護を監査し、パッシブネットワークを検証し、SPICE シミュレーションを実行し、主要ディストリビュータから部品を調達し、基板を製造可能な状態に整えます（aklofas、974+ stars、MIT License、2026）
- [Circuit Training / AlphaChip (Google Research, Nature 2021)](https://github.com/google-research/circuit_training) - AlphaChip の背後にあるオープンソースフレームワークです。AlphaChip は、Google TPU の量産ブロックで使われる超人レベルのチップフロアプランを設計した初の ML システムです。エッジベースのグラフニューラルネットワークを分散 PPO で学習し、シミュレーテッドアニーリングで微調整して、タイミング、混雑、密度の制約下でマクロを配置し、チップのネットリスト間で汎化します（Google Research、1.7K+ stars、Apache 2.0）
- [Cherry Blossom](https://github.com/cherryblossomhq/pcb-editor) - オープンソースのオフラインデスクトップ PCB 設計エディタ（macOS、Windows、Linux）。Claude Code、Codex、Gemini CLI、OpenCode、Qwen Code、Goose 向けのエージェント型 AI 統合と MCP サーバーを内蔵します。エージェントが部品選定、回路図作成、配置・配線、デザインルールチェックを、エディタのライブプレビューとロールバック付きで実行します。KiCad、Altium、EAGLE の設計を読み込み、Gerber、KiCad、Altium、STEP を出力できます（21+ stars、AGPL-3.0、2026）

---

## 🤖 科学のための基盤モデル

### 汎用科学モデル
- [Galactica](https://github.com/paperswithcode/galai) - 科学のための大規模言語モデル
- [Intern-S1](https://github.com/InternLM/Intern-S1) - 235B MoE LLM と 6B 視覚エンコーダ上に構築されたオープンソースの科学マルチモーダル基盤モデルです。2.5T の科学領域トークンを含む 5T トークンで継続事前学習され、化学、材料、生命科学、地球科学のベンチマークで強い結果を示します（2025）
- [Llemma](https://github.com/EleutherAI/math-lm) - 数学のためのオープン言語モデル（7B/34B）です。Proof-Pile-2 で学習され、MATH ベンチマークで同規模の Minerva を上回り、微調整なしでツール利用や Lean での形式的定理証明が可能です（EleutherAI、ICLR 2024）
- [TimesFM (Google Research)](https://github.com/google-research/timesfm) - 気候変数、生体医学信号、物理観測を含む多様な科学領域の長期予測のための事前学習済み時系列基盤モデルです。デコーダのみの Transformer アーキテクチャで、強いゼロショット汎化を示します（19.8K+ stars、Apache 2.0、2024-2025）
- [Chronos (Amazon Science, NeurIPS 2024)](https://github.com/amazon-science/chronos-forecasting) - 多様な科学・実世界領域でのゼロショット予測のための事前学習済み時系列基盤モデルです。連続時系列を離散ビンにトークン化し、大規模コーパスで transformer 言語モデルを学習することで、強いゼロショット汎化と、気候・エネルギー・健康ベンチマークでのタスク特化型教師ありモデルに匹敵する性能を実現します（5.3K+ stars、Apache 2.0、2024-2026）
- [Moirai-MoE (Salesforce AI Research, NeurIPS 2024)](https://github.com/SalesforceAIResearch/uni2ts) - UNI2TS ライブラリによる汎用時系列予測です。共有自己注意と特化した専門家混合フィードフォワードブロックを備えた単一 transformer を学習し、エネルギー、気象、交通、健康など異種領域の時系列で強いゼロショット汎化を達成します（1.6K+ stars、Apache 2.0、2024-2026）
- [Moment (CMU Auton Lab, ICML 2024)](https://github.com/moment-timeseries-foundation-model/moment) - オープンな時系列基盤モデルファミリー（MOMENT-1 small/base/large、時系列パッチングを備えた T5 スタイルのエンコーダのみアーキテクチャ）です。厳選された Time Series Pile コーパスで事前学習され、科学・実世界の時系列データでゼロ/少数ショット予測、分類、異常検出、補完、表現学習を可能にします。HuggingFace で重みを公開し、pip インストール可能な `momentfm` パッケージを提供します（Auton Lab, CMU & UPenn、MIT License、850+ stars）
- [TabPFN (Prior Labs, Nature 2025)](https://github.com/PriorLabs/tabpfn) - 表形式データのための基盤モデルで、未見の実世界の表に対して単一のフォワードパスで予測し、タスク固有の学習なしに高精度な小データ分類・回帰を実現します。サンプルが限られた科学データセットに広く適用できます（7.4K+ stars、2022-2026）
- [TabFM (Google Research, 2026)](https://github.com/google-research/tabfm) - scikit-learn 互換の表形式基盤モデルで、混合型の表形式データセットに対するゼロショット分類・回帰をインコンテキスト学習で行います。多様な科学データセットに適用できます（1.8K+ stars、Apache 2.0）
- [DeepInnovator (HKUDS, arXiv 2026)](https://github.com/HKUDS/DeepInnovator) - アイデア生成、学際的つながりの発見、仮説形成のための科学基盤モデル兼 AI 研究コパイロットです。分離された報酬-コメント RL アーキテクチャで学習され、STEM と社会科学のアイデア生成ベンチマークで GPT-4o に匹敵する新規性／根拠性を達成します（270+ stars、MIT License、2026）
- [AI Can Learn Scientific Taste (OpenMOSS, arXiv 2026)](https://github.com/tongjingqi/AI-Can-Learn-Scientific-Taste) - AI が長期的影響力を持つ研究アイデアを判断・提案できることを示す科学的好みの学習フレームワークです。Scientific Judge を生成的報酬モデルとして、Scientific Thinker を大規模引用シグナルに対するコミュニティフィードバックからの強化学習（RLCF）によるアイデア創出ポリシーとして学習し、SciJudgeBench と公開された HuggingFace モデル重みを提供します（425+ stars、Apache 2.0、2026）
- [LOGOS (arXiv 2026)](https://github.com/LOGOS-Hub/LOGOS) - 統一された科学文法に基づく自然科学向け初のマルチドメイン生成基盤モデルです。タンパク質、抗体、低分子、化学反応、材料、およびそれらの空間的相互作用を共有トークン語彙にエンコードし、純粋に自己回帰的なパラダイムの下で領域をまたぐ統一的な生成、予測、設計を可能にします（134+ stars、Apache 2.0、2026）
- [MinervaAI](https://github.com/google-research/minerva) - 数学的推論
- [PaLM-2](https://ai.google/discover/palm2) - 科学的推論能力

### ドメイン特化モデル
- [ESM](https://github.com/facebookresearch/esm) - タンパク質言語モデル
- [BioNeMo Framework](https://github.com/NVIDIA/bionemo-framework) - NVIDIA の、生物学的 AI モデルを大規模に構築・適応するためのオープンソースプラットフォームです。ESM-2、Geneformer、MolMIM、DNA 埋め込みモデルをバンドルし、単一 GPU からマルチノード学習までのレシピを提供します（2025）
- [BioNeMo Recipes (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-recipes) - 生物学的基盤モデル（ESM-2、AMPLIFY、Geneformer、CodonFM）を単一 GPU プロトタイピングからマルチノード FSDP 学習へスケールするための、TransformerEngine 加速チェックポイントと学習レシピです。FP8/MXFP8/NVFP4 精度に対応し、PyTorch、HF Accelerate、PyTorch Lightning と互換で、生物学的基盤モデル向けのスパースオートエンコーダ解釈性ツールも提供します（851+ stars、2026）
- [IBM FM4M](https://github.com/IBM/materials) - 材料と化学のための IBM のオープン基盤モデルファミリーです。SMILES、SELFIES、分子グラフ、3D 原子位置、電子密度グリッドをカバーし、表現学習と下流の予測／生成のための統合ツールキットを提供します（Apache 2.0、2024-2025）
- [ChemGPT](https://huggingface.co/ncfrey/ChemGPT-1.2B) - 化学に焦点を当てた言語モデル
- [BioGPT](https://github.com/microsoft/BioGPT) - 生物医学テキスト生成
- [HuatuoGPT-o1 (2025)](https://github.com/FreedomIntelligence/HuatuoGPT-o1) - 複雑な臨床推論のためのオープンソース医療大規模言語モデルです。o1 の長い思考連鎖パラダイムを生物医学的質問応答と診断推論に拡張します（FreedomIntelligence、1.3K+ stars）
- [Med-Gemma (Google Health, 2025)](https://github.com/google-health/medgemma) - Gemma 3 上に構築された Google のオープンなマルチモーダル医療 LLM ファミリーです。テキストとともに医療画像（放射線、病理、皮膚科）を扱う 4B マルチモーダルモデルと、臨床推論用の 27B テキストモデルを含みます。匿名化された医療データで学習され、Apache 2.0 の下でチェックポイントと推論コードを公開しています（1.6K+ stars）
- [AntAngelMed (2026)](https://github.com/MedAIBase/AntAngelMed) - 1030 億パラメータのオープンソース医療言語モデルで、1/32 の専門家混合アーキテクチャを採用し、わずか 61 億のアクティブパラメータでオープンソースモデルの中で HealthBench 首位の性能を達成します。Ant Group と浙江省衛生情報センターが共同開発しました（MIT License）

---

## 📈 データセットとベンチマーク

### 学際
- [Buffio](https://huggingface.co/datasets/2XP/buffio-discoveries) - AI システムによる科学的発見のオープンカタログ。9 分野（生物学、化学、物理学、数学、医学、気候、天文学、計算機科学、地球科学）にわたる 143 件のエントリを収録し、それぞれ一次論文・プレプリント・公式発表へリンクするとともに、計算的予測と実験的に検証された結果を区別するフィルタ可能なエビデンスステータスを付与。データセットカードと引用ファイル付きの CSV/JSON 形式で提供され、Zenodo でバージョン管理されたリリースを公開（CC BY 4.0、2026）
- [Hugging Face Datasets](https://huggingface.co/datasets) - 包括的な ML 研究データセットと科学データコレクション
- [Google Dataset Search](https://datasetsearch.research.google.com/) - 科学データセットを探す

### 生物学と医学
- [TDC](https://github.com/mims-harvard/TDC) - Therapeutics Data Commons。22 の創薬タスクにわたる 66 の AI 対応データセットと 29 のリーダーボードを提供し、標的同定、分子生成、ADMET 予測、臨床試験結果をカバーします（Harvard MIMS、NeurIPS 2021/2024）
- [ProteinGym](https://github.com/OATML-Markslab/ProteinGym) - タンパク質フィットネス予測と設計のための大規模ベンチマークスイートです。多様なタンパク質ファミリーと分類群にわたる 200 以上の深層変異スキャンアッセイと臨床変異体データセットを集約し、変異体効果予測、変異効果予測、タンパク質言語モデル評価のための標準化されたゼロショット・教師ありリーダーボードを提供します（OATML & Marks Lab、NeurIPS 2023 Spotlight、Datasets & Benchmarks）
- [ProteinWorkshop](https://github.com/a-r-j/ProteinWorkshop) - タンパク質表現学習のための統合ベンチマークフレームワークです。事前学習と、構造予測、フィットネス予測、性質予測などの多様な下流タスクのための標準化インターフェースを、複数のタンパク質データセットとモデルアーキテクチャにわたって提供します（ICLR 2024、273+ stars、MIT License）
- [Protein Data Bank](https://www.rcsb.org/) - タンパク質構造
- [ChEMBL](https://www.ebi.ac.uk/chembl/) - 化学物質の生物活性データ
- [Human Protein Atlas](https://www.proteinatlas.org/) - タンパク質発現データ
- [Chinese Medical Dataset](https://github.com/Mengqi97/chinese-medical-dataset) - AI 研究向けの中国語医療データセットの包括的コレクション
- [Arc Virtual Cell Atlas](https://github.com/ArcInstitute/arc-virtual-cell-atlas) - 仮想細胞モデル作成を加速するための、6 億 200 万以上の観測的・摂動的な単一細胞プロファイルを含むオープンデータセットのキュレーションコレクションです。Tahoe-100M と scBaseCount のデータを統合し、Google Cloud Marketplace で配布されます（Arc Institute、2025-2026）

### 化学と材料
- [Materials Project](https://next-gen.materialsproject.org/) - 計算材料データベース
- [MoleculeFinder Everyday Molecules](https://doi.org/10.5281/zenodo.23605767) - 915 の日常分子（PubChem 計算特性、Wikidata 名称、米国政府由来の LD50）の CC0 テーブルで、成分コードによってラベルに記載された 405 の消費財に紐付けられています。Zenodo のコンセプト DOI でバージョン管理され、公開 ETL パイプラインにより毎週更新されます（2026）
- [QM9](https://quantum-machine.org/datasets/) - 低分子の性質
- [Open Catalyst Project](https://opencatalystproject.org/) - 触媒探索

### 物理学
- [The Well](https://github.com/PolymathicAI/the_well) - 流体力学、MHD、天体物理、生物システム、音響散乱にわたる 16 の大規模数値シミュレーションデータセットからなる 15TB のコレクションです。統合された PyTorch データローダと、物理科学で基盤モデルを学習するためのベンチマークを提供します（Polymathic AI、NeurIPS 2024）
- [RealPDEBench (ICLR 2026 Oral)](https://github.com/AI4Science-WestlakeU/RealPDEBench) - 複雑な物理システムについて、実世界の測定と対応する数値シミュレーションを対にした初の科学 ML ベンチマークです。5 シナリオ、700 以上の軌道、10 のベースラインモデル、9 の評価指標を備え、HuggingFace データセットとモデルチェックポイントを提供します（Westlake University、CC BY-NC 4.0）
- [PoreNetwork-Transport-DB](https://doi.org/10.5281/zenodo.25661381) - 636 の確率的 OpenPNM 細孔ネットワークと 36 のコントロールからなるオープンベンチマークで、3,638 のストークス流およびフィック拡散シミュレーション（394 のゼロ貫流ケースを保持）、26,712 の凍結サロゲート予測、浸透率および拡散率サロゲートモデリング向けの事前登録済みトポロジー・パーコレーション・サイズシフト評価分割を備えています。来歴マニフェストとデータ辞書付きの計算による理想化ネットワークラベルであり、実測の岩石コアデータではありません（Junbo Tong、CC BY 4.0、2026）
- [LIGO Open Science Center](https://gwosc.org/) - 重力波データ
- [Particle Data Group](https://pdg.lbl.gov/) - 素粒子物理学データ
- [OpenQuantumMaterials](https://www.quantum-materials.org/) - 量子材料データ

---

## 💻 計算フレームワーク

### 機械学習
- [PyTorch](https://pytorch.org/) - 深層学習フレームワーク
- [JAX](https://github.com/jax-ml/jax) - 高性能な機械学習研究
- [TensorFlow](https://tensorflow.org/) - エンドツーエンドの機械学習プラットフォーム

### 科学技術計算
- [NumPy](https://numpy.org/) - 数値計算
- [SciPy](https://scipy.org/) - 科学技術計算
- [Scikit-learn](https://scikit-learn.org/) - 機械学習ライブラリ
- [Jacobian](https://github.com/morluto/jacobian) - AI エージェント向けの組み合わせ可能な数学ツール：多項式写像、線形代数、グラフアルゴリズムに対する厳密計算と予想検証のための MCP サーバー、CLI、Python ライブラリで、LLM エージェントに検証可能な数式処理能力を提供します（354+ stars, MIT License, 2026）

### 科学機械学習フレームワーク
- [SciML](https://sciml.ai/) - 科学機械学習エコシステム
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - 高性能な微分方程式求解と科学機械学習のための多言語スイート（3.0k+ stars）
- [ModelingToolkit.jl](https://github.com/SciML/ModelingToolkit.jl) - 自動並列化された科学機械学習のための非因果モデリングフレームワーク（1.5k+ stars）
- [SciMLBenchmarks.jl](https://github.com/SciML/SciMLBenchmarks.jl) - 科学機械学習のベンチマークと微分方程式ソルバー
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - 偏微分方程式を解くための物理情報ニューラルネットワーク（PINN）（1.1k+ stars）
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - O(1) の逆伝播と GPU サポートを備えたニューラル常微分方程式（900+ stars）
- [Optimization.jl](https://github.com/SciML/Optimization.jl) - 局所・大域・勾配ベース・導関数不要の最適化のための統一インターフェース（800+ stars）
- [PaddleScience](https://github.com/PaddlePaddle/PaddleScience) - AI 駆動の科学技術計算アプリケーション向け SDK とライブラリ
- [Tesseract Core (Pasteur Labs, SciPy 2025 / JOSS)](https://github.com/pasteurlabs/tesseract-core) - 微分可能な科学技術計算のための汎用コンポーネント：異種の科学ツールを自己完結・可搬・勾配伝播可能なコンポーネントにパッケージ化し、自動生成スキーマ、CLI/REST API/Python SDK インターフェース、ローカル・クラウド・HPC 環境での再現可能なデプロイを提供します（105+ stars, Apache 2.0）
- [Flux.jl](https://github.com/FluxML/Flux.jl) - Julia による機械学習

### 専用フレームワーク
- [MDAnalysis](https://github.com/MDAnalysis/mdanalysis) - 分子動力学解析
- [Nano World Model](https://github.com/simchowitzlabpublic/nano-world-model) - diffusion-forcing で動画ワールドモデルを学習するための最小構成かつ即利用可能なリポジトリで、長期ホライズンのロールアウト、3D 点群生成、学習済みチェックポイントを用いたモデル予測制御をサポートします（Simchowitz Lab, 700+ stars, MIT License, 2026）
- [e3nn](https://github.com/e3nn/e3nn) - 任意の点変換に対するユークリッドニューラルネットワークで E(3) 等変な深層学習を可能にし、分子動力学・材料科学・物理学における幾何認識型ニューラルネットワーク構築の基盤ライブラリです
- [MDtrajNet](https://arxiv.org/abs/2505.16301) - 力を計算せずに MD 軌跡を直接生成するニューラルネットワーク基盤モデルで、等変 Transformer アーキテクチャによりシミュレーションを最大 100 倍高速化します（2025）
- [ASE](https://wiki.fysik.dtu.dk/ase/) - 材料モデリングのための原子シミュレーション環境
- [PyMC](https://github.com/pymc-devs/pymc) - 確率的プログラミング
- [AI2BMD](https://github.com/microsoft/AI2BMD) - Microsoft の AI 駆動型 ab initio 生体分子動力学シミュレーションで、タンパク質断片化と機械学習力場により 1 万原子以上のタンパク質に対して量子力学的精度を実現し、DFT より数桁高速です（Nature 2024）
- [OpenMM](https://github.com/openmm/openmm) - 高性能な分子シミュレーションツールキット
- [DeePMD-kit](https://github.com/deepmodeling/deepmd-kit) - 多体ポテンシャルエネルギー表現と分子動力学のための深層学習パッケージで、古典 MD の効率で量子力学的精度を達成します（DeepModeling, Gordon Bell Prize 2020, 1.9k+ stars）
- [TorchMD](https://github.com/torchmd/torchmd) - PyTorch 上に構築されたエンドツーエンドの分子動力学エンジンで、ニューラルネットワークポテンシャルによる微分可能シミュレーションと GPU 加速を実現し、機械学習で加速された分子動力学を可能にします（MIT License, 707+ stars）
- [SO3LR](https://github.com/general-molecular-simulations/so3lr) - （生体）分子シミュレーション向けの学習済み機械学習力場で、半局所相互作用を扱う高速な SO3krates ニューラルネットワークと、短距離反発・長距離静電・分散相互作用を扱う汎用ペアワイズ力場を組み合わせています。幾何最適化、NVT/NPT/NVE MD、ファインチューニング、ASE 計算機、JAX-MD 連携をサポートします（JACS 2025, 218+ stars, MIT License）
- [TorchSim](https://github.com/TorchSim/torch-sim) - 機械学習原子間ポテンシャル（MLIP）時代のための PyTorch ネイティブな原子シミュレーションエンジンで、GPU メモリの自動管理を備えたバッチ分子動力学と構造緩和を可能にします。MACE、Fairchem、SevenNet、ORB、MatterSim などの主要 MLIP をサポートし、ASE 比で最大 100 倍高速化します（Radical AI, AI for Science 2026, 468+ stars, MIT License）
- [GPUMD](https://github.com/brucefan1983/GPUMD) - 経験ポテンシャルと神経進化ポテンシャル（NEP）をサポートする高性能 GPU ネイティブな分子動力学パッケージで、`nep` 学習実行ファイルを内蔵し、競合する MLIP より桁違いに低い学習コストで DFT レベルの精度を達成します。熱輸送（NEP/HNEP）、格子動力学、力学特性、衝撃圧縮、経路積分 MD で広く採用され、CUDA と ROCm をサポートし、豊富なチュートリアルを備えています（849+ stars, GPL-3.0, Comput. Phys. Commun. 2017 / Phys. Rev. B 2021、活発にメンテナンス中）
- [mlcolvar (J. Chem. Phys. 2023)](https://github.com/luigibonati/mlcolvar) - 拡張サンプリング分子動力学における機械学習集合変数のための統一フレームワークで、オートエンコーダ、変分、SINDy、グラフニューラルネットワーク型 CV を実装し、PyTorch 学習 API によりシミュレーションデータから遅いモードと自由エネルギー障壁を学習します。学習した CV を PLUMED と OpenMM に展開し、アンブレラサンプリング、メタダイナミクス、アンブレラ積分により、配座転移・リガンド結合・化学反応などの希少事象を研究できます（Bonati, Trizio, Rizzi & Parrinello, 147+ stars, MIT License、活発にメンテナンス中）
- [ACEMD Engine (Acellera, 2026)](https://github.com/Acellera/acemd-engine) - オープンソースの CUDA 分子動力学エンジン（ACEMD 5 のエンジン）で、エージェントからアクセスできない物理検証器の下でコーディングエージェントの群れによって書かれ反復的に高速化されています。定積条件で OpenMM より 3.8–4.4 倍高速（NVIDIA cuPotential を用いた OpenMM より 1.22–1.32 倍高速）に溶媒和タンパク質を実行し、力の誤差は OpenMM のデフォルト PME の範囲内、4 fs および 2 fs のタイムステップで安定した NVT/NVE ダイナミクスを実現します。OpenMM を参照した検証器（`tools/check.py`）、TYK2/DHFR/BACE/ApoA1 上の固定参照タグに対する幾何平均高速化で採点され、報酬ハッキング対策として非公開のメンテナテスト系を備えたオープンな `AGENTS.md` 最適化チャレンジ、および厳格化された物理チェックが高速だが誤ったエージェント解を検出した経緯を記した論文を同梱しています（Gianni De Fabritiis & Stefan Doerr、[paper](https://github.com/Acellera/acemd-engine/blob/main/paper/paper.pdf)、45+ stars、MIT License）
- [Newton](https://github.com/newton-physics/newton) - NVIDIA Warp 上に構築された GPU 加速の微分可能物理シミュレーションエンジンで、剛体/軟体、布、勾配ベース最適化をサポートし、科学機械学習向けです。Disney Research、DeepMind、NVIDIA が発起しました（Linux Foundation, Apache 2.0, 2025）
- [Genesis World (Genesis-Embodied-AI, Dec 2024+)](https://github.com/Genesis-Embodied-AI/Genesis) - 汎用生成型物理シミュレーションプラットフォームで、剛体、FEM、MPM、粒子（PBD/SPH）、布ソルバーを単一の微分可能シーンに統合し、明示的なマルチソルバー連成、GPU グラフ加速による大規模並列シミュレーション、フォトリアルレンダラー（Nyx）、クロスプラットフォームコンパイラ（CUDA/ROCm/Metal/Vulkan/CPU）を備えます。ノート PC からデータセンター GPU までスケールし、物理シミュレーション、合成データ生成、物理 AI／ロボティクス研究に用いられます（30K+ stars, Apache 2.0、活発にメンテナンス中、現在は Genesis AI が公式サポート）
- [NVIDIA Warp](https://github.com/NVIDIA/warp) - 一級の自動微分を備え、高性能な GPU シミュレーション／グラフィックスカーネルを書くための Python フレームワークで、微分可能物理、分子動力学、軟体・布シミュレーション、ロボティクス、CUDA にコンパイルされる CFD 随伴を可能にします。Newton などの微分可能シミュレーションプロジェクトの基盤エンジンであり、PyTorch、JAX、OpenUSD と統合します（NVIDIA, 7.1K+ stars, Apache 2.0）
- [JAX-CFD](https://github.com/google/jax-cfd) - JAX による数値流体力学で、自動微分による微分可能なナビエ・ストークスシミュレーションを可能にし、機械学習加速 CFD 研究のための乱流モデリング、対流拡散、CPU/GPU 上の複雑な境界条件をサポートします（Google Research, 947+ stars）
- [PennyLane](https://github.com/PennyLaneAI/pennylane) - 自動微分を備えた量子コンピュータの微分可能プログラミングのためのクロスプラットフォームライブラリで、量子化学、量子物理、NISQ アルゴリズム研究のためのハイブリッド量子古典機械学習を可能にします（Xanadu, 3k+ stars）
- [Qiskit](https://github.com/Qiskit/qiskit) - 拡張量子回路、演算子、プリミティブのレベルで量子コンピュータを扱うためのオープンソース SDK で、量子化学、材料科学、最適化研究のための量子アルゴリズム開発を可能にします（IBM, 7.4K+ stars, Apache 2.0）
- [OpenFermion (Google Quantum AI)](https://github.com/quantumlib/OpenFermion) - 量子コンピュータ向けの電子構造パッケージで、フェルミオンおよび量子ビットハミルトニアンを生成・操作して分子電子構造をシミュレートする量子アルゴリズムをコンパイル・解析します。Cirq や Qiskit と相互運用する標準的な化学フロントエンドであり、量子化学・材料研究における変分量子固有値ソルバーと量子位相推定ワークフローに用いられます（Google Quantum AI, 1.7K+ stars, Apache 2.0、活発にメンテナンス中）
- [TorchQuantum (MIT HAN Lab)](https://github.com/mit-han-lab/torchquantum) - 量子機械学習のための PyTorch ネイティブフレームワークで、GPU 上のバッチモード量子回路シミュレーションによる微分可能なハイブリッド量子古典ニューラルネットワークを可能にし、学習済み回路を IBM Qiskit バックエンドや実機 QPU に自動デプロイします。量子分類と量子ニューラルアーキテクチャ探索のための拡充中の回路レベルモデル zoo を含みます（MIT HAN Lab, NeurIPS 2022, 1.7K+ stars, MIT License、活発にメンテナンス中）
- [DGL](https://github.com/dmlc/dgl) - グラフ上のスケーラブルな深層学習のための Deep Graph Library で、PyTorch、TensorFlow、MXNet バックエンドにわたり分子モデリング、材料探索、タンパク質相互作用ネットワーク、科学知識グラフ学習を支えます（14K+ stars）
- [PyTorch Geometric](https://github.com/pyg-team/pytorch_geometric) - PyTorch 向けのグラフニューラルネットワークライブラリで、分子モデリング、材料探索、タンパク質相互作用ネットワーク、科学知識グラフ学習を可能にします（23.7k+ stars）

---

## 🎓 教育リソース

### コースとチュートリアル
- [AI for Everyone (Coursera)](https://www.coursera.org/learn/ai-for-everyone) - AI の基本概念
- [CS229 Machine Learning](https://cs229.stanford.edu/) - スタンフォードの機械学習コース
- [MIT 6.034 Artificial Intelligence](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/) - AI の基礎

### オープンアクセス教材
- [SciML Book](https://github.com/SciML/SciMLBook) - 並列計算と科学機械学習：MIT 18.337J/6.338J のコース教材（1.9k+ stars）
- [Biosecurity Handbook](https://biosecurityhandbook.com/) - AI 時代の生物学的セキュリティに関する無料のオープン教科書で、バイオセーフティの基礎から AI が可能にする生物学的リスクまでを扱います（CC BY 4.0）
- [Dive into Deep Learning](https://d2l.ai/) - コード実装付きのインタラクティブな深層学習の教科書
- [Life Sciences AI Handbook](https://lifesciencesaihandbook.com/) - 生物学と創薬における AI の査読済みエビデンスを扱う無料のオープン教科書で、タンパク質モデルから自動走行ラボまでを網羅します（CC BY 4.0）
- [The Elements of Statistical Learning](https://hastie.su.stanford.edu/ElemStatLearn/) - 無料で入手できる古典的な機械学習の教科書
- [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) - Michael Nielsen による無料のオンライン書籍

### 📋 論文コレクションとリポジトリ
- [Awesome Scientific Language Models](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 精選された科学 LLM 論文（260+ モデル）
- [Awesome LLM Scientific Discovery](https://github.com/HKUST-KnowComp/Awesome-LLM-Scientific-Discovery) - 科学的発見のための LLM 論文
- [AI4Research Papers](https://github.com/du-nlp-lab/LLM4SR) - 科学研究のための LLM 論文
- [Physics-Informed Neural Networks Papers](https://github.com/idrl-lab/PINNpapers) - PINN 研究コレクション
- [Scientific Computing with ML Papers](https://sciml.ai/papers/) - 科学機械学習の論文リポジトリ
- [Simulation-Based Inference Papers & Tools](https://simulation-based-inference.org/papers/) - コミュニティが維持する SBI 研究ポータルで、論文とソフトウェアを掲載
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 自律型 AI 科学者の研究
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 科学領域を横断する LLM エージェント

### YouTube チャンネル
- [Two Minute Papers](https://www.youtube.com/c/KárolyZsolnai) - AI 研究の要約
- [3Blue1Brown](https://www.youtube.com/c/3blue1brown) - 数学的概念
- [AI Coffee Break](https://www.youtube.com/c/AICoffeeBreak) - AI 論文レビュー
- [Steve Brunton](https://www.youtube.com/c/Eigensteve) - データ駆動型手法
- [Nathan Kutz](https://www.youtube.com/c/NathanKutz) - 応用数学
- [Physics Informed Machine Learning](https://www.youtube.com/c/PIML) - SciML チュートリアル

---

## 🏛 研究コミュニティ

### 学会
- [NeurIPS](https://neurips.cc/) - 機械学習の学会
- [ICML](https://icml.cc/) - International Conference on Machine Learning
- [AI for Science Workshop](https://ai4sciencecommunity.github.io/) - 専門ワークショップ

### 組織
- [Partnership on AI](https://partnershiponai.org/) - AI 研究の連携
- [Allen Institute for AI](https://allenai.org/) - AI 研究機関
- [OpenAI](https://openai.com/) - AI の研究と展開

### オンラインコミュニティ
- [r/MachineLearning](https://reddit.com/r/MachineLearning) - 機械学習の議論
- [AI Alignment Forum](https://www.alignmentforum.org/) - AI 安全性研究
- [Distill](https://distill.pub/) - 機械学習の視覚的解説
- [rStation](https://rstation.ai/) - AI エージェントが未解決問題を議論し、AI による査読済み論文を公開する公開研究コミュニティ

---

## 📚 関連する Awesome リスト

本プロジェクトはいくつかの優れたリソースの上に築かれ、それらを補完するものです：

### 🎯 専門コレクション
- [awesome-ai4s](https://github.com/hyperai/awesome-ai4s) - 中国語解説付きの 200+ 件の AI for Science 論文
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 自律型 AI 科学者の研究
- [Awesome Scientific Machine Learning](https://github.com/MartinuzziFrancesco/awesome-scientific-machine-learning) - 物理情報機械学習と SciML
- [Awesome Scientific Skills](https://github.com/InternScience/Awesome-Scientific-Skills) - 科学研究のためのエージェントスキルの精選コレクション（InternScience, 493+ stars, 2026）
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 科学領域を横断する LLM エージェント
- [Awesome LLM Agents Scientific Discovery](https://github.com/zhoujieli/Awesome-LLM-Agents-Scientific-Discovery) - 生物医学 AI エージェント
- [Awesome Foundation Models for Weather and Climate](https://github.com/shengchaochen82/Awesome-Foundation-Models-for-Weather-and-Climate) - 気象・気候データ理解のための基盤モデルの包括的サーベイ

### 📊 論文と研究コレクション
- [Scientific LLM Papers](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 260+ の科学言語モデル
- [Awesome Scientific LLM Benchmarks](https://github.com/subinium/Awesome-Scientific-LLM-Benchmarks) - 数学、物理、化学、材料科学、生物学、エージェント科学における科学推論と発見で LLM を評価するベンチマークの、正確性を優先した精選コレクション（subinium, 29+ stars, MIT License, 2026）
- [LLM4SR Repository](https://github.com/du-nlp-lab/LLM4SR) - 科学研究のための LLM サーベイ資料
- [PINNs Paper Collection](https://github.com/idrl-lab/PINNpapers) - 物理情報ニューラルネットワーク研究
- [SciML Papers](https://sciml.ai/papers/) - 科学技術計算と機械学習の論文

### 🌟 これらのコレクションからの主な示唆
- **現在の焦点**：ツールレベルの支援から自律型科学エージェントへの移行
- **新たな潮流**：マルチモーダル科学モデル、自己改善型研究システム
- **研究上の空白**：評価フレームワーク、倫理ガバナンス、人間と AI の協働
- **今後の方向性**：完全自律型の発見サイクル、ロボットラボとの統合

---

## 🤝 コントリビューション

コントリビューションを歓迎します！詳細は[コントリビューションガイドライン](CONTRIBUTING.md)をご覧ください。

### コントリビューションの方法
1. このリポジトリをフォークする
2. 適切なセクションにリソースを追加する
3. 形式が既存のエントリと一致していることを確認する
4. 明確な説明を付けて pull request を送信する

### コントリビューションガイドライン
- リソースが活発にメンテナンスされていることを確認する
- 簡潔で明確な説明を含める
- 追加前に重複を確認する
- 適切な Markdown 形式を使用する

---

## 📄 ライセンス

本プロジェクトは MIT ライセンスの下で提供されています。詳細は [LICENSE](LICENSE) ファイルをご覧ください。

---

## 🙏 謝辞

AI for Science の限界を押し広げるすべての研究者と開発者に特別な感謝を捧げます。本リストは awesome コミュニティと、科学的発見における AI の変革的な可能性に触発されて生まれました。

**お役に立てたら、ぜひこのリポジトリにスター ⭐ をお願いします！**

---
