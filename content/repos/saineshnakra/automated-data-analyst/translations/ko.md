# ADA: LLM을 위한 수학 팔(math arm)

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  오후 작업 시간을 아껴줬다면 <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ ADA에 스타 주기</b></a> ·
  <a href="https://automated-data-analyst.streamlit.app/">브라우저에서 체험하기</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">문서</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">0.8.0의 새로운 기능</a>
  <br>
  <sub>다른 언어로 읽기: <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA(Automated Data Analyst)는 언어 모델에서 수학 계산을 담당하는 부분입니다.
CSV 또는 Excel 데이터를 지정하고 평범한 말로 질문하면, pandas, SciPy,
statsmodels로 답을 계산해 계산 과정 및 근거가 되는 행과 함께 숫자를 반환하거나
이유를 들어 거부합니다. 데이터에 대해 언급된 수치도 검증합니다: 검증됨(verified) 또는
미검증(unverified)으로 판정하고 그 이유와 이를 확정 지을 단 하나의 질문을 함께
제시합니다.

모델은 더 이상 머릿속으로 암산할 필요가 없습니다. 이는 Claude와 Codex에도 도움이
되며, 오픈소스 모델에 가장 큰 도움이 됩니다. Ollama, llama.cpp, vLLM 또는
LM Studio로 실행하는 작은 로컬 모델도 도구를 선택하고 답을 읽기만 하면 됩니다.
ADA는 Python 패키지, 명령줄 도구, 그리고 함수 호출(function calling)을 지원하는
모든 모델이 사용할 수 있는 도구 정의 모음입니다.

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## 언어 모델에 수학 팔 달아주기

