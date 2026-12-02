<div align="center">
  <!-- Language translations -->
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/luispla3/tennisAgents?lang=zh">中文</a>
</div>

---

# TennisAgents：マルチエージェント LLM ベッティングフレームワーク 

## TennisAgents フレームワーク

TennisAgents は、プロのスポーツ分析チームのダイナミクスを再現したマルチエージェント型ベッティングフレームワークです。選手パフォーマンスアナリスト、気象専門家、オッズスペシャリスト、ニュースアナリストからリスク管理ディベーターまで、専門化された LLM 駆動エージェントを配置することで、プラットフォームは試合状況を協調的に評価し、ベッティング判断に役立てます。さらに、これらのエージェントは最適なベッティング戦略を特定するために動的な議論を行います。

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> TennisAgents フレームワークは研究目的で設計されています。ベッティングのパフォーマンスは、選択した基盤言語モデル、モデル温度、分析期間、データ品質、その他の非決定論的要因など、多くの要素によって変動する可能性があります。[金融、投資、またはギャンブルに関する助言を目的としたものではありません。]

当フレームワークは、複雑なテニス試合の分析を専門的な役割へと分解します。これにより、システムは試合分析とベッティングの意思決定において堅牢でスケーラブルなアプローチを実現します。

### アナリストチーム
- **選手アナリスト（Players Analyst）**：選手の統計、対戦成績（Head-to-Head）、現在の調子、プレースタイルの相性を評価し、競争上の優位性を判断します。
- **ニュースアナリスト（News Analyst）**：テニスのニュース、負傷報告、選手の発表を監視し、試合結果への潜在的な影響を評価します。
- **オッズアナリスト（Odds Analyst）**：ベッティング市場の動き、バリュー機会、市場センチメントを分析し、収益性の高いベッティングポジションを特定します。
- **トーナメントアナリスト（Tournament Analyst）**：サーフェスの種類、標高、賞金額、過去のパフォーマンスパターンなど、大会固有の要因を評価します。
- **気象アナリスト（Weather Analyst）**：気象条件、コートサーフェスとの相互作用、およびそれらが異なるプレースタイルに与える影響を評価します。
- **ソーシャルメディアアナリスト（Social Media Analyst）**：ソーシャルメディアのセンチメント、ファンの反応、世間の認識を分析し、勢いや自信の要因を測ります。

### リスク管理チーム
- **保守的ディベーター（Conservative Debator）**：資本保全と高確率の結果を重視し、慎重なベッティングアプローチを主張します。
- **積極的ディベーター（Aggressive Debator）**：分析が強い確信のあるプレーを裏付ける場合に、ハイリスク・ハイリターンなベッティング機会を推進します。
- **オッズディベーター（Odds Debator）**：数学的な期待値計算と長期的な収益性指標に焦点を当てます。
- **中立ディベーター（Neutral Debator）**：バランスの取れた視点を提供し、異なるリスクアプローチの間を仲介して最適な戦略を見出します。

### マネージャーエージェント
- すべてのアナリストおよびリスク管理ディベーターからのレポートを統合し、最終的なベッティング判断を下します。包括的な試合分析とリスク評価に基づき、賭け金、賭け方、タイミングを決定します。

## インストールと CLI

### インストール

TennisAgents をクローンします：
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

仮想環境を作成します：
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

依存関係をインストールします：
```bash
pip install -r requirements.txt
```

### 必要な API

すべてのエージェントに OpenAI API が必要です：
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

または以下を作成します：
```
.env
```

### CLI の使い方

以下を実行して CLI を直接試すことができます：
```bash
python -m cli.main
```

CLI が以下の選択を案内します：
- 試合の選手
- トーナメント名
- 試合日

## TennisAgents パッケージ

### 実装詳細

柔軟性とスケーラビリティを確保するため、TennisAgents をモジュラーアーキテクチャで構築しました。このフレームワークは分析および意思決定プロセスに高度な LLM モデルを使用します。

### Python での使用

コード内で TennisAgents を使用するには：

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

ta = TennisAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# Analyze a tennis match
player1 = "Alexander Zverev"
player2 = "Alexei Popyrin"
match_date = "2025-08-05"

_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

設定をカスタマイズすることもできます：

```python
from tennisAgents.graph.trading_graph import TennisAgentsGraph
from tennisAgents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "o4-mini"
config["quick_think_llm"] = "gpt-4o-mini"
config["max_debate_rounds"] = 3

# Initialize with custom config
ta = TennisAgentsGraph(debug=True, config=config)

# Analyze match
_, decision = ta.propagate(player1, player2, match_date)
print(decision)
```

## プレビュー

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## コントリビュート

テニスと AI のコミュニティからの貢献を歓迎します！分析アルゴリズムの改善、新しいデータソースの追加、リスク管理システムの強化など、皆様の貢献がこのプロジェクトをより良くします。
