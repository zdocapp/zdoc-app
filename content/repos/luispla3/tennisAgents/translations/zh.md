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

# TennisAgents：多智能体大语言模型投注框架 

## TennisAgents 框架

TennisAgents 是一个多智能体投注框架，旨在模拟专业体育分析团队的协作动态。通过部署专业化的 LLM 驱动智能体——涵盖球员表现分析师、气象专家、赔率专家、新闻分析师以及风险管理辩论员——平台协同评估比赛条件并为投注决策提供参考。此外，这些智能体还会开展动态讨论，以确定最优投注策略。

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> TennisAgents 框架专为研究目的而设计。投注表现可能会因多种因素而异，包括所选的基础语言模型、模型温度参数、分析周期、数据质量以及其他非确定性因素。[本框架不构成任何财务、投资或赌博建议。]

我们的框架将复杂的网球比赛分析拆解为专业化角色，从而确保系统在比赛分析和投注决策中具备稳健且可扩展的能力。

### 分析师团队
- **球员分析师（Players Analyst）**：评估球员统计数据、历史交手记录（Head-to-Head）、当前状态以及打法风格对位，以判断竞争优势。
- **新闻分析师（News Analyst）**：追踪网球新闻、伤病报告和球员公告，评估其对比赛结果的潜在影响。
- **赔率分析师（Odds Analyst）**：分析投注市场走势、价值机会与市场情绪，以识别有利可图的投注方向。
- **赛事分析师（Tournament Analyst）**：评估场地类型、海拔、奖金以及历史表现规律等赛事特定因素。
- **气象分析师（Weather Analyst）**：评估天气状况、球场表面交互效应及其对不同打法风格的影响。
- **社交媒体分析师（Social Media Analyst）**：分析社交媒体情绪、球迷互动与公众舆论，以衡量士气和信心因素。

### 风险管理团队
- **保守派辩论员（Conservative Debator）**：主张谨慎的投注策略，强调资金保值与高概率结果。
- **激进派辩论员（Aggressive Debator）**：当分析支持高确信度判断时，推动高风险、高回报的投注机会。
- **赔率辩论员（Odds Debator）**：专注于数学期望值计算与长期盈利能力指标。
- **中立派辩论员（Neutral Debator）**：提供均衡视角，并在不同风险策略之间进行调解，以寻找最优方案。

### 经理智能体（Manager Agent）
- 综合所有分析师和风险管理辩论员的报告，做出最终投注决策。根据全面的比赛分析与风险评估，确定投注金额、类型和时机。

## 安装与 CLI

### 安装

克隆 TennisAgents：
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

创建虚拟环境：
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

安装依赖：
```bash
pip install -r requirements.txt
```

### 所需 API

所有智能体都需要 OpenAI API：
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

或者创建一个文件：
```
.env
```

### CLI 使用方法

你可以直接运行以下命令体验 CLI：
```bash
python -m cli.main
```

CLI 将引导你选择：
- 比赛球员
- 赛事名称
- 比赛日期

## TennisAgents 包

### 实现细节

我们采用模块化架构构建了 TennisAgents，以确保灵活性和可扩展性。该框架在分析和决策流程中使用了先进的 LLM 模型。

### Python 用法

在你的代码中使用 TennisAgents：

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

你也可以自定义配置：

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

## 预览

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## 参与贡献

欢迎网球与 AI 社区的贡献！无论是改进分析算法、添加新数据源，还是增强风险管理系统，你的参与都能帮助这个项目变得更好。
