<p align="center">
  <img src="assets/cookie-may.jpeg" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="https://github.com/cookie-may/Bullseye" target="_blank"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-cookie--may/Bullseye-181717?logo=github"/></a>
  <a href="https://github.com/cookie-may/Bullseye/blob/main/LICENSE" target="_blank"><img alt="License" src="https://img.shields.io/github/license/cookie-may/Bullseye"/></a>
  <img alt="Python" src="https://img.shields.io/badge/Python-3.8+-3776AB?logo=python&logoColor=white"/>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/cookie-may/Bullseye?lang=zh">中文</a>
</div>

---

# Bullseye: Framework de trading financiero multiagente con LLM


X : https://x.com/bullseyelabsx

CA: 4U4h8GtSWt9thRHbUQ863RbgpQ2fzFqdUqi5GAPkpump

## Novedades
- [2026-03] **Bullseye v0.2.3** publicado con soporte multilingüe, modelos de la familia GPT-5.4, catálogo unificado de modelos, fidelidad de fechas en backtesting y soporte de proxy.
- [2026-03] **Bullseye v0.2.2** publicado con cobertura de modelos GPT-5.4/Gemini 3.1/Claude 4.6, escala de calificación de cinco niveles, OpenAI Responses API, control de esfuerzo de Anthropic y estabilidad multiplataforma.
- [2026-02] **Bullseye v0.2.0** publicado con soporte para múltiples proveedores LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) y arquitectura del sistema mejorada.
- [2026-01] **Trading-R1** Terminal previsto para lanzarse pronto.


> 🎉 **Bullseye** ¡lanzado oficialmente! Hemos recibido numerosas consultas sobre este trabajo y queremos agradecer el entusiasmo de nuestra comunidad.
>
> Por ello decidimos abrir completamente el código del framework. ¡Esperamos construir proyectos de gran impacto junto a ustedes!

<div align="center">

