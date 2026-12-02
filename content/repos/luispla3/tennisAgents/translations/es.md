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

# TennisAgents: Framework de apuestas con LLM multiagente 

## Framework TennisAgents

TennisAgents es un framework de apuestas multiagente que refleja la dinámica de los equipos profesionales de análisis deportivo. Al desplegar agentes especializados impulsados por LLM —desde analistas de rendimiento de jugadores, expertos meteorológicos, especialistas en cuotas y analistas de noticias hasta debatientes de gestión de riesgos—, la plataforma evalúa de forma colaborativa las condiciones del partido e informa las decisiones de apuesta. Además, estos agentes participan en debates dinámicos para identificar la estrategia de apuesta óptima.

<p align="center">
  <img src="assets/TennisAgents.jpg" style="width: 100%; height: auto;">
</p>

> El framework TennisAgents está diseñado con fines de investigación. El rendimiento en las apuestas puede variar según muchos factores, incluidos los modelos de lenguaje base elegidos, la temperatura del modelo, los períodos de análisis, la calidad de los datos y otros factores no deterministas. [No pretende ser asesoramiento financiero, de inversión ni de apuestas.]

Nuestro framework descompone el análisis complejo de partidos de tenis en roles especializados. Esto garantiza que el sistema logre un enfoque sólido y escalable para el análisis de partidos y la toma de decisiones de apuestas.

### Equipo de analistas
- **Analista de jugadores (Players Analyst)**: Evalúa estadísticas de los jugadores, historiales de enfrentamientos directos, estado de forma actual y emparejamientos de estilos de juego para valorar ventajas competitivas.
- **Analista de noticias (News Analyst)**: Supervisa noticias de tenis, partes de lesiones y anuncios de jugadores para estimar el posible impacto en los resultados del partido.
- **Analista de cuotas (Odds Analyst)**: Analiza los movimientos del mercado de apuestas, oportunidades de valor y el sentimiento del mercado para identificar posiciones de apuesta rentables.
- **Analista de torneos (Tournament Analyst)**: Evalúa factores específicos del torneo como tipo de superficie, altitud, premios económicos y patrones históricos de rendimiento.
- **Analista meteorológico (Weather Analyst)**: Evalúa las condiciones climáticas, la interacción con la superficie de la pista y su impacto en distintos estilos de juego.
- **Analista de redes sociales (Social Media Analyst)**: Analiza el sentimiento en redes sociales, la participación de los aficionados y la percepción pública para medir factores de impulso y confianza.

### Equipo de gestión de riesgos
- **Debatiente conservador (Conservative Debator)**: Aboga por enfoques de apuesta prudentes, priorizando la preservación del capital y los resultados de alta probabilidad.
- **Debatiente agresivo (Aggressive Debator)**: Impulsa oportunidades de apuesta de mayor riesgo y mayor recompensa cuando el análisis respalda jugadas de alta convicción.
- **Debatiente de cuotas (Odds Debator)**: Se centra en cálculos matemáticos de valor esperado y métricas de rentabilidad a largo plazo.
- **Debatiente neutral (Neutral Debator)**: Aporta perspectivas equilibradas y media entre los distintos enfoques de riesgo para encontrar estrategias óptimas.

### Agente gestor (Manager Agent)
- Sintetiza los informes de todos los analistas y debatientes de gestión de riesgos para tomar las decisiones finales de apuesta. Determina el importe, el tipo y el momento de la apuesta basándose en un análisis integral del partido y una evaluación del riesgo.

## Instalación y CLI

### Instalación

Clona TennisAgents:
```bash
git clone https://github.com/luispla3/tennisAgents.git
cd tennisAgents
```

Crea un entorno virtual:
```bash
conda create -n TennisAgents python=3.13

conda activate TennisAgents
```

Instala las dependencias:
```bash
pip install -r requirements.txt
```

### APIs necesarias

Necesitarás la API de OpenAI para todos los agentes:
```bash
# On Linux
export OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
# On Windows
set OPENAI_API_KEY=$YOUR_OPENAI_API_KEY
```

O crea un archivo:
```
.env
```

### Uso de la CLI

Puedes probar la CLI directamente ejecutando:
```bash
python -m cli.main
```

La CLI te guiará para seleccionar:
- Jugadores del partido
- Nombre del torneo
- Fecha del partido

## Paquete TennisAgents

### Detalles de implementación

Construimos TennisAgents con una arquitectura modular para garantizar flexibilidad y escalabilidad. El framework utiliza modelos LLM avanzados para los procesos de análisis y toma de decisiones.

### Uso en Python

Para usar TennisAgents en tu código:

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

También puedes personalizar la configuración:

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

## Vista previa

<p align="center">
  <img src="assets/preview.png" style="width: 100%; height: auto;">
</p>

## Contribuir

¡Damos la bienvenida a las contribuciones de la comunidad del tenis y la IA! Ya sea mejorando algoritmos de análisis, añadiendo nuevas fuentes de datos o perfeccionando el sistema de gestión de riesgos, tu aportación ayuda a mejorar este proyecto.
