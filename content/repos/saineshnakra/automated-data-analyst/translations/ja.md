# ADA: LLM のための数学アーム

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  午後の作業時間を節約できたら <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ ADA にスターを</b></a> ·
  <a href="https://automated-data-analyst.streamlit.app/">ブラウザーで試す</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">ドキュメント</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">0.8.0 の新機能</a>
  <br>
  <sub>他の言語で読む: <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA（Automated Data Analyst）は、言語モデルにおいて数学計算を担うコンポーネントです。
CSV や Excel データを指定して平易な言葉で質問すると、pandas、SciPy、statsmodels
を用いて答えを計算し、その数値と計算式・根拠となる行を返します（答えられない場合は理由とともに拒否します）。
データに関して述べられた数値の検証も行い、検証済み（verified）か、未検証（unverified）として理由および解決に必要な 1 つの質問を返します。

モデルはもう頭の中で暗算する必要がありません。これは Claude や Codex にも役立ちますが、
特にオープンソースモデルに大きな効果があります。Ollama、llama.cpp、vLLM、LM Studio
で動く小さなローカルモデルでも、ツールを選んで答えを読むだけで済みます。ADA は Python
パッケージ、コマンドラインツール、そして関数呼び出し（function calling）に対応したあらゆるモデルが利用できるツール定義セットです。

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## 言語モデルに数学のアームを与える

