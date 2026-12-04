<p align="center">
  <img src="assets/TauricResearch.png" style="width: 60%; height: auto;">
</p>

<div align="center" style="line-height: 1;">
  <a href="https://arxiv.org/abs/2412.20138" target="_blank"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://discord.com/invite/hk9PGKShPK" target="_blank"><img alt="Discord" src="https://img.shields.io/badge/Discord-TradingResearch-7289da?logo=discord&logoColor=white&color=7289da"/></a>
  <a href="./assets/wechat.png" target="_blank"><img alt="WeChat" src="https://img.shields.io/badge/WeChat-TauricResearch-brightgreen?logo=wechat&logoColor=white"/></a>
  <a href="https://x.com/TauricResearch" target="_blank"><img alt="X Follow" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&logoColor=white"/></a>
  <br>
  <a href="https://github.com/TauricResearch/" target="_blank"><img alt="Community" src="https://img.shields.io/badge/Join_GitHub_Community-TauricResearch-14C290?logo=discourse"/></a>
</div>

<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=de">Deutsch</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=es">Español</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=fr">français</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ja">日本語</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ko">한국어</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=pt">Português</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=ru">Русский</a> | 
  <a href="https://www.readme-i18n.com/devtrack/TradingAgents?lang=zh">中文</a>
</div>

---

# TradingAgents: Framework multiagente de trading financiero con LLM

> 🎉 ¡**TradingAgents** ha sido lanzado oficialmente! Hemos recibido numerosas consultas sobre el trabajo y queremos expresar nuestro agradecimiento por el entusiasmo de nuestra comunidad.
>
> Por ello, decidimos liberar completamente el código fuente del framework. ¡Esperamos construir proyectos de gran impacto junto con ustedes!

<div align="center">
<a href="https://www.star-history.com/#devtrack/TradingAgents&Date">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date&theme=dark" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" />
   <img alt="TradingAgents Star History" src="https://api.star-history.com/svg?repos=devtrack/TradingAgents&type=Date" style="width: 80%; height: auto;" />
 </picture>
</a>
</div>

<div align="center">

