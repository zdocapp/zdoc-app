<p align="center">
  <img src="assets/FinanceHarness.svg" alt="FinanceHarness" width="60%">
</p>

<div align="center">
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/Yijia-Xiao/FinanceHarness?lang=zh">中文</a>
</div>

---

# FinanceHarness: Framework autónomo de investigación financiera profunda

<p align="center">
  <a href="https://arxiv.org/pdf/2607.27853">
    <img src="assets/schema.svg" alt="La pila de FinanceHarness: orquestación, capacidades, herramientas, runtime y servicio de modelos" width="100%">
  </a>
</p>

## Descripción general

**FinanceHarness es un framework autónomo de investigación financiera profunda.** Haz una pregunta; FinanceHarness planifica, recopila evidencia, ejecuta el análisis y redacta un informe con citas.

- **Investigación y cálculo.** Búsqueda y lectura en la web, datos de empresas y mercados, y valoración y riesgo calculados a partir de los datos recopilados, no estimados a ciegas.
- **Encadenamiento por referencia.** La salida de una herramienta alimenta a la siguiente por referencia (`prev:<call_id>.<path>`), de modo que una serie de precios se convierte en una correlación sin volver a escribir nada.
- **Divulgación progresiva.** El bucle principal permanece en el prompt; todo lo demás espera en un catálogo y se carga bajo demanda, por lo que la amplitud no cuesta nada hasta que se usa.
- **Extensible sin código.** Un archivo `SKILL.md` compone herramientas existentes en un flujo de trabajo reutilizable. Déjalo ahí y será descubierto automáticamente.
- **Fundamentado.** Cada cifra se remonta a la herramienta o fuente de la que proviene.

## Primeros pasos

### Requisitos previos