🚀 [Bullseye](#bullseye-framework) | ⚡ [Instalación y CLI](#installation-and-cli) | 📦 [Uso del paquete](#bullseye-package) | 🤝 [Contribuir](#contributing) | 📄 [Cita](#citation)

</div>

## Framework Bullseye

Bullseye es un framework de trading multiagente que refleja la dinámica de las firmas de trading del mundo real. Al desplegar agentes especializados impulsados por LLM —desde analistas fundamentales, expertos en sentimiento y analistas técnicos hasta el trader y el equipo de gestión de riesgos—, la plataforma evalúa de forma colaborativa las condiciones del mercado y fundamenta las decisiones de trading. Además, estos agentes mantienen discusiones dinámicas para identificar la estrategia óptima.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

## Características

- **Arquitectura multiagente**: Agentes LLM especializados (analistas fundamentales, de sentimiento, de noticias y técnicos) colaboran como una firma de trading real
- **Debates Alcistas vs. Bajistas**: Los investigadores alcistas y bajistas participan en rondas adversariales estructuradas antes de tomar cualquier decisión de operación
- **Soporte multiproveedor de LLM**: Conecta OpenAI, Anthropic, Google Gemini, xAI Grok, DeepSeek, Qwen, GLM, OpenRouter o modelos locales de Ollama — cámbialos con una sola línea de configuración
- **Enrutamiento LLM de doble velocidad**: Asigna un potente `deep_think_llm` para razonamiento complejo y un `quick_think_llm` más ligero para tareas rápidas — equilibrando calidad y costo
- **Proveedores de datos flexibles**: Alterna entre `yfinance` y Alpha Vantage por categoría de datos (fundamentales, noticias, técnicos) sin cambiar el código
- **Motor de backtesting**: Reproduce decisiones frente a datos históricos de mercado con fidelidad exacta de fechas mediante la integración con Backtrader
- **CLI y TUI interactivas**: Una interfaz de terminal enriquecida te permite seleccionar tickers, fechas, proveedor LLM y profundidad de investigación de forma interactiva
- **Capa de gestión de riesgos**: Un equipo dedicado de riesgos evalúa la volatilidad y la liquidez antes de que un gestor de cartera otorgue la aprobación final de la operación
- **Soporte para Docker y Ollama**: Ejecución totalmente en contenedores, con un perfil dedicado de Ollama para operación completamente local y sin conexión
- **Soporte para proveedores empresariales**: Azure OpenAI y AWS Bedrock mediante configuración `.env.enterprise`
- **Nivel de investigación y citable**: Basado en un artículo de arXiv revisado por pares (2412.20138) con código fuente completamente abierto

> El framework Bullseye está diseñado con fines de investigación. El rendimiento de trading puede variar según muchos factores, incluidos los modelos de lenguaje base elegidos, la temperatura del modelo, los períodos de trading, la calidad de los datos y otros factores no deterministas. [No pretende ser asesoramiento financiero, de inversión ni de trading.](https://cookie-may.ai/disclaimer/)

Nuestro framework descompone tareas complejas de trading en roles especializados. Esto garantiza que el sistema logre un enfoque sólido y escalable para el análisis de mercado y la toma de decisiones.

### Equipo de analistas
- Analista fundamental: Evalúa las finanzas y métricas de desempeño de las empresas, identificando valores intrínsecos y posibles señales de alerta.
- Analista de sentimiento: Analiza redes sociales y sentimiento público mediante algoritmos de puntuación de sentimiento para medir el ánimo del mercado a corto plazo.
- Analista de noticias: Monitorea noticias globales e indicadores macroeconómicos, interpretando el impacto de los eventos en las condiciones del mercado.
- Analista técnico: Utiliza indicadores técnicos (como MACD y RSI) para detectar patrones de trading y pronosticar movimientos de precios.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipo de investigadores
- Compuesto por investigadores alcistas y bajistas que evalúan críticamente los hallazgos proporcionados por el Equipo de analistas. Mediante debates estructurados, equilibran las ganancias potenciales frente a los riesgos inherentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente Trader
- Integra los informes de analistas e investigadores para tomar decisiones de trading fundamentadas. Determina el momento y la magnitud de las operaciones basándose en una visión integral del mercado.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestión de riesgos y Gestor de cartera
- Evalúa continuamente el riesgo de la cartera analizando la volatilidad del mercado, la liquidez y otros factores de riesgo. El equipo de gestión de riesgos evalúa y ajusta las estrategias de trading, entregando informes de evaluación al Gestor de cartera para la decisión final.
- El Gestor de cartera aprueba o rechaza la propuesta de transacción. Si se aprueba, la orden se envía al mercado simulado y se ejecuta.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalación y CLI

### Instalación

Clona Bullseye:
```bash
git clone https://github.com/cookie-may/bullseye-lab
cd bullseye-lab
```

Crea un entorno virtual con el gestor de entornos que prefieras:
```bash
conda create -n bullseye python=3.13
conda activate bullseye
```

Instala el paquete y sus dependencias:
```bash
pip install .
```

### Docker

Como alternativa, ejecútalo con Docker:
```bash
cp .env.example .env  # add your API keys
docker compose run --rm bullseye
```

Para modelos locales con Ollama:
```bash
docker compose --profile ollama run --rm bullseye-ollama
```

### APIs requeridas

Bullseye admite múltiples proveedores de LLM. Configura la clave de API para el proveedor elegido:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export DEEPSEEK_API_KEY=...        # DeepSeek
export DASHSCOPE_API_KEY=...       # Qwen (Alibaba DashScope)
export ZHIPU_API_KEY=...           # GLM (Zhipu)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para proveedores empresariales (p. ej., Azure OpenAI, AWS Bedrock), copia `.env.enterprise.example` a `.env.enterprise` y completa tus credenciales.

Para modelos locales, configura Ollama con `llm_provider: "ollama"` en tu configuración.

También puedes copiar `.env.example` a `.env` y completar tus claves:
```bash
cp .env.example .env
```

### Uso de la CLI

Inicia la CLI interactiva:
```bash
bullseye          # installed command
python -m cli.main     # alternative: run directly from source
```
Verás una pantalla donde podrás seleccionar los tickers deseados, la fecha de análisis, el proveedor LLM, la profundidad de investigación y más.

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

## Paquete Bullseye

### Detalles de implementación

Construimos Bullseye con LangGraph para garantizar flexibilidad y modularidad. El framework admite múltiples proveedores de LLM: OpenAI, Google, Anthropic, xAI, OpenRouter y Ollama.

### Uso en Python

Para usar Bullseye dentro de tu código, puedes importar el módulo `bullseye` e inicializar un objeto `BullseyeGraph()`. La función `.propagate()` devolverá una decisión. Puedes ejecutar `main.py`; aquí tienes también un ejemplo rápido:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

ta = BullseyeGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

También puedes ajustar la configuración predeterminada para establecer tu propia elección de LLMs, rondas de debate, etc.:

```python
from bullseye.graph.trading_graph import BullseyeGraph
from bullseye.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.4"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5.4-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = BullseyeGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulta `bullseye/default_config.py` para ver todas las opciones de configuración.

## Contribuir

¡Agradecemos las contribuciones de la comunidad! Ya sea corrigiendo un error, mejorando la documentación o sugiriendo una nueva función, tu aporte ayuda a mejorar este proyecto. Si te interesa esta línea de investigación, considera unirte a nuestra comunidad de código abierto de investigación en IA financiera [cookie-may](https://cookie-may.ai/).

## Cita

Por favor, referencia nuestro trabajo si *Bullseye* te resulta de ayuda :)

```
@misc{xiao2025bullseyemultiagentsllmfinancial,
      title={Bullseye: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
