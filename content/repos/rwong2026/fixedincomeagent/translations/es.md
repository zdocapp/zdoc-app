<br>
<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/rwong2026/fixedincomeagent?lang=zh">中文</a>
</div>

---

# FixedIncomeAgent: framework LLM multiagente

> Bifurcado de `TradingAgents` a través de `rwong2026/TradingAgents`, renombrado a `fixedincomeagent`.

## Novedades
- [2026-08] **FixedIncomeAgent v0.0.1** es un fork de TradingAgents ajustado en su lugar para el mercado de renta fija y el análisis de valores. Por ahora puede obtener datos de FRED y de otros mercados para determinar qué operación conviene para un plazo concreto de los Treasuries de EE. UU. (2Y, 5Y, 10Y, etc.). Además de mostrarse dovish/hawkish sobre un plazo, también puede sugerir operaciones de curva. El README y las imágenes de abajo están reproducidos en gran parte de TradingAgents y por ahora sirven como marcadores de posición.

<div align="center">

🚀 [FixedIncomeAgent](#fixedincomeagent-framework) | ⚡ [Instalación y CLI](#installation-and-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso del paquete](#fixedincomeagent-package) | 🤝 [Contribuir](#contributing) | 📄 [Cita](#citation)

</div>


## Framework FixedIncomeAgent

FixedIncomeAgent se basa en TradingAgent de Tauric Research, un framework de trading multiagente que reproduce la dinámica de las firmas de trading reales. Mediante el despliegue de agentes especializados impulsados por LLM —desde analistas fundamentales, expertos en sentimiento y analistas técnicos, hasta el trader y el equipo de gestión de riesgos—, la plataforma evalúa de forma colaborativa las condiciones del mercado e informa las decisiones de trading. Además, estos agentes participan en debates dinámicos para determinar la estrategia óptima.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> El framework está diseñado con fines de investigación. No pretende ser asesoramiento financiero, de inversión ni de trading.

El framework descompone las tareas complejas de trading en roles especializados.

### El equipo de analistas de datos -
- Analista de política macro: 11 herramientas de datos que recopilan evidencia a fecha de trade_date. Las herramientas incluyen series de FRED (cpi, core_pce, unemployment, fed_funds_rate), vintages point-in-time de ALFRED (sin anticipación de revisiones), el nowcast de inflación de la Fed de Cleveland, alquileres de vivienda, índice de vehículos usados, presión de la cadena de suministro, precios pagados del ISM y breakevens de inflación (5Y/10Y/5Y5Y).
- Analista técnico de la curva: estudia la forma y el movimiento de los rendimientos de los Treasuries en todos los vencimientos (tipos cortos frente a largos), e informa si la curva se está empinando o aplanando, cuán extremos son los niveles actuales frente a la historia y qué vencimiento lidera el movimiento.
- Analista del discurso de la Fed: lee lo que dicen los funcionarios de la Fed en discursos y comparecencias, puntúa a cada orador como hawkish o dovish (dando más peso al presidente), comprueba cómo están posicionados los traders en futuros de bonos y concluye si la Fed se inclina por mantener, recortar o subir.
- Analista del calendario macro: mapea los próximos eventos que podrían mover los tipos en las próximas semanas —informes de inflación y empleo, reuniones de la Fed, subastas del Tesoro— y señala qué fechas concentran más riesgo según la distancia entre las expectativas y la última lectura.
- Renta fija: investigador de rendimientos más altos frente a más bajos (juzga el Direction Research Manager) + investigador de empinamiento frente a aplanamiento (juzga el Shape Research Manager).- Analista fundamental: evalúa las finanzas y las métricas de rendimiento de la empresa, identificando valores intrínsecos y posibles señales de alerta.

Estos analistas están en la ruta de acciones y se adaptarán a la renta fija más adelante:
- Analista de sentimiento: agrega titulares de noticias, StockTwits y conversaciones de Reddit en una única lectura de sentimiento para medir el ánimo del mercado a corto plazo.
- Analista de noticias: supervisa las noticias globales y los indicadores macroeconómicos, interpretando el impacto de los eventos en las condiciones del mercado.
- Analista técnico: utiliza indicadores técnicos (como MACD y RSI) para detectar patrones de trading y pronosticar movimientos de precios.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipo de investigadores
- Compuesto por investigadores alcistas y bajistas que evalúan críticamente las conclusiones del equipo de analistas. Mediante debates estructurados, equilibran las ganancias potenciales frente a los riesgos inherentes.
- El bajista de bonos: sostiene que los rendimientos subirán. Lee los cuatro informes de los analistas, el historial del debate y el último argumento del lado de rendimientos más bajos, y luego debate de forma conversacional a lo largo de cinco líneas: crecimiento resiliente/empleo firme/demanda robusta, inflación persistente de vivienda-servicios-salarios, señales hawkish de la Fed, abundante oferta del Tesoro que reconstruye la prima por plazo, y una refutación directa que expone las debilidades del caso de rendimientos más bajos.
- El alcista de bonos: defiende la caída de los rendimientos por una economía que se desacelera, una inflación que se enfría, un giro dovish de la Fed y compras de refugio, mientras refuta al lado de rendimientos más altos.
- El juez de dirección: sopesa ambos casos de rendimiento por sus méritos y emite un veredicto de subida/bajada/neutral por vencimiento que el debate de forma debe respetar después.
- El defensor del empinamiento: sostiene que los tipos cortos caerán más rápido que los largos (o que los largos subirán más rápido), usando apuestas de relajación de la Fed, presión de oferta en el tramo largo y posicionamiento en la curva.
- El defensor del aplanamiento: sostiene que los tipos cortos se mantendrán altos o subirán mientras los largos caen por temores de desaceleración, usando mantenimientos hawkish de la Fed y demanda de huida hacia la calidad.
- El juez de forma: convierte la pelea entre empinamiento y aplanamiento en un veredicto de empinar/aplanar/sin cambios por diferencial, verificado en coherencia con la llamada de dirección ya decidida.
   <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente trader
- Combina los informes de los analistas e investigadores para tomar decisiones de trading informadas, determinando el momento y la magnitud de las operaciones.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestión de riesgos y gestor de cartera
- Evalúa continuamente el riesgo de la cartera valorando la volatilidad del mercado, la liquidez y otros factores de riesgo. El equipo de gestión de riesgos evalúa y ajusta las estrategias de trading, y entrega informes de evaluación al gestor de cartera para la decisión final.
- El gestor de cartera aprueba o rechaza la propuesta de transacción. Si se aprueba, la orden se envía al exchange simulado y se ejecuta.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalación y CLI

### Instalación

Clona FixedIncomeAgent:
```bash
git clone https://github.com/rwong2026/fixedincomeagent.git
cd fixedincomeagent
```

Crea un entorno virtual en tu gestor de entornos favorito:
```bash
conda create -n fixedincomeagent python=3.12
conda activate fixedincomeagent
```

Instala el paquete y sus dependencias:
```bash
pip install .
```

### Docker

Alternativamente, ejecuta con Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm fixedincomeagent
```

Para modelos locales con Ollama:
```bash
docker compose --profile ollama run --rm fixedincomeagent-ollama
```

### API necesarias

FixedIncomeAgent admite varios proveedores de LLM. Configura la clave de API del proveedor que elijas:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen — International (dashscope-intl.aliyuncs.com)
export DASHSCOPE_CN_API_KEY=...    # Qwen — China (dashscope.aliyuncs.com)
export ZHIPU_API_KEY=...           # GLM via Z.AI (international)
export ZHIPU_CN_API_KEY=...        # GLM via BigModel (China, open.bigmodel.cn)
export MINIMAX_API_KEY=...         # MiniMax — Global (api.minimax.io)
export MINIMAX_CN_API_KEY=...      # MiniMax — China (api.minimaxi.com)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para Azure OpenAI, copia `.env.enterprise.example` a `.env.enterprise` y completa tus credenciales.

Para AWS Bedrock, instala el extra con `pip install ".[bedrock]"`, configura `llm_provider: "bedrock"`, ajusta las credenciales de AWS (variables de entorno, `~/.aws/credentials` o un rol de IAM) y `AWS_DEFAULT_REGION`, y usa un ID de modelo de Bedrock, p. ej. `us.anthropic.claude-opus-4-8-v1:0`.

Para modelos locales, configura Ollama con `llm_provider: "ollama"`. El endpoint predeterminado es `http://localhost:11434/v1`; establece `OLLAMA_BASE_URL` para apuntar a un `ollama-serve` remoto. Descarga modelos con `ollama pull <name>` y elige «Custom model ID» en la CLI para cualquier modelo que no aparezca por defecto.

Para cualquier otro servidor compatible con OpenAI (vLLM, LM Studio, llama.cpp o un relé propio), usa `llm_provider: "openai_compatible"` y define el endpoint mediante `backend_url` (o `FIXEDINCOMEAGENT_LLM_BACKEND_URL`), p. ej. `http://localhost:8000/v1` para vLLM o `http://localhost:1234/v1` para LM Studio. El modelo es el que sirva tu servidor. No se necesita clave para servidores locales; configura `OPENAI_COMPATIBLE_API_KEY` cuando el endpoint la requiera.

Alternativamente, copia `.env.example` a `.env` y completa tus claves:
```bash
cp .env.example .env
```

### Uso de la CLI

Inicia la CLI interactiva:
```bash
fixedincomeagent          # installed command
python -m cli.main     # alternative: run directly from source
```
Verás una pantalla donde puedes seleccionar los tickers deseados, la fecha de análisis, el proveedor de LLM, la profundidad de investigación y más.

### Mercados y tickers

FixedIncomeAgent funciona con cualquier mercado que cubra Yahoo Finance, usando el ticker con sufijo de bolsa. La identidad de la empresa y el benchmark de alfa se resuelven automáticamente por mercado.

- Renta fija: 
- EE. UU.: `AAPL`, `SPY`
- Hong Kong: `0700.HK` · Tokio: `7203.T` · Londres: `AZN.L`
- India: `RELIANCE.NS`, `.BO` · Canadá: `.TO` · Australia: `.AX`
- Acciones A de China: Shanghái `.SS`, Shenzhen `.SZ` (p. ej. `600519.SS` para Kweichow Moutai)
- Cripto: `BTC-USD`, `ETH-USD`

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

Aparecerá una interfaz que muestra los resultados a medida que se cargan, permitiéndote seguir el progreso del agente mientras se ejecuta.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Paquete FixedIncomeAgent

### Detalles de implementación

El equipo de Tauric Research construyó TradingAgent con LangGraph para garantizar flexibilidad y modularidad. El framework admite varios proveedores de LLM: OpenAI, Google, Anthropic, xAI, DeepSeek, Qwen (Alibaba DashScope, endpoints internacional y de China), GLM (Zhipu), MiniMax (global + China), OpenRouter, Ollama para modelos locales y Azure OpenAI para empresas.

### Uso en Python

Para usar FixedIncomeAgent dentro de tu código, puedes importar el módulo `fixedincomeagent` e inicializar un objeto `TradingAgentsGraph()`. La función `.propagate()` devuelve una decisión. Puedes ejecutar `main.py`; aquí tienes también un ejemplo rápido:

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

También puedes ajustar la configuración predeterminada para elegir tus propios LLM, rondas de debate, etc.

```python
from fixedincomeagent.graph.trading_graph import TradingAgentsGraph
from fixedincomeagent.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # e.g. openai, google, anthropic, deepseek, groq, ollama; openai_compatible covers any OpenAI-compatible endpoint (vLLM, LM Studio, llama.cpp, ...)
config["deep_think_llm"] = "gpt-5.6"      # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.6-luna" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulta `fixedincomeagent/default_config.py` para ver todas las opciones de configuración.

## Persistencia y recuperación

FixedIncomeAgent persiste dos tipos de estado entre ejecuciones.

### Registro de decisiones

El registro de decisiones está siempre activo. Cada ejecución completada añade su decisión a `~/.fixedincomeagent/memory/trading_memory.md`. En la siguiente ejecución para el mismo ticker, FixedIncomeAgent obtiene el rendimiento realizado, genera una reflexión de un párrafo e inyecta las decisiones más recientes del mismo ticker, junto con lecciones recientes de otros tickers, en el prompt del gestor de cartera, de modo que cada análisis arrastra lo que funcionó y lo que no.

Puedes sobrescribir la ruta con `FIXEDINCOMEAGENT_MEMORY_LOG_PATH`.

### Reanudación por checkpoint

La reanudación por checkpoint se activa opcionalmente con `--checkpoint`. Cuando está habilitada, LangGraph guarda el estado después de cada nodo, de modo que una ejecución fallida o interrumpida se reanuda desde el último paso exitoso en lugar de empezar de cero. En una ejecución reanudada verás `Resuming from step N for <TICKER> on <date>` en los logs; en una ejecución nueva verás `Starting fresh`. Los checkpoints se borran automáticamente al completarse con éxito.

Las bases de datos SQLite por ticker están en `~/.fixedincomeagent/cache/checkpoints/<TICKER>.db` (puedes cambiar el directorio base con `FIXEDINCOMEAGENT_CACHE_DIR`). Usa `--clear-checkpoints` para restablecerlas todas antes de una ejecución.

```bash
fixedincomeagent analyze --checkpoint           # enable for this run
fixedincomeagent analyze --clear-checkpoints    # reset before running
```

```python
config = DEFAULT_CONFIG.copy()
config["checkpoint_enabled"] = True
ta = TradingAgentsGraph(config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
```

## Reproducibilidad

FixedIncomeAgent está impulsado por LLM, por lo que dos ejecuciones del mismo ticker y fecha pueden diferir. Esto es esperable en una herramienta de investigación construida sobre modelos de lenguaje, no un defecto. La variación proviene de varias fuentes distintas, y conviene separarlas.

El muestreo de los modelos de lenguaje no es determinista. Incluso con temperatura fija, los proveedores no garantizan salidas idénticas byte a byte entre llamadas, y los modelos de razonamiento (la familia GPT-5.x predeterminada y cualquier modelo en modo de pensamiento) son los que más varían, porque su razonamiento interno también se muestrea.

Los datos en vivo cambian. Las noticias, StockTwits y Reddit devuelven contenido distinto con el paso del tiempo, así que una ejecución de hoy ve entradas diferentes a una de la semana pasada, incluso para la misma fecha histórica de operación. Fija la fecha de análisis para mantener fija la ventana de precios e indicadores, pero las fuentes sociales y de noticias seguirán reflejando el «ahora».

Para reducir la variación puedes bajar la temperatura de muestreo. Configura `temperature` en tu configuración (o `FIXEDINCOMEAGENT_TEMPERATURE` en `.env`); los valores bajos hacen más repetibles a los modelos que la respetan. Los modelos seleccionados actualmente priorizan el razonamiento e ignoran en gran medida la temperatura, así que para una reproducibilidad más estricta usa un modelo sin razonamiento, que puedes establecer explícitamente mediante la opción Custom model ID.

```python
config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"
config["temperature"] = 0.0
# Reasoning models ignore temperature. For tighter reproducibility, set a
# non-reasoning deep/quick model explicitly (e.g. via the Custom model ID option).
```

Lo que ya no varía: la identidad de la empresa analizada se resuelve de forma determinista a partir del ticker antes de que se ejecute ningún agente, y el analista de mercado fundamenta las afirmaciones exactas de precios e indicadores en una instantánea de datos verificada. Los informes anteriores de «empresas diferentes» o niveles de precios fabricados entre ejecuciones quedan resueltos por estos dos mecanismos.

No se garantiza que los resultados del backtest coincidan con ninguna cifra publicada. Los rendimientos dependen del modelo, la temperatura, el rango de fechas, la calidad de los datos y el muestreo descrito arriba. Trata el framework como un andamiaje de investigación para estudiar el análisis multiagente, no como una estrategia con un rendimiento fijo y replicable.

## Contribuir

Las contribuciones son bienvenidas: correcciones de errores, documentación e ideas de funciones; las contribuciones pasadas se reconocen por versión en [`CHANGELOG.md`](CHANGELOG.md).

## Cita

Por favor, referencia nuestro trabajo si *FixedIncomeAgent* te resulta de ayuda :)

```
@misc{xiao2025fixedincomeagentmultiagentsllmfinancial,
      title={FixedIncomeAgent: Multi-Agents LLM Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```