<p align="center">
  <a href="https://tauric.ai/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/tauric-logo-dark.svg">
      <img src="assets/tauric-logo.svg" alt="Tauric Research" width="60%">
    </picture>
  </a>
</p>

<p align="center">
  <a href="https://arxiv.org/abs/2412.20138"><img alt="arXiv" src="https://img.shields.io/badge/arXiv-2412.20138-B31B1B?logo=arxiv"/></a>
  <a href="https://x.com/TauricResearch"><img alt="X" src="https://img.shields.io/badge/X-TauricResearch-white?logo=x&amp;logoColor=white"/></a>
  <a href="https://github.com/TauricResearch/"><img alt="GitHub" src="https://img.shields.io/badge/GitHub-TauricResearch-14C290?logo=github&amp;logoColor=white"/></a>
  <a href="https://www.youtube.com/@TauricResearch"><img alt="YouTube" src="https://img.shields.io/badge/YouTube-TauricResearch-FF0000?logo=youtube&amp;logoColor=white"/></a>
  <a href="https://tauric.ai/"><img alt="Website" src="https://img.shields.io/badge/Website-tauric.ai-14C290?logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9IjIiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjEwIi8+PHBhdGggZD0iTTIgMTJoMjBNMTIgMmExNSAxNSAwIDAgMSAwIDIwTTEyIDJhMTUgMTUgMCAwIDAgMCAyMCIvPjwvc3ZnPg=="/></a>
</p>

<p align="center">
  <a href="https://tauric.ai/"><img alt="TradingAgents Repositorio n.º 1 del día" src="https://trendshift.io/api/badge/repositories/16192" width="250" height="55"/></a>
</p>

<p align="center">
  <a href="https://tauricresearch.github.io/TradingAgents/">English</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/de/">Deutsch</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/es/">Español</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/fr/">français</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ja/">日本語</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ko/">한국어</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/pt/">Português</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/ru/">Русский</a> |
  <a href="https://tauricresearch.github.io/TradingAgents/zh/">中文</a>
</p>

<h1 align="center">TradingAgents: Hacia la investigación financiera agéntica</h1>

<p align="center">
  <img src="assets/demo.gif" alt="TradingAgents investigando una pregunta en la terminal" width="100%">
</p>

## Inicio rápido

**1. Obtén una clave de API**

- Regístrate en [Tauric Research](https://tauric.ai/signup).
- Crea tu [Tauric API key](https://tauric.ai/settings/api-keys).

**2. Instalación**

```bash
curl -fsSL https://tauric.ai/tradingagents/install.sh | sh
```

O con npm: `npm i -g @tauric/tradingagents`

**3. Ejecución**

```bash
tradingagents
```

¡Comienza tu investigación financiera agéntica con Tauric!

## Modelos

| Proveedor                                       | Requisitos                                 |
| ----------------------------------------------- | ------------------------------------------ |
| Tauric AI                                       | [Tauric API key](https://tauric.ai/signup) |
| OpenAI, Anthropic, Google, DeepSeek, OpenRouter | su clave de API                            |
| Modelos autoalojados (vLLM, Ollama)             | su dirección y modelo                      |
| Suscripciones de IA (ChatGPT)                   | `tradingagents login chatgpt`              |

Con otro proveedor, `/login` añade una clave de API de Tauric para acceder a presentaciones regulatorias, estados financieros y noticias. Consulta [docs/models.md](docs/models.md).

## Uso

Escribe una pregunta y pulsa Enter. Cada cifra de la respuesta incluye su fuente y al final aparece una lista numerada de referencias.

| Comando   | Acción                                                               |
| --------- | -------------------------------------------------------------------- |
| `/`       | Abrir los comandos                                                   |
| `/model`  | Elegir el modelo y el nivel de razonamiento                          |
| `/resume` | Reanudar una sesión anterior                                         |
| `/export` | Guardar la última respuesta como informe PDF o la sesión en Markdown |
| `/copy`   | Copiar la última respuesta                                           |
| `/help`   | Listar todos los comandos y atajos                                   |

Shift+Tab cambia al modo de planificación, en el que el agente propone primero un plan de investigación.

## Arquitectura

<p align="center">
  <img src="assets/taxonomy.svg" alt="Qué puede invocar TradingAgents: las herramientas del agente principal, sus herramientas de datos y cálculo, sus agentes y sus skills" width="100%">
</p>

## Agentes y skills

El agente principal planifica la investigación, consulta lo que la pregunta necesita con sus herramientas de datos y procesa los números con sus herramientas de cálculo. Para profundizar, delega en agentes especializados, cada uno en su propio contexto:

| Agente                   | Cobertura                                                                           |
| ------------------------ | ----------------------------------------------------------------------------------- |
| Investigación bursátil   | estados financieros, informes regulatorios, estimaciones, valoración, accionariado y noticias de una empresa |
| Estrategia macro         | crecimiento, inflación, tipos de interés y curva de rendimientos, crédito, sectores y movimientos entre activos |
| Investigación cuantitativa | retornos, volatilidad, caídas máximas (drawdowns), correlación y beta, indicadores técnicos |
| Análisis de riesgo       | qué podría provocar pérdidas en una posición y qué señales lo advertirían a tiempo  |

Para un tipo de investigación conocido sigue un skill:

| Área       | Skills                                                                                   |
| ---------- | ---------------------------------------------------------------------------------------- |
| Empresas   | resumen de empresa, previa y revisión de resultados, revisión de informes, análisis completo |
| Valoración | DCF, valoración relativa, análisis de escenarios                                         |
| Mercados   | perspectiva macro, resumen de mercado, comparación de rendimiento, revisión sectorial, análisis técnico |
| Riesgo     | revisión de cartera, evaluación de riesgos, revisión de tesis                            |

Puedes añadir tus propios agentes y skills como archivos Markdown ([docs/usage.md](docs/usage.md)). TradingAgents investiga y responde; no ejecuta operaciones.

## Documentación

- [Instalación](docs/install.md): el instalador, npm, archivos de lanzamiento y actualizaciones.
- [Uso](docs/usage.md): terminal, preguntas puntuales, sesiones, agentes y skills, fuentes, sincronización y límites.
- [Modelos](docs/models.md): proveedores, claves, razonamiento y servidores compatibles con OpenAI.
- [Configuración](docs/configuration.md): archivos y variables de entorno.

Para reportar un problema o abrir un pull request, consulta [CONTRIBUTING.md](CONTRIBUTING.md); para informar de un problema de seguridad, [SECURITY.md](SECURITY.md).

## Cita

```bibtex
@article{xiao2024tradingagents,
  title={TradingAgents: Multi-agents LLM financial trading framework},
  author={Xiao, Yijia and Sun, Edward and Luo, Di and Wang, Wei},
  journal={arXiv preprint arXiv:2412.20138},
  year={2024}
}
```

## Licencia

Apache-2.0. Consulta [LICENSE](LICENSE).
