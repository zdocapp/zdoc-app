# ADA: el brazo matemático para los LLM

<!-- mcp-name: io.github.saineshnakra/automated-data-analyst -->

[![PyPI](https://img.shields.io/pypi/v/automated-data-analyst?color=635bff)](https://pypi.org/project/automated-data-analyst/)
[![Python](https://img.shields.io/badge/Python-3.11%20%7C%203.12%20%7C%203.13-3776ab?logo=python&logoColor=white)](https://www.python.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-20a779.svg)](https://github.com/saineshnakra/automated-data-analyst/blob/main/LICENSE)
[![Stars](https://img.shields.io/github/stars/saineshnakra/automated-data-analyst?style=flat&logo=github&color=f5b731)](https://github.com/saineshnakra/automated-data-analyst/stargazers)
[![Agent skill: Claude Code and Codex](https://img.shields.io/badge/agent%20skill-Claude%20Code%20%C2%B7%20Codex-0e0f13)](#use-it-from-claude-code-or-codex)
[![Tool calling: Ollama, vLLM, llama.cpp, LM Studio](https://img.shields.io/badge/tool%20calling-Ollama%20%C2%B7%20vLLM%20%C2%B7%20llama.cpp%20%C2%B7%20LM%20Studio-0e0f13)](docs/llm-tools.md)
[![MCP server](https://img.shields.io/badge/MCP-server-0e0f13)](docs/llm-tools.md#apps-that-take-mcp-servers)

<p align="center">
  <a href="https://github.com/saineshnakra/automated-data-analyst"><b>⭐ Dale una estrella a ADA</b></a> si te ahorra una tarde ·
  <a href="https://automated-data-analyst.streamlit.app/">Pruébalo en el navegador</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/docs/README.md">Documentación</a> ·
  <a href="https://github.com/saineshnakra/automated-data-analyst/blob/main/CHANGELOG.md">Novedades en 0.8.0</a>
  <br>
  <sub>Leer en <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=zh">中文</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ja">日本語</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ko">한국어</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=es">Español</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=pt">Português</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=de">Deutsch</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=fr">Français</a> · <a href="https://readme-i18n.com/saineshnakra/automated-data-analyst?lang=ru">Русский</a></sub>
</p>

ADA (Automated Data Analyst) es la parte de un modelo de lenguaje que hace las
matemáticas. Apúntalo a datos CSV o Excel y pregunta en lenguaje natural:
calcula la respuesta con pandas, SciPy y statsmodels y devuelve el número con
su cálculo y las filas que lo respaldan, o lo rechaza indicando el motivo.
También comprueba cifras afirmadas sobre los datos: verificadas, o no
verificadas con la razón y la única pregunta que resolvería la duda.

Un modelo no tiene que volver a hacer aritmética mentalmente. Eso ayuda a
Claude y Codex, y ayuda aún más a los modelos de código abierto: un modelo local
pequeño ejecutado con Ollama, llama.cpp, vLLM o LM Studio solo tiene que elegir
la herramienta y leer la respuesta. ADA es un paquete de Python, una línea de
comandos y un conjunto de definiciones de herramientas que cualquier modelo con
function calling puede usar.

```bash
pip install automated-data-analyst     # Python 3.11 or newer
```

## Dale un brazo matemático a un modelo de lenguaje

**Chatea con un modelo local.** Con [Ollama](https://ollama.com) en ejecución:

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

El modelo, de 1,4 GB en cuatro núcleos de CPU sin GPU, eligió la herramienta;
ADA calculó cada número y mostró cómo. Cada llamada a herramienta y su
resultado se imprimen encima de la respuesta.

**Añade ADA a una aplicación que acepte servidores MCP**: LM Studio, Jan,
Claude Desktop, Cursor, VS Code, Cline y otras. Añade esto a su `mcp.json`:

```json
{"mcpServers": {"ada": {"command": "uvx", "args": ["automated-data-analyst", "mcp"]}}}
```

Para Open WebUI, ejecuta `ada mcp --http` y añade `http://127.0.0.1:8000/mcp`
como servidor MCP (Streamable HTTP) en External Tools.

**En tu propio código**, `ada.chat.chat(question, "penguins.csv", model=...)`
ejecuta todo el bucle, o pasa al modelo `tools.definitions()` y ejecuta sus
llamadas con `tools.run`:

```python
from ada import tools

tools.definitions()                    # four tools for function calling: ask, check a claim, scan, compute
tools.run("ada_check_claim", {"path": "flights.csv", "claim": "The average departure delay was about 13 minutes."})
tools.langchain(root="data")           # the same tools for LangChain and LangGraph: pip install "automated-data-analyst[langchain]"
```

[ADA como herramienta matemática de un modelo de lenguaje](docs/llm-tools.md)
explica la configuración para cada aplicación, qué modelos locales funcionan,
bucles con la API de Anthropic, LangChain y LangGraph, y qué devuelve cada
llamada.

## Comprobar un número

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

`verified` significa este número, a partir de estas filas, mediante este
cálculo, con las suposiciones enumeradas. `unverified` no significa falso: solo
el motivo `failed_check` indica que los datos arrojan otro número. `--json`
devuelve el registro completo, y `ada.check_claim(...)` hace lo mismo en
Python. Consulta [Comprobación de afirmaciones](docs/reference/claims.md) para
conocer los motivos, intervalos y unidades.

## Hacer la aritmética con exactitud

```bash
ada compute "0.15 * (1200 - 300)"      # 135, with each step
ada compute "1/3 + 1/6"                # 0.5 = 1/2: fractions stay exact
ada compute "6/2(1+2)"                 # refused: it reads as 9 or as 1
ada compute "x + y = 10; x - y = 2"    # x = 6, y = 4, each step, and a check
```

`ada compute`, `ada.compute()` y la herramienta `ada_compute` resuelven una
expresión con fracciones y enteros exactos, muestran cada paso con los valores
combinados e indican cada convención en la que se basan (-2^2 es -4). Una
expresión con dos lecturas posibles se rechaza mostrando ambos valores, al igual
que cualquier resultado que no sea un número real. Un modelo escribe la expresión
y lee la respuesta en lugar de arrastrar dígitos por su cuenta. Consulta
[Aritmética exacta](docs/reference/compute.md).

Dada una ecuación, el mismo comando y herramienta la resuelven: ecuaciones
lineales y sistemas con incógnitas de una letra, ecuaciones polinómicas en una
incógnita y sistemas de ecuaciones polinómicas con un número finito de
soluciones, manteniendo exactas las fracciones, descartando valores que
dividirían por cero y comprobando cada respuesta como último paso.
`x^2 - 3x + 1 = 0` devuelve (3 - sqrt(5))/2 y (3 + sqrt(5))/2, y
`x*y = 6; x + y = 5` devuelve x = 2, y = 3 o x = 3, y = 2; un valor sin forma
exacta incluye el intervalo en el que se encuentra. Una fórmula se despeja para
una de sus letras: `solve h = v*t - g*t^2/2 for t` devuelve
t = (v ± sqrt(-2g*h + v^2))/g con las condiciones necesarias (g ≠ 0 y el
radicando no negativo). Consulta [Álgebra](docs/reference/algebra.md).

`ada.check_arithmetic(text)` comprueba cada ecuación de una respuesta
desarrollada, de modo que un modelo pueda razonar con sus propias palabras y
recibir aviso de cada desliz con el valor correcto. Lee texto plano y el LaTeX
habitual en respuestas de problemas de competición (`\frac{14}{3}`,
`\sqrt{27} = 3\sqrt{3}`, `\binom{6}{2}`). Con trece modelos locales pequeños en
GSM8K y GSM-Hard, la comprobación convirtió 167 respuestas erróneas en correctas
y 5 correctas en erróneas. Cuando los números son grandes, un modelo que
plantea el problema como ecuaciones para que ADA las resuelva rinde aún mejor:
llama3.2:3b acierta 195 de 300 problemas de GSM-Hard de este modo, frente a 86 en
solitario ([benchmarks](benchmarks/README.md)).

## Calcular una respuesta o mapear una carpeta

```bash
ada scan lahman/ --template answers.yml      # the files, how they join, the questions to ask first
ada ask flights.csv "average dep_delay by origin" --json   # the numbers, the calculation, the rows used
ada claim lahman/ "Barry Bonds hit 73 home runs in 2001." --answers answers.yml
```

`ada scan` pregunta qué debe averiguar el análisis, qué representa una fila y
cada decisión que ADA tomaría por defecto, junto con su respuesta propuesta;
`ada ask` y `ada claim` reciben el archivo editado. Cuando una respuesta
depende de una decisión —como excluir las filas de World y regiones de un
promedio—, indica cuál, y `--decide` elige la otra
([Decisiones](docs/reference/decisions.md)). Una pregunta o afirmación sobre
una carpeta se responde desde el archivo que encaja, o desde dos archivos
unidos mediante un enlace del que ADA esté seguro. Una pregunta que ADA no
pueda responder se devuelve rechazada, con el motivo. Consulta
[Preguntar a ADA](docs/reference/ask-ada.md) y
[Leer una carpeta de tablas](docs/reference/folder.md).

Antes de responder, ADA informa las filas que dejó fuera y por qué, cuenta cada
sujeto una sola vez cuando varias filas pertenecen a uno, avisa cuando los
grupos invierten una cifra agregada, suma la columna de conteo de una tabla de
frecuencias y ofrece un motivo en lugar de un número cuando los datos son
demasiado escasos.

`ada analyze data.csv` da un primer vistazo a cualquier tabla: problemas en los
datos, qué grupos difieren, qué se relaciona con qué y qué cambia con el tiempo,
cada uno con su cálculo.

## Úsalo desde Claude Code o Codex

```bash
ada skill               # .claude/skills/ada (Claude Code) and .agents/skills/ada (Codex)
ada skill --user        # the same in your home folder, for every project
```

También se instala como plugin
([cómo](plugins/automated-data-analyst/README.md)). La
[skill](ada/skills/ada/SKILL.md) hace que el asistente deje la aritmética a
ADA, compruebe cada número que afirma con `ada claim` y te traslade la pregunta
de ADA en lugar de elegir una interpretación por su cuenta.

## Lo que aún no hace

Números que requieren unir tres archivos, muchas formulaciones («horsepower»
para `hp`, pendientes, varios números en una misma afirmación) y algunas
columnas de año leídas como números en lugar de fechas. Estas se devuelven como
no verificadas o rechazadas con un motivo. Consulta
[Aún no cubierto](docs/reference/claims.md#not-covered-yet).

## Progreso

73 casos en 20 conjuntos de datos públicos, con cada valor esperado calculado
por separado con pandas, SciPy y statsmodels; una quinta parte de los casos de
cada conjunto son casos de reserva (holdout), solo evaluados
([detalles](results/verification/README.md)).

| | ADA 0.5.0 | Ahora |
|---|---|---|
| Casos de desarrollo | 9/58 | 50/58 |
| Casos holdout | 0/15 | 14/15 |
| Veredictos erróneos en afirmaciones | | 0/35 |
| Afirmaciones verdaderas verificadas | 0/25 | 23/25 |
| Afirmaciones falsas detectadas | 0/7 | 6/7 |

Cada cambio se evalúa también en rondas de nuevos datos públicos, seis
conjuntos de datos cada vez procedentes de oficinas estadísticas, portales
municipales y proyectos de investigación, con afirmaciones redactadas como en
los informes reales; el pull request muestra las puntuaciones.

Este es un proyecto personal. Todas las opiniones son mías y no representan a
mi empleador.
## ADA Lab

El flujo de investigación (tablas, figuras y un borrador de métodos para un
artículo a partir de un `study.yml`), el modo de modelado (`ada model`) y la
aplicación web están en [ADA Lab](https://github.com/saineshnakra/ada-lab):
`pip install ada-lab`. Una vez instalado, `ada init`, `ada build`, `ada model`
y `ada app` también se ejecutan desde el comando `ada`.

## Más

[Toda la documentación](docs/README.md) · [Contribuir](CONTRIBUTING.md) ·
[Créditos](docs/credits.md) · [Cómo citar](CITATION.cff) · [Licencia](LICENSE) MIT