FinanceHarness necesita [`uv`](https://docs.astral.sh/uv/):

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh
```

### Instalación

```bash
git clone https://github.com/Yijia-Xiao/FinanceHarness.git
cd FinanceHarness
uv tool install .  # installs the `financeharness` command (alias `fh`)
```

Desde un repositorio clonado del código fuente, `uv sync` configura el entorno y `uv run python main.py ...` (o `uv run fh ...`) ejecuta la misma CLI sin instalar.

### Configurar un backbone

Los backbones reciben el nombre del proveedor o runtime que los sirve. El predeterminado es `gemini` (un backbone en la nube que solo requiere una clave API). Configura el que mejor se adapte a la máquina en la que estés:

| Backbone | Sirve | Infraestructura | Requiere |
|---|---|---|---|
| `gemini` | `gemini-3.6-flash` (Google) | nube | `GEMINI_API_KEY` |
| `gpt` | `gpt-5.6` (OpenAI) | nube | `OPENAI_API_KEY` |
| `qwen` | Qwen (pesos abiertos) | servidor GPU | una pila vLLM local |

```bash
export GEMINI_API_KEY=...  # makes the Google/Gemini backbone available
export OPENAI_API_KEY=...  # makes the OpenAI/GPT backbone available

# Or point at an OpenAI-compatible vLLM stack you serve yourself:
export FH_QWEN_BASE_URL=http://gpu-box:8000/v1
export FH_QWEN_READER_BASE_URL=http://gpu-box:8001/v1   # the long-document reader
```

Elige un backbone por ejecución con `--profile NAME`, o define el predeterminado con `FH_PROFILE` o en `providers.json` (más abajo).

### Archivos de configuración

Los valores predeterminados vienen integrados; no hace falta que exista ningún archivo. Para cambiarlos, coloca cualquiera de los archivos en `~/.financeharness/` (o en el directorio indicado por `FH_CONFIG_DIR`). Funciona igual para una copia instalada que para un checkout del código fuente. Cada ajuste se lee en este orden, prevaleciendo el último: valor integrado, archivo, variable de entorno.

`providers.json` define el backbone predeterminado y modifica o añade perfiles:

```json
{
  "default": "gpt",
  "profiles": {
    "gpt": { "model": "gpt-5.6" },
    "local": { "model": "my-model", "base_url": "http://127.0.0.1:8000/v1",
               "api_key_literal": "EMPTY", "reader_profile": "local" }
  }
}
```

`runtime.json` define los límites de ejecución y la lectura de páginas. Solo se necesitan las claves que quieras cambiar:

```json
{
  "limits": { "max_rounds": 60 },
  "reader": { "max_chars": 200000 },
  "fetch": { "sec_user_agent": "Example Research admin@example.com" }
}
```

- `reader.max_chars`: caracteres de una página enviados al lector. `null` (el valor predeterminado) lo ajusta a la ventana de contexto del lector (`context_window` en un perfil, o si no `recovery.context_window`).
- `fetch.sec_user_agent` (o `FH_SEC_USER_AGENT`): User-Agent enviado a sec.gov. La SEC solicita a los clientes automatizados un nombre y un correo electrónico de contacto.

Un `runtime.json` que no pueda usarse se ignora por completo. Un perfil no válido se omite; si sobrescribe un perfil integrado, se conserva el integrado. Cada caso emite una advertencia en stderr. Las secciones de `runtime.json` y sus valores predeterminados son los modelos en [`financeharness/runtime/config.py`](financeharness/runtime/config.py).

### Ejecutar

Investigación de una sola ejecución. El informe con citas va a stdout y el progreso a stderr, de modo que stdout sigue siendo encadenable por tubería:

```bash
fh -p "Estimate NVDA's intrinsic value with a DCF."
fh -p "Apple's competitive position in 2026?" --mode research
fh -p "..." --profile gpt --save run.json  # switch backbone; persist trajectory
echo "What's AAPL's P/E?" | fh -p          # question piped via stdin
fh --list                                  # backbones + skills; confirms the install
```

Opciones: `--mode {auto|research|analytical}`, `--profile NAME`, `--reader NAME`, `--save PATH`, `--quiet`. El código de salida es `0` cuando el agente produjo una respuesta, y `1` en caso contrario.

### Modos

Los modos son variantes de prompt sobre un registro constante de herramientas, por lo que cambiar nunca deja una trayectoria varada. Se establece con `--mode`.

| Modo | Enfoque |
|---|---|
| `auto` | Kit completo de herramientas; el agente decide |
| `research` | Investigación profunda priorizando la web |
| `analytical` | Números primero: herramientas de datos y valoración, web para contexto |

Una ejecución única con `-p` usa `research` por defecto.

## Herramientas

Siete herramientas son siempre visibles; el resto permanece en un catálogo y se carga bajo demanda con `load_tool`.

| Grupo | Herramientas |
|---|---|
| **Investigación web** | `search`, `visit`, `compose_citations` |
| **Núcleo** | `calc`, `update_plan`, `load_tool`, `load_skill` |
| **Datos de renta variable** | `data_equity_reference`, `data_equity_prices`, `data_equity_fundamentals`, `data_equity_ratios`, `data_equity_comps`, `data_equity_estimates` |
| **Datos de mercado** | `data_market_rates`, `data_market_indices` |
| **Datos de opciones** | `data_options_chain` |
| **Valoración** | `compute_valuation_dcf`, `compute_valuation_dcf_sensitivity`, `compute_valuation_wacc` |
| **Riesgo** | `compute_risk_correlation`, `compute_risk_var`, `compute_risk_beta` |
| **Opciones** | `compute_options_black_scholes`, `compute_options_implied_vol` |

Los datos de empresas, mercado y cadenas de opciones se obtienen mediante `yfinance`; las cotizaciones de opciones tienen retraso y no incluyen griegas, las cuales calculan las herramientas de opciones. `data_equity_prices` devuelve `close` tal como se negoció y `adj_close` ajustado por dividendos. Las herramientas de riesgo toman sus `bars` completos, emparejan las series por fecha y leen `adj_close`.

## Ampliar con habilidades (skills)

Una **habilidad (skill)** es un `SKILL.md` (encabezado YAML + cuerpo Markdown) que orquesta las herramientas existentes en un flujo de trabajo reutilizable, sin necesidad de código. El modelo carga una con `load_skill` cuando encaja con la tarea. Incluidas de serie:

| Habilidad | Qué hace |
|---|---|
| `ticker-snapshot` | Resumen rápido y estructurado de una acción (identidad, ratios, precio/tendencia). |
| `dcf-valuation` | Valor intrínseco mediante DCF: fundamentales → CAPM/WACC → proyección y descuento. |
| `relative-valuation` | Múltiplos medianos de comparables aplicados a la empresa para obtener un rango implícito. |
| `consensus-check` | Visión del sell-side (precios objetivo, estimaciones, calificaciones) corroborada en la web. |
| `equity-deep-dive` | El flujo completo: panorama cualitativo + fundamentales + DCF + comparables + consenso. |
| `options-pricing` | Cadena de opciones, tasa libre de riesgo y volatilidad realizada convertidas en precios Black-Scholes, griegas y volatilidad implícita, frente al mercado. |

El descubrimiento se ejecuta en orden creciente de precedencia: `financeharness/skills/` incluido → `./skills/` de un proyecto → `FH_SKILLS_DIR`. Una habilidad de proyecto sobrescribe una integrada por nombre, y una mal formada se omite en lugar de provocar un error fatal.

## Servicio HTTP + SSE (opcional)

El paquete también incluye un servicio HTTP+SSE para un cliente remoto o uso programático; es totalmente independiente de la CLI:

```bash
fh serve  # HTTP+SSE on 127.0.0.1:8080
```

## Benchmark

El benchmark **FinanceGym** y la tabla de clasificación se mantienen en [google-research/finance_harness](https://github.com/google-research/google-research/tree/master/finance_harness).

## Cita

Si *FinanceHarness* te resulta útil, por favor cita nuestro trabajo.

```bibtex
@misc{xiao2026financeharnessautonomousfinancialdeep,
      title={FinanceHarness: Autonomous Financial Deep Research Framework}, 
      author={Yijia Xiao and Rujun Han and Yanfei Chen and Zifeng Wang and Ke Jiang and Zhongying CuiZhu and Vishy Tirumalashetty and Wei Wang and Burak Gokturk and Tomas Pfister and Chen-Yu Lee},
      year={2026},
      eprint={2607.27853},
      archivePrefix={arXiv},
      primaryClass={cs.CL},
      url={https://arxiv.org/abs/2607.27853}, 
}
```