**로컬 모델과 대화하기.** [Ollama](https://ollama.com)가 실행 중일 때:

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

GPU 없이 4개 프로세서 코어에서 실행되는 1.4 GB 모델이 도구를 선택했고, ADA가 모든
숫자를 계산해 산출 과정을 보여 주었습니다. 각 도구 호출과 그 결과는 답변 위에
출력됩니다.

**MCP 서버를 지원하는 앱에 ADA 추가하기**: LM Studio, Jan, Claude Desktop,
Cursor, VS Code, Cline 등. 해당 앱의 `mcp.json`에 다음을 넣으세요:

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Open WebUI의 경우 `ada mcp --http`를 실행하고 External Tools 아래에
`http://127.0.0.1:8000/mcp`를 MCP(Streamable HTTP) 서버로 추가하세요.

**직접 작성한 코드에서는** `ada.chat.chat(question, "penguins.csv", model=...)`가
전체 루프를 실행하거나, 모델에 `tools.definitions()`를 전달하고 `tools.run`으로
호출을 실행할 수 있습니다:

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

각 앱의 설정 방법, 동작하는 로컬 모델, Anthropic API·LangChain·LangGraph와의
루프 구성 및 반환 형식은 [언어 모델의 수학 도구로서의 ADA](docs/llm-tools.md)에서
확인할 수 있습니다.

## 숫자 검증하기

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

`verified`는 나열된 가정하에 이 행들로부터 이 계산을 통해 이 숫자가 나왔음을
의미합니다. `unverified`가 거짓을 뜻하는 것은 아닙니다. 오직 `failed_check` 사유만이
데이터가 다른 숫자를 준다는 것을 나타냅니다. `--json`은 전체 레코드를 반환하며,
Python에서는 `ada.check_claim(...)`가 동일한 작업을 수행합니다. 사유, 구간 및
단위에 대한 자세한 내용은 [주장 검증하기](docs/reference/claims.md)를 참고하세요.

## 정확하게 산술 계산하기

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()`, 그리고 `ada_compute` 도구는 정확한 분수와 정수로
수식을 계산하고, 결합한 값과 함께 각 단계를 기록하며, 적용한 규약(-2^2는 -4)을
명시합니다. 두 가지 방식으로 읽히는 수식은 두 값을 모두 제시하며 거부되고, 실수가
아닌 결과도 거부됩니다. 모델은 직접 자릿수를 올림·내림하는 대신 수식을 작성하고
답을 읽기만 합니다. [정확한 산술](docs/reference/compute.md)을 참고하세요.

방정식이 주어지면 같은 명령과 도구가 이를 풉니다: 한 글자 미지수를 가진 일차 방정식과
연립방정식, 일변수 다항 방정식, 그리고 유한 개의 해를 가진 연립 다항 방정식을 풀며,
분수는 정확하게 유지하고 0으로 나누게 되는 값은 제외하며 마지막 단계에서 각 해를
검산합니다. `x^2 - 3x + 1 = 0`은 (3 - sqrt(5))/2와 (3 + sqrt(5))/2를 반환하고,
`x*y = 6; x + y = 5`는 x = 2, y = 3 또는 x = 3, y = 2를 반환합니다. 정확한 형태가
없는 값은 해당 값이 속한 구간과 함께 제시됩니다. 공식은 지정한 문자에 대해 풀 수
있습니다: `solve h = v*t - g*t^2/2 for t`는 필요한 조건(g ≠ 0, 근호 안이 음수가
아님)과 함께 t = (v ± sqrt(-2g*h + v^2))/g를 반환합니다.
[대수학](docs/reference/algebra.md)을 참고하세요.

`ada.check_arithmetic(text)`는 풀이 과정이 담긴 답변의 각 등식을 검사하므로, 모델이
자신의 말로 추론하면서도 각 실수와 올바른 값을 안내받을 수 있습니다. 일반 텍스트와
경시대회 문제 풀이에 쓰이는 LaTeX(`\frac{14}{3}`, `\sqrt{27} = 3\sqrt{3}`,
`\binom{6}{2}`)을 모두 읽습니다. 13개의 소형 로컬 모델로 GSM8K와 GSM-Hard를
평가했을 때, 검증을 통해 오답 167개가 정답으로 바뀌었고 정답 5개가 오답으로
바뀌었습니다. 숫자가 클 때는 모델이 문제를 ADA가 풀 수 있는 방정식으로 작성하는 편이
훨씬 더 잘 동작합니다: llama3.2:3b는 이 방식으로 GSM-Hard 300문제 중 195문제를
맞혔으며, 단독으로는 86문제였습니다([벤치마크](benchmarks/README.md)).

## 답을 계산하거나 폴더 매핑하기

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan`은 분석으로 무엇을 밝혀야 하는지, 한 행이 무엇을 의미하는지, 그리고 ADA가
기본적으로 내릴 각 선택과 제안 답변을 묻습니다. `ada ask`와 `ada claim`은 편집된
파일을 받아 처리합니다. 평균에서 World 및 지역 행을 제외하는 것처럼 답변이 특정
선택에 기반할 때는 어떤 선택인지 밝히며, `--decide`로 다른 쪽을 선택할 수 있습니다
([결정 사항](docs/reference/decisions.md)). 폴더에 대한 질문이나 주장은 적합한
파일이나 ADA가 확신하는 연결 고리로 조인된 두 파일에서 답변됩니다. ADA가 답할 수
없는 질문은 이유와 함께 거부됩니다. [ADA에 질문하기](docs/reference/ask-ada.md)와
[테이블 폴더 읽기](docs/reference/folder.md)를 참고하세요.

답변하기 전에 ADA는 제외한 행과 그 이유를 보고하고, 한 대상에서 여러 행이 나온 경우
각 대상을 한 번씩만 집계하며, 그룹이 전체 수치를 역전시킬 때 이를 알리고, 빈도표의
카운트 열을 합산하며, 데이터가 너무 빈약할 때는 숫자 대신 이유를 제시합니다.

`ada analyze data.csv`는 어떤 테이블이든 첫인상을 살펴봅니다: 데이터의 문제점,
어느 그룹이 다른지, 무엇이 무엇과 관련되고 시간에 따라 어떻게 변하는지를 각각의
계산과 함께 보여 줍니다.

## Claude Code 또는 Codex에서 사용하기

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

플러그인으로도 설치할 수 있습니다([설치 방법](plugins/automated-data-analyst/README.md)).
이 [스킬](ada/skills/ada/SKILL.md)을 사용하면 어시스턴트가 산술 계산을 ADA에
맡기고, 언급하는 모든 숫자를 `ada claim`으로 검증하며, 임의로 해석을 고르는 대신
ADA의 확인 질문을 사용자에게 묻도록 합니다.

## 아직 지원하지 않는 것

세 개 이상의 파일을 조인해야 하는 숫자, 다양한 표현(`hp`에 대한 "horsepower",
기울기, 한 주장에 여러 숫자가 포함된 경우), 그리고 날짜가 아니라 숫자로 읽히는 일부
연도 열입니다. 이러한 항목은 이유와 함께 미검증 또는 거부로 반환됩니다.
[아직 지원하지 않는 범위](docs/reference/claims.md#not-covered-yet)를 참고하세요.

## 진행 현황

20개 공개 데이터셋의 73개 사례로 검증했으며, 각 기대값은 pandas, SciPy,
statsmodels로 별도 계산했습니다. 각 데이터셋 사례의 5분의 1은 점수만 매기는
홀드아웃(holdout) 사례입니다([자세히 보기](results/verification/README.md)).

| | ADA 0.5.0 | 현재 |
|---|---|---|
| 개발 사례 | 9/58 | 50/58 |
| 홀드아웃 사례 | 0/15 | 14/15 |
| 주장에 대한 오판정 | | 0/35 |
| 참인 주장 검증 | 0/25 | 23/25 |
| 거짓 주장 탐지 | 0/7 | 6/7 |

각 변경 사항은 통계청, 도시 포털, 연구 프로젝트에서 가져온 새로운 공개 데이터
라운드(한 번에 6개 데이터셋)에서도 평가되며, 보고서 문체로 작성된 주장으로 채점됩니다.
점수는 풀 리퀘스트에 공개됩니다.

이것은 개인 프로젝트입니다. 모든 의견은 저 개인의 것이며 소속 회사를 대변하지
않습니다.
## ADA Lab

연구 워크플로(`study.yml`로부터 논문용 표, 그림 및 방법론 초안 생성), 모델링
모드(`ada model`) 및 브라우저 앱은 [ADA Lab](https://github.com/saineshnakra/ada-lab)에
있습니다: `pip install ada-lab`. 설치하면 `ada init`, `ada build`, `ada model`,
`ada app`도 `ada` 명령어에서 바로 실행됩니다.

## 더 알아보기

[전체 문서](docs/README.md) · [기여하기](CONTRIBUTING.md) ·
[크레딧](docs/credits.md) · [인용하기](CITATION.cff) · MIT [라이선스](LICENSE)