🚀 [TradingAgents](#framework-tradingagents) | ⚡ [Instalación y CLI](#instalacion-y-cli) | 🎬 [Demo](https://www.youtube.com/watch?v=90gr5lwjIho) | 📦 [Uso del paquete](#paquete-tradingagents) | 🤝 [Contribuciones](#contribuciones) | 📄 [Cita](#cita)

</div>

## Framework TradingAgents

TradingAgents es un framework de trading multiagente que refleja la dinámica de las firmas de trading del mundo real. Al desplegar agentes especializados impulsados por LLM —desde analistas fundamentales, expertos en sentimiento y analistas técnicos, hasta operadores y un equipo de gestión de riesgos—, la plataforma evalúa de forma colaborativa las condiciones del mercado y fundamenta las decisiones de trading. Además, estos agentes participan en debates dinámicos para identificar la estrategia óptima.

<p align="center">
  <img src="assets/schema.png" style="width: 100%; height: auto;">
</p>

> El framework TradingAgents está diseñado con fines de investigación. El rendimiento del trading puede variar según muchos factores, incluidos los modelos de lenguaje base elegidos, la temperatura del modelo, los períodos de trading, la calidad de los datos y otros factores no deterministas. [No está destinado a ser asesoramiento financiero, de inversión ni de trading.](https://tauric.ai/disclaimer/)

Nuestro framework descompone tareas complejas de trading en roles especializados. Esto garantiza que el sistema logre un enfoque sólido y escalable para el análisis de mercado y la toma de decisiones.

### Equipo de Analistas
- Analista Fundamental: Evalúa las finanzas y las métricas de rendimiento de la empresa, identificando valores intrínsecos y posibles señales de alerta.
- Analista de Sentimiento: Analiza las redes sociales y el sentimiento público mediante algoritmos de puntuación de sentimiento para medir el ánimo del mercado a corto plazo.
- Analista de Noticias: Supervisa noticias globales e indicadores macroeconómicos, interpretando el impacto de los eventos en las condiciones del mercado.
- Analista Técnico: Utiliza indicadores técnicos (como MACD y RSI) para detectar patrones de trading y pronosticar movimientos de precios.

<p align="center">
  <img src="assets/analyst.png" width="100%" style="display: inline-block; margin: 0 2%;">
</p>

### Equipo de Investigación
- Integrado por investigadores tanto alcistas como bajistas que evalúan críticamente los hallazgos proporcionados por el Equipo de Analistas. Mediante debates estructurados, equilibran las ganancias potenciales frente a los riesgos inherentes.

<p align="center">
  <img src="assets/researcher.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Agente Trader
- Integra los informes de los analistas e investigadores para tomar decisiones de trading fundamentadas. Determina el momento y la magnitud de las operaciones basándose en un análisis integral del mercado.

<p align="center">
  <img src="assets/trader.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

### Gestión de Riesgos y Gestor de Portafolio
- Evalúa continuamente el riesgo del portafolio analizando la volatilidad del mercado, la liquidez y otros factores de riesgo. El equipo de gestión de riesgos evalúa y ajusta las estrategias de trading, entregando informes de evaluación al Gestor de Portafolio para la decisión final.
- El Gestor de Portafolio aprueba o rechaza la propuesta de transacción. Si se aprueba, la orden se envía al exchange simulado y se ejecuta.

<p align="center">
  <img src="assets/risk.png" width="70%" style="display: inline-block; margin: 0 2%;">
</p>

## Instalación y CLI

### Instalación

Clona TradingAgents:
```bash
git clone https://github.com/devtrack/TradingAgents.git
cd TradingAgents
```

Crea un entorno virtual con tu gestor de entornos favorito:
```bash
conda create -n tradingagents python=3.13
conda activate tradingagents
```

Instala las dependencias:
```bash
pip install -r requirements.txt
```

### APIs requeridas
También necesitarás la API de FMP para datos financieros. Todo nuestro código está implementado utilizando el nivel gratuito.
Para acceder a los LLM, conéctate con tu **cuenta de OpenAI mediante el flujo de inicio de sesión** (ver más abajo) en lugar de proporcionar una clave `OPENAI_API_KEY`.
```powershell
set FMP_API_KEY=YOUR_FMP_API_KEY
```

Por defecto, el framework utiliza FMP para todos los datos financieros. Si prefieres usar Finnhub en su lugar, establece `financial_data_provider` en `finnhub` en tu configuración de ejecución.


### Autenticación y descubrimiento de modelos

Para utilizar la CLI, inicia sesión en el backend de autenticación (OAuth por código de dispositivo).

- **Requisitos previos**: Disponer de una cuenta autorizada en la API objetivo. Las URL y credenciales por defecto pueden personalizarse mediante las variables de entorno `TRADINGAGENTS_AUTH_BASE_URL`, `TRADINGAGENTS_CLIENT_ID` y `TRADINGAGENTS_SCOPE`.
- **Inicio de sesión**: Ejecuta `python -m cli.main login` (o `tradingagents login` si está instalado como paquete). El comando muestra la URL de verificación y abre el navegador (desactívalo con `--open-browser False`).
- **Almacenamiento de tokens**: El cliente guarda primero los tokens en el **keyring del sistema**. Si el keyring no está disponible, se almacenan en `~/.tradingagents/auth_tokens.json` con permisos restringidos (`0600`).
- **Listar/elegir un modelo**: Después de iniciar sesión, ejecuta `python -m cli.main models list` para obtener el catálogo (`models list`). La tabla muestra los proveedores, los modelos disponibles y sus capacidades para ayudarte a seleccionar los modelos a usar en tus configuraciones.

#### Lista de verificación de prueba rápida

1. **Inicializar el entorno**
   - Crea y activa un entorno virtual (`conda` o `venv`) e instala las dependencias: `pip install -r requirements.txt`.
   - Exporta la clave `FMP_API_KEY` (o configura `financial_data_provider=finnhub`). El acceso a LLM se realiza mediante **tu cuenta de OpenAI conectada** con `python -m cli.main login`, sin clave `OPENAI_API_KEY`.

2. **Probar la autenticación por código de dispositivo**
   - Ejecuta `python -m cli.main login --open-browser False` para mostrar la URL y el código de verificación.
   - Introduce el código en el navegador para autorizar la aplicación y luego verifica que el token se haya guardado correctamente (keyring o `~/.tradingagents/auth_tokens.json`).

3. **Verificar el descubrimiento de modelos**
   - Ejecuta `python -m cli.main models list` para mostrar los proveedores, modelos y capacidades accesibles con tu sesión.
   - Opcional: usa `python -m cli.main models list --provider openai` para filtrar si hay varios backends configurados.

4. **Prueba de extremo a extremo mediante la CLI**
   - Ejecuta `python -m cli.main` y sigue la interfaz interactiva (selección del ticker, fecha, modelos obtenidos en el paso anterior, profundidad de investigación, etc.).
   - Verifica que las llamadas a LLM utilicen la sesión de autenticación (sin solicitud explícita de clave API si el inicio de sesión es válido).

5. **Pruebas automatizadas (opcional)**
   - Ejecuta `pytest -q` para lanzar la suite de pruebas unitarias y de integración. Puedes simular las llamadas de red mediante las variables de entorno previstas en las pruebas si es necesario.


### Uso de la CLI

También puedes probar la CLI directamente ejecutando:
```bash
python -m cli.main
```
Verás una pantalla donde puedes seleccionar los tickers deseados, la fecha, los LLM, la profundidad de investigación, etc.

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

## Paquete TradingAgents

### Detalles de implementación

Construimos TradingAgents con LangGraph para garantizar flexibilidad y modularidad. Utilizamos `o1-preview` y `gpt-4o` como nuestros LLM de pensamiento profundo y pensamiento rápido para nuestros experimentos. Sin embargo, para fines de prueba, recomendamos usar `o4-mini` y `gpt-4.1-mini` para ahorrar costos, ya que nuestro framework realiza **muchas** llamadas a la API.

### Uso en Python

Para usar TradingAgents dentro de tu código, puedes importar el módulo `tradingagents` e inicializar un objeto `TradingAgentsGraph()`. La función `.propagate()` devolverá una decisión. Puedes ejecutar `main.py`; aquí tienes también un ejemplo rápido:

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

ta = TradingAgentsGraph(debug=True, config=DEFAULT_CONFIG.copy())

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

También puedes ajustar la configuración predeterminada para establecer tu propia selección de LLM, rondas de debate, etc.

```python
from tradingagents.graph.trading_graph import TradingAgentsGraph
from tradingagents.default_config import DEFAULT_CONFIG

# Create a custom config
config = DEFAULT_CONFIG.copy()
config["deep_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["quick_think_llm"] = "gpt-4.1-nano"  # Use a different model
config["max_debate_rounds"] = 1  # Increase debate rounds
config["online_tools"] = True # Use online tools or cached data

# Initialize with custom config
ta = TradingAgentsGraph(debug=True, config=config)

# forward propagate
_, decision = ta.propagate("NVDA", "2024-05-10")
print(decision)
```

> Para `online_tools`, recomendamos habilitarlos para experimentar, ya que proporcionan acceso a datos en tiempo real. Las herramientas sin conexión de los agentes se basan en datos en caché de nuestra **Tauric TradingDB**, un conjunto de datos curado que usamos para backtesting. Actualmente estamos perfeccionando este conjunto de datos y planeamos lanzarlo pronto junto con nuestros próximos proyectos. ¡Mantente atento!

Puedes ver la lista completa de configuraciones en `tradingagents/default_config.py`.

## Contribuciones

¡Damos la bienvenida a las contribuciones de la comunidad! Ya sea corrigiendo un error, mejorando la documentación o sugiriendo una nueva función, tu aporte ayuda a mejorar este proyecto. Si te interesa esta línea de investigación, considera unirte a nuestra comunidad de investigación de código abierto en IA financiera [Tauric Research](https://tauric.ai/).

### Ejecutar pruebas

Después de instalar las dependencias del paquete, puedes ejecutar las pruebas unitarias con:

```bash
pip install pytest
pytest
```

## Cita

Por favor, referencia nuestro trabajo si encuentras que *TradingAgents* te resulta útil :)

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
