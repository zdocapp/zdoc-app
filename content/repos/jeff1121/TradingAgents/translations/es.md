<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <a href="https://github.com/jeff1121/TradingAgents/releases/tag/v0.2.2" target="_blank"><img alt="Version" src="https://img.shields.io/badge/version-v0.2.2-blue?logo=github"/></a>
  <br>
  <a href="https://github.com/jeff1121/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- 保留這些連結。翻譯會隨 README 自動更新。 -->
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/jeff1121/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Marco de trading financiero con múltiples agentes LLM

## Últimas noticias
- [2026-03] Lanzamiento de **TradingAgents v0.2.2**, con soporte para los modelos GPT-5.4/Gemini 3.1/Claude 4.6, escala de calificación de 5 niveles, OpenAI Responses API, control de esfuerzo de Anthropic y mejoras de estabilidad multiplataforma.
- [2026-02] Lanzamiento de **TradingAgents v0.2.0**, con soporte para múltiples proveedores de LLM (GPT-5.x, Gemini 3.x, Claude 4.x, Grok 4.x) y mejoras en la arquitectura del sistema.
- [2026-01] Publicación del [informe técnico](https://arxiv.org/abs/2509.11420) de **Trading-R1**; [Terminal](https://github.com/jeff1121/Trading-R1) llegará próximamente.

<div align="center">
<a href="https://www.star-history.com/#jeff1121/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=jeff1121/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

> 🎉 **TradingAgents** ya está disponible oficialmente. Hemos recibido muchas consultas sobre este proyecto y agradecemos sinceramente el entusiasta apoyo de la comunidad.
>
> Por ello, hemos decidido liberar el marco completamente como código abierto. ¡Esperamos construir proyectos de gran impacto junto a ustedes!

<div align="center">

🚀 [TradingAgents](#tradingagents-框架) | ⚡ [Instalación y CLI](#安裝與-cli) | 🎬 [Demostración](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso del paquete](#tradingagents-套件) | 🤝 [Contribuir](#貢獻) | 📄 [Cita](#引用)

</div>

## El marco TradingAgents

TradingAgents es un marco de trading multiagente que simula el funcionamiento de firmas de trading reales. Mediante el despliegue de agentes especializados impulsados por LLM —desde analistas fundamentales, especialistas en sentimiento de mercado y analistas técnicos, hasta traders y equipos de gestión de riesgos—, la plataforma evalúa de forma colaborativa las condiciones del mercado y respalda la toma de decisiones de trading. Además, estos agentes mantienen debates dinámicos para identificar la estrategia óptima.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> El marco TradingAgents está diseñado exclusivamente con fines de investigación. El rendimiento en trading puede variar según numerosos factores, incluidos los modelos de lenguaje base elegidos, el parámetro de temperatura, el período de trading, la calidad de los datos y otras incertidumbres. [Este marco no constituye asesoramiento financiero, de inversión ni de trading.](https://tauric.ai/disclaimer/)

Nuestro marco descompone tareas complejas de trading en roles especializados, garantizando que el sistema realice el análisis de mercado y la toma de decisiones de forma sólida y escalable.

### Equipo de analistas
- Analista fundamental: Evalúa la situación financiera y las métricas de desempeño de las empresas para identificar el valor intrínseco y los riesgos potenciales.
- Analista de sentimiento: Analiza redes sociales y el sentimiento público mediante algoritmos de puntuación de sentimiento para captar el ánimo del mercado a corto plazo.
- Analista de noticias: Supervisa noticias globales e indicadores macroeconómicos para interpretar el impacto de los eventos en las condiciones del mercado.
- Analista técnico: Utiliza indicadores técnicos (como MACD y RSI) para detectar patrones de trading y predecir movimientos de precios.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipo de investigadores
- Integrado por investigadores alcistas y bajistas que evalúan críticamente las conclusiones aportadas por el equipo de analistas. Mediante un debate estructurado, equilibran las ganancias potenciales frente a los riesgos inherentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente trader
- Sintetiza los informes de analistas e investigadores para tomar decisiones de trading fundamentadas. A partir de una visión integral del mercado, determina el momento y el tamaño de las operaciones.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestión de riesgos y gestor de cartera
- Supervisa continuamente el riesgo de la cartera evaluando la volatilidad del mercado, la liquidez y otros factores de riesgo. El equipo de gestión de riesgos evalúa y ajusta las estrategias de trading, y envía un informe de evaluación al gestor de cartera para la decisión final.
- El gestor de cartera aprueba o rechaza las propuestas de trading. Una vez aprobadas, las órdenes se envían al mercado simulado y se ejecutan.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalación y CLI

### Instalación

Clona el repositorio de TradingAgents:
```bash
git clone https://github.com/jeff1121/TradingAgents.git
cd TradingAgents
```

Crea un entorno virtual con tu gestor de entornos preferido e instala el paquete:

**Recomendado: usar uv (más rápido)**
```bash
pip install uv                 # 若尚未安裝 uv
uv sync                        # 自動建立 .venv 並從 uv.lock 還原所有依賴
```

**O usar conda**
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
pip install .
```

### APIs necesarias

TradingAgents admite múltiples proveedores de LLM. Configura las claves API del proveedor que elijas:

```bash
export OPENAI_API_KEY=...          # OpenAI (GPT)
export GOOGLE_API_KEY=...          # Google (Gemini)
export ANTHROPIC_API_KEY=...       # Anthropic (Claude)
export XAI_API_KEY=...             # xAI (Grok)
export OPENROUTER_API_KEY=...      # OpenRouter
export ALPHA_VANTAGE_API_KEY=...   # Alpha Vantage
```

Para usar un modelo local, establece `llm_provider` en `"ollama"` en la configuración para utilizar Ollama.

También puedes copiar `.env.example` a `.env` e introducir tus claves:
```bash
cp .env.example .env
```

### Uso de la CLI

Inicia la CLI interactiva:
```bash
tradingagents          # 已安裝的指令
python -m cli.main     # 替代方式：直接從原始碼執行
```
Verás una pantalla donde podrás seleccionar el ticker bursátil, la fecha de análisis, el proveedor de LLM, la profundidad de investigación y más.

<p align="center">
  <img src="assets/cli/cli_init.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

La interfaz muestra resultados cargados en tiempo real para que puedas seguir el progreso de ejecución de los agentes.

<p align="center">
  <img src="assets/cli/cli_news.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

<p align="center">
  <img src="assets/cli/cli_transaction.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

## Paquete TradingAgents

### Detalles de implementación

Construimos TradingAgents con LangGraph para garantizar flexibilidad y modularidad. El marco admite múltiples proveedores de LLM: OpenAI, Google, Anthropic, xAI, OpenRouter y Ollama.

### Uso en Python

Para usar TradingAgents en tu código, puedes importar el módulo `tradingagents` e inicializar un objeto `TradingAgentsGraph()`. La función `.propagate()` devolverá el resultado de la decisión. Puedes ejecutar `main.py`; a continuación tienes un ejemplo sencillo:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

También puedes ajustar la configuración predeterminada para personalizar la selección de LLM, el número de rondas de debate y más.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

config = DEFAULT_CONFIG.copy()
config["llm_provider"] = "openai"        # openai, google, anthropic, xai, openrouter, ollama
config["deep_think_llm"] = "gpt-5.2"     # Model for complex reasoning
config["quick_think_llm"] = "gpt-5-mini" # Model for quick tasks
config["max_debate_rounds"] = 2

ta = TradingAgentsGraph(debug=True, config=config)
_, decision = ta.propagate("NVDA", "2026-01-15")
print(decision)
```

Consulta todas las opciones de configuración en `tradingagents/default_config.py`.

## Contribuir

¡Agradecemos las contribuciones de la comunidad! Ya sea corrigiendo errores, mejorando la documentación o proponiendo nuevas funciones, tu participación hace que este proyecto sea mejor. Si te interesa esta línea de investigación, te invitamos a unirte a nuestra comunidad abierta de investigación en IA financiera [Tauric Research](https://tauric.ai/).

## Cita

Si *TradingAgents* te resulta útil, por favor cita nuestra investigación :)

```
@misc{xiao2025tradingagentsmultiagentsllmfinancial,
      title={TradingAgents: Multi-Agents LLM Financial Trading Framework}, 
      author={Yijia Xiao and Edward Sun and Di Luo and Wei Wang},
      year={2025},
      eprint={2412.20138},
      archivePrefix={arXiv},
      primaryClass={q-fin.TR},
      url={https://arxiv.org/abs/2412.20138}, 
}
```