**ローカルモデルとチャットする。** [Ollama](https://ollama.com) を起動した状態で：

```bash
ollama pull qwen3:1.7b       # any model with tool calling works
ada chat penguins.csv        # ask in plain words; the model asks ADA for every number
```

```console
$ ada chat penguins.csv
ADA chat: qwen3:1.7b at http://localhost:11434/v1, reading penguins.csv. Ask about the data; Ctrl-D or 'exit' leaves.
> Which species has the longest bills on average?
  ADA ada_ask(path="penguins.csv", question="average bill_length_mm by species")
    -> answered: Chinstrap has the highest average bill_length_mm of any species, at 48.83 (n = 68). The species groups do differ (Welch ANOVA, p < 0.001; η² = 0.71). Based on the 342 rows with bill_length_mm recorded, of 344 rows. Each: Chinstrap 48.83; Gentoo 47.50; Adelie 38.79.
The species with the longest average bill length is **Chinstrap**, with an average of **48.83 mm** (n = 68). This result is based on the mean calculation of `bill_length_mm` grouped by species, sorted in descending order. The data spans 342 rows, and the values are as follows:
- **Chinstrap**: 48.83 mm
- **Gentoo**: 47.50 mm
- **Adelie**: 38.79 mm

The p-value indicates significant differences between species (p < 0.001), confirming the observed trends.
```

GPU なしの 4 コア CPU 上で動作する 1.4 GB のモデルがツールを選択し、ADA
がすべての数値を計算してその算出方法を示しました。各ツール呼び出しとその結果は回答の上に表示されます。

**MCP サーバー対応アプリに ADA を追加する**：LM Studio、Jan、Claude Desktop、
Cursor、VS Code、Cline など。`mcp.json` に以下を追加してください：

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Open WebUI の場合は、`ada mcp --http` を実行し、External Tools から
`http://127.0.0.1:8000/mcp` を MCP（Streamable HTTP）サーバーとして追加します。

**自分のコード内で使う場合**、`ada.chat.chat(question, "penguins.csv", model=...)`
でループ全体を実行するか、モデルに `tools.definitions()` を渡して `tools.run`
で呼び出しを実行します：

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

各アプリでの設定方法、動作するローカルモデル、Anthropic API や LangChain・LangGraph
でのループ処理、および返却値の詳細については [言語モデルの数学ツールとしての ADA](docs/llm-tools.md)
をご覧ください。

## 数値を検証する

```console
$ ada claim flights.csv "The average departure delay was about 13 minutes."
verified: The average departure delay was about 13 minutes.
  12.63907026 (328,521 rows) from mean(dep_delay) lies in 12 to 14, which about 13 minutes stands for.
  calc: mean(dep_delay)
  assumes: Read "departure delay" as dep_delay.
  assumes: Left out 8,255 rows with dep_delay missing.
  assumes: Read "about" as 12 to 14.
  assumes: The unit "minutes" comes from the claim; the check compares numbers only.

$ ada claim flights.csv "The average delay was 13 minutes."
unverified: The average delay was 13 minutes.
  The claim's words fit more than one column, and they give different answers: dep_delay gives 12.63907026; arr_delay gives 6.895376757.
  to check it: Which column is meant: dep_delay or arr_delay?
```

`verified` は「これらの行から、この計算によって、列挙された前提のもとでこの数値が得られた」ことを意味します。
`unverified` は誤りという意味ではありません。データが別の数値を示す場合にのみ `failed_check`
という理由が付きます。`--json` で全レコードを取得でき、Python では `ada.check_claim(...)`
が同じ処理を行います。理由・区間・単位については [主張の検証](docs/reference/claims.md) をご覧ください。

## 正確に計算する

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`、`ada.compute()`、および `ada_compute` ツールは、正確な分数と整数で式を計算し、
組み合わせた値とともに各ステップを出力し、依拠する規約（-2^2 は -4 など）を明記します。
2 通りの解釈ができる式は両方の値を示して拒否され、実数にならないものも同様に拒否されます。
モデルは自分で桁を繰り上げたりせず、式を書いて答えを読むだけで済みます。詳細は
[正確な算術計算](docs/reference/compute.md) をご覧ください。

方程式が与えられた場合も同じコマンドとツールで解きます：1 文字の未知数による線形方程式・連立方程式、
1 変数の多項式方程式、および有限個の解を持つ連立多項式方程式に対応し、分数は正確なまま保持され、
ゼロ除算になる値は除外され、最後のステップで各解の検算が行われます。`x^2 - 3x + 1 = 0` は
(3 - sqrt(5))/2 と (3 + sqrt(5))/2 を返し、`x*y = 6; x + y = 5` は x = 2, y = 3 または
x = 3, y = 2 を返します。厳密な形を持たない値は、その値が含まれる区間とともに返されます。
公式を指定の文字について解くことも可能です：`solve h = v*t - g*t^2/2 for t` は
必要な条件（g ≠ 0、かつ根号内が非負）とともに t = (v ± sqrt(-2g*h + v^2))/g を返します。詳細は
[代数](docs/reference/algebra.md) をご覧ください。

`ada.check_arithmetic(text)` は途中計算付きの解答内の各等式をチェックするため、モデルは自分の言葉で推論しつつ、
誤りがあれば正しい値とともに指摘を受けられます。平文および競技数学の解答で使われる LaTeX（`\frac{14}{3}`、
`\sqrt{27} = 3\sqrt{3}`、`\binom{6}{2}`）を読み取れます。13 個の小型ローカルモデルで GSM8K と GSM-Hard
を検証したところ、167 件の誤答が正答に修正され、正答が誤答になったのは 5 件でした。数値が大きい場合、
問題を ADA が解く方程式として記述するモデルはさらに高い精度を出します：llama3.2:3b はこの方法で
GSM-Hard 300 問中 195 問に正解しました（単独では 86 問；[ベンチマーク](benchmarks/README.md)）。

## 答えを計算する、またはフォルダーをマッピングする

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` は、分析で何を明らかにすべきか、1 行が何を表すか、そして ADA がデフォルトで行う各選択と提案回答を尋ねます。
`ada ask` と `ada claim` は編集済みのファイルを受け取ります。平均から World や地域行を除外するなど、
回答が特定の選択に依存する場合はその旨を明示し、`--decide` で別の選択肢を指定できます
（[判断基準](docs/reference/decisions.md)）。フォルダーに対する質問や主張は、適合するファイル、
または ADA が確実と判断したリンクで結合された 2 つのファイルから回答されます。ADA が答えられない質問は理由とともに拒否されます。
詳細は [ADA に質問する](docs/reference/ask-ada.md) および [テーブルのフォルダーを読む](docs/reference/folder.md) をご覧ください。

回答する前に、ADA は除外した行とその理由を報告し、同じ対象から複数行がある場合は各対象を 1 回だけカウントし、
グループ分けによって集計値が反転する場合にはその旨を伝え、度数表のカウント列を合計し、
データが少なすぎる場合には数値の代わりに理由を返します。

`ada analyze data.csv` はあらゆるテーブルの最初の概要を確認します：データの問題点、どのグループに差があるか、
何と何が関連しているか、時系列での変化を、それぞれ計算式とともに示します。

## Claude Code または Codex から使う

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

プラグインとしてもインストールできます（[方法](plugins/automated-data-analyst/README.md)）。
この [スキル](ada/skills/ada/SKILL.md) を導入すると、アシスタントは算術計算を ADA に任せ、
提示するすべての数値を `ada claim` で検証し、勝手に解釈を選ばずに ADA の確認質問をユーザーに投げかけるようになります。

## まだ対応していないこと

3 つ以上のファイルの結合が必要な数値、多くの言い換え表現（`hp` に対する "horsepower"、傾き、1 つの主張内の複数数値）、
および日付ではなく数値として読まれる一部の年列。これらは未検証または理由付きで拒否として返されます。詳細は
[未対応の範囲](docs/reference/claims.md#not-covered-yet) をご覧ください。

## 進捗

20 個の公開データセットに対する 73 ケースで検証（各期待値は pandas、SciPy、statsmodels で別途計算）。
各データセットのケースの 5 分の 1 は評価専用のホールドアウトケースです（[詳細](results/verification/README.md)）。

| | ADA 0.5.0 | 現在 |
|---|---|---|
| 開発ケース | 9/58 | 50/58 |
| ホールドアウトケース | 0/15 | 14/15 |
| 主張に対する誤判定 | | 0/35 |
| 真の主張の検証成功 | 0/25 | 23/25 |
| 偽の主張の検出成功 | 0/7 | 6/7 |

各変更は、統計局・都市ポータル・研究プロジェクトから取得した 6 データセット単位の新しい公開データセット群でも評価され、
実際のレポートのように書かれた主張で採点されます。スコアはプルリクエストに記載されています。

これは個人プロジェクトです。すべての見解は私個人のものであり、雇用主を代表するものではありません。
## ADA Lab

研究ワークフロー（`study.yml` から論文用の表、図、手法ドラフトを生成）、モデリングモード（`ada model`）、
およびブラウザーアプリは [ADA Lab](https://github.com/saineshnakra/ada-lab) にあります：`pip install ada-lab`。
インストールすると、`ada init`、`ada build`、`ada model`、`ada app` も `ada` コマンドから実行できるようになります。

## 詳細

[全ドキュメント](docs/README.md) · [コントリビュート](CONTRIBUTING.md) ·
[クレジット](docs/credits.md) · [引用](CITATION.cff) · MIT [ライセンス](LICENSE)
