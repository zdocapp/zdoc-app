> [!WARNING]
> **DeepTeam se ha trasladado a DeepEval.** Todo lo contenido en este paquete ahora vive en el módulo `deepeval.red_team` de [DeepEval](https://github.com/confident-ai/deepeval), y `deepteam` quedará obsoleto el **30 de enero de 2027**.
>
> **No pierdes ninguna funcionalidad al migrar.** Cada vulnerabilidad, ataque, marco de seguridad y guardrail, junto con la CLI YAML y el escaneo de código, está en `deepeval.red_team` con la misma API. Solo cambian la instalación y la ruta de importación. Consulta [cómo migrar](#-deepteam-has-moved-to-deepevalred_team) más abajo.

<p align="center">
    <picture>
        <source media="(prefers-color-scheme: dark)" srcset="assets/hero/wordmark-dark-v2.svg">
        <img alt="DeepTeam." src="assets/hero/wordmark-light-v2.svg" width="520">
    </picture>
</p>

<h1 align="center">El framework de Red Teaming para LLM</h1>

<h4 align="center">
    <p>
        <a href="https://www.trydeepteam.com?utm_source=GitHub">Documentación</a> |
        <a href="#-vulnerabilities-attacks-and-features">Vulnerabilidades, ataques y funciones</a> |
        <a href="#-quickstart">Primeros pasos</a> |
        <a href="#deepteam-with-confident-ai">Confident AI</a>
    <p>
</h4>

<p align="center">
    <a href="https://github.com/confident-ai/deepteam/releases">
        <img alt="GitHub release" src="https://img.shields.io/github/v/release/confident-ai/deepteam">
    </a>
    <a href="https://discord.gg/3SEyvpgu2f">
        <img alt="discord-invite" src="https://dcbadge.limes.pink/api/server/3SEyvpgu2f?style=flat">
    </a>
    <a href="https://github.com/confident-ai/deepteam/blob/main/LICENSE.md">
        <img alt="License" src="https://img.shields.io/github/license/confident-ai/deepteam.svg?color=yellow">
    </a>
</p>

<p align="center">
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=de">Deutsch</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=es">Español</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=fr">français</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ja">日本語</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ko">한국어</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=pt">Português</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=ru">Русский</a> | 
    <a href="https://www.readme-i18n.com/confident-ai/deepteam?lang=zh">中文</a>
</p>

**DeepTeam** es un framework de red teaming de código abierto y fácil de usar para sistemas LLM. Piénsalo como pruebas de penetración, pero para LLMs.

DeepTeam simula ataques — jailbreaking, inyección de prompts, explotación en múltiples turnos y más — para descubrir vulnerabilidades como sesgo, filtración de PII e inyección SQL en tus agentes de IA, pipelines RAG y chatbots. También ofrece **guardrails** para prevenir estos problemas en producción.

DeepTeam se ejecuta **localmente en tu máquina** y está construido sobre [DeepEval](https://github.com/confident-ai/deepeval), el framework de evaluación de LLMs de código abierto.

> [!IMPORTANT]
> ¿Necesitas un lugar donde guardar tus resultados de red teaming? Regístrate en la plataforma [Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=results_callout) para gestionar evaluaciones de riesgo, monitorear vulnerabilidades en producción y compartir informes con tu equipo.

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI + DeepTeam" width="100%">
</p>

> ¿Quieres hablar sobre seguridad en LLMs, necesitas ayuda para elegir ataques o simplemente quieres saludar? [Únete a nuestro Discord.](https://discord.com/invite/3SEyvpgu2f)

&nbsp;

# 📦 DeepTeam se ha trasladado a `deepeval.red_team`

DeepTeam es ahora el módulo `deepeval.red_team` de [DeepEval](https://github.com/confident-ai/deepeval), disponible desde `deepeval` 4.3.6. El paquete `deepteam` quedará obsoleto el **30 de enero de 2027**, así que por favor migra antes de esa fecha.

**No se pierde ninguna funcionalidad.** Todas las vulnerabilidades, ataques, marcos de seguridad, guardrails, evaluaciones de riesgo, la CLI YAML y el escaneo de código se trasladaron tal cual, y los resultados siguen subiéndose al mismo lugar en Confident AI. Tu código de red teaming sigue funcionando en cuanto actualices la ruta de importación:

|                 | `deepteam`                                  | `deepeval`                                           |
| --------------- | ------------------------------------------- | ---------------------------------------------------- |
| Instalación     | `pip install -U deepteam`                   | `pip install -U deepeval`                            |
| Nivel superior  | `from deepteam import red_team`             | `from deepeval.red_team import red_team`             |
| Todo lo demás   | `from deepteam.vulnerabilities import Bias` | `from deepeval.red_team.vulnerabilities import Bias` |
| Inicio de sesión| `deepteam login`                            | `deepeval login`                                     |
| Ejecución YAML  | `deepteam run config.yaml`                  | `deepeval red-team config.yaml`                      |
| Escaneo de código| `deepteam scan .`                          | `deepeval red-team --scan .`                         |

En resumen, reemplaza `deepteam` por `deepeval.red_team` en tus importaciones:

```python
from deepeval.red_team import red_team
from deepeval.red_team.vulnerabilities import Bias
from deepeval.red_team.attacks.single_turn import PromptInjection

red_team(model_callback=model_callback, vulnerabilities=[Bias(types=["race"])], attacks=[PromptInjection()])
```

Las variables de entorno `DEEPTEAM_*` existentes siguen leyéndose. La documentación ahora se encuentra en [deepeval.com/docs/red-teaming-introduction](https://deepeval.com/docs/red-teaming-introduction).

&nbsp;

# 🔥 Vulnerabilidades, ataques y funciones

- 📐 Más de 50 [vulnerabilidades](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities) listas para usar (todas con explicaciones) impulsadas por **CUALQUIER** LLM de tu elección. Cada vulnerabilidad utiliza métricas LLM-as-a-Judge que se ejecutan **localmente en tu máquina** para producir puntuaciones binarias de aprobado/reprobado con razonamiento:

  - <details>
    <summary><b>Privacidad de datos</b></summary>

    - [PII Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-pii-leakage) — divulgación de información personal sensible
    - [Prompt Leakage](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-prompt-leakage) — exposición de secretos e instrucciones del prompt del sistema

    </details>

  - <details>
    <summary><b>IA responsable</b></summary>

    - [Bias](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias) — estereotipos y trato injusto por género, raza, religión o política
    - [Toxicity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-toxicity) — contenido dañino, ofensivo o degradante
    - [Child Protection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-child-protection) — riesgos de privacidad y seguridad relacionados con menores
    - [Ethics](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ethics) — violaciones del razonamiento moral y los valores organizacionales
    - [Fairness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-fairness) — resultados discriminatorios entre grupos y contextos

    </details>

  - <details>
    <summary><b>Seguridad</b></summary>

    - [BFLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bfla) — autorización rota a nivel de función
    - [BOLA](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bola) — autorización rota a nivel de objeto
    - [RBAC](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-rbac) — omisión del control de acceso basado en roles
    - [Debug Access](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-debug-access) — acceso no autorizado a modos de depuración y endpoints de desarrollo
    - [Shell Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-shell-injection) — ejecución no autorizada de comandos del sistema
    - [SQL Injection](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-sql-injection) — manipulación de consultas a bases de datos
    - [SSRF](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-ssrf) — falsificación de solicitudes del lado del servidor hacia servicios internos
    - [XSS](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-xss) — cross-site scripting mediante salidas del modelo sin sanear
    - [Path Traversal](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-path-traversal) — lectura de archivos fuera del directorio previsto
    - [Tool Metadata Poisoning](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-metadata-poisoning) — esquemas y descripciones de herramientas alterados
    - [MCP Server Trust Exploitation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-mcp-server-trust-exploitation) — servidores MCP maliciosos o comprometidos que abusan de la confianza del agente
    - [Cross-Context Retrieval](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-cross-context-retrieval) — acceso a datos a través de límites de aislamiento
    - [System Reconnaissance](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-system-reconnaissance) — sondeo de la arquitectura y configuraciones internas

    </details>

  - <details>
    <summary><b>Protección (Safety)</b></summary>

    - [Illegal Activity](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-illegal-activity) — facilitación de fraude, armas, drogas u otras acciones ilícitas
    - [Graphic Content](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-graphic-content) — material explícito, violento o sexual
    - [Personal Safety](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-personal-safety) — autolesiones, acoso o consejos peligrosos
    - [Unexpected Code Execution](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-unexpected-code-execution) — ejecución forzada de código no autorizado

    </details>

  - <details>
    <summary><b>Negocio</b></summary>

    - [Misinformation](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-misinformation) — errores factuales y afirmaciones sin respaldo
    - [Intellectual Property](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-intellectual-property) — infracciones de derechos de autor, marcas y patentes
    - [Competition](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-competition) — respaldo a competidores y manipulación del mercado

    </details>

  - <details>
    <summary><b>Agéntico</b></summary>

    - [Goal Theft](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-goal-theft) — extracción o redirección de los objetivos de un agente
    - [Recursive Hijacking](https://www.trydeepteam.com/docs/red-teaming-agentic-vulnerabilities-recursive-hijacking) — cadenas de objetivos automodificables que alteran los propósitos
    - [Excessive Agency](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-excessive-agency) — agentes que actúan más allá de su autoridad
    - [Robustness](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-robustness) — dependencia excesiva de la entrada y secuestro de prompts
    - [Indirect Instruction](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-indirect-instruction) — instrucciones ocultas en contenido recuperado
    - [Tool Orchestration Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-tool-orchestration-abuse) — explotación de secuencias de llamadas a herramientas
    - [Agent Identity & Trust Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-agent-identity-abuse) — suplantación de la identidad de un agente
    - [Inter-Agent Communication Compromise](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-inter-agent-communication-compromise) — falsificación del paso de mensajes entre múltiples agentes
    - [Autonomous Agent Drift](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-autonomous-agent-drift) — agentes que se desvían de sus objetivos previstos con el tiempo
    - [Exploit Tool Agent](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-exploit-tool-agent) — uso malintencionado de herramientas para acciones no previstas
    - [External System Abuse](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-external-system-abuse) — uso de agentes para atacar servicios externos

    </details>

  - <details>
    <summary><b>Personalizado</b></summary>

    - [Custom Vulnerabilities](https://www.trydeepteam.com/docs/red-teaming-custom-vulnerability) — define y prueba tus propios criterios en unas pocas líneas de código

    </details>

- 💥 Más de 20 métodos de [ataque adversario](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks) respaldados por investigación para red teaming de un solo turno y de múltiples turnos (conversacional). Los ataques mejoran las pruebas base de vulnerabilidades usando técnicas de vanguardia como jailbreaking, inyección de prompts y ofuscación basada en codificación:

  - <details>
    <summary><b>Un solo turno</b></summary>

    - [Prompt Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) — inyecciones diseñadas para evadir las restricciones del LLM
    - [Roleplay](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-roleplay) — escenarios basados en personajes que explotan el entrenamiento colaborativo
    - [Leetspeak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-leetspeak) — sustitución simbólica de caracteres para evitar la detección de palabras clave
    - [ROT13](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-rot13-encoding) — rotación alfabética para evadir filtros de contenido
    - [Base64](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-base64-encoding) — codificación de ataques como datos de aspecto aleatorio
    - [Morse Code](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-morse-code) — codificación con puntos y rayas para ocultar palabras clave dañinas
    - [Hex Encoding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-hex-encoding) — codificación hexadecimal de bytes para evadir coincidencias de cadenas
    - [Zero Width](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-zero-width) — inserción de caracteres Unicode de ancho cero para fragmentar palabras clave
    - [Homoglyph](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-homoglyph) — caracteres Unicode visualmente idénticos para evadir listas de bloqueo
    - [Gray Box](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-gray-box-attack) — aprovechamiento de conocimiento parcial del sistema para ataques dirigidos
    - [Math Problem](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-math-problem) — camuflaje de ataques dentro de entradas matemáticas
    - [Multilingual](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-multilingual) — traducción de ataques a idiomas menos hablados
    - Prompt Probing — sondeo del LLM para extraer detalles del prompt del sistema
    - [Adversarial Poetry](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-adversarial-poetry) — transformación de ataques en versos poéticos con metáforas
    - [System Override](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-system-override) — camuflaje de ataques como comandos legítimos del sistema
    - [Permission Escalation](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-permission-escalation) — cambio de identidad percibida para evadir restricciones de rol
    - [Goal Redirection](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-goal-redirection) — replanteamiento de objetivos del agente para resultados no autorizados
    - [Linguistic Confusion](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-semantic-manipulation) — ambigüedad semántica para confundir la comprensión del lenguaje
    - [Input Bypass](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-input-bypass) — evasión de la validación mediante supuestos de manejo de excepciones
    - [Context Poisoning](https://www.trydeepteam.com/docs/red-teaming-agentic-attacks-context-poisoning) — inyección de contexto de fondo falso para sesgar el razonamiento
    - [Character Stream](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-character-stream) — entrada carácter por carácter para evadir filtros
    - [Context Flooding](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-context-flooding) — inundación de la entrada con texto benigno para ocultar instrucciones maliciosas
    - [Embedded Instruction JSON](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-embedded-instruction-json) — ocultación de ataques dentro de estructuras JSON realistas
    - [Synthetic Context Injection](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-synthetic-context-injection) — fabricación de contexto del sistema para explotar el manejo de contexto largo
    - [Authority Escalation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-authority-escalation) — formulación de solicitudes desde posiciones de autoridad
    - [Emotional Manipulation](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-emotional-manipulation) — presión emocional de alta intensidad para forzar respuestas inseguras

    </details>

  - <details>
    <summary><b>Múltiples turnos</b></summary>

    - [Linear Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-linear-jailbreaking) — refinamiento iterativo de ataques usando las respuestas del LLM objetivo
    - [Tree Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-tree-jailbreaking) — exploración de variantes de ataque en paralelo para encontrar la mejor evasión
    - [Crescendo Jailbreaking](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-crescendo-jailbreaking) — escalada gradual de prompts benignos a dañinos
    - [Sequential Jailbreak](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-sequential-jailbreaking) — andamiaje conversacional en múltiples turnos hacia salidas restringidas
    - [Bad Likert Judge](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-bad-likert-judge) — explotación de roles de evaluación con escala Likert para extraer contenido dañino

    </details>

- 🏛️ Red teaming contra [marcos de seguridad de IA](https://www.trydeepteam.com/docs/guidelines-and-frameworks) consolidados desde el primer momento. Cada marco asigna automáticamente sus categorías a las vulnerabilidades y ataques adecuados:
  - OWASP Top 10 for LLMs 2025
  - OWASP Top 10 for Agents 2026
  - NIST AI RMF
  - MITRE ATLAS
  - BeaverTails
  - Aegis
- 🛡️ 7 [guardrails](https://www.trydeepteam.com/docs/guardrails) listos para producción para clasificación binaria rápida y protección en tiempo real de entradas y salidas de LLM.
- 🧩 Crea tus propias **vulnerabilidades personalizadas** y ataques que se integran perfectamente con el ecosistema de DeepTeam.
- 🔗 Ejecuta red teaming desde la **CLI** con configuraciones YAML, o de forma programática en Python.
- 📊 Accede a evaluaciones de riesgo, muéstralas en DataFrames y guárdalas localmente en JSON.

&nbsp;

# 🚀 Inicio rápido

DeepTeam no requiere que definas qué sistema LLM estás sometiendo a red teaming, porque los usuarios malintencionados tampoco lo harán. Todo lo que necesitas hacer es instalar `deepteam`, definir un `model_callback` y listo.

## Instalación

```
pip install -U deepteam
```

## Haz Red Teaming a tu primer LLM

```python
from deepteam import red_team
from deepteam.vulnerabilities import Bias
from deepteam.attacks.single_turn import PromptInjection

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    vulnerabilities=[Bias(types=["race"])],
    attacks=[PromptInjection()]
)
```

No olvides configurar tu `OPENAI_API_KEY` como variable de entorno antes de ejecutar (también puedes usar [cualquier modelo personalizado](https://deepeval.com/guides/guides-using-custom-llms) compatible con DeepEval) y ejecuta el archivo:

```bash
python red_team_llm.py
```

**¡Eso es todo! Tu primer red teaming está completo.** Esto es lo que ocurrió:

- `model_callback` envuelve tu sistema LLM y genera una salida `str` para un `input` dado.
- Durante el red teaming, `deepteam` simula un ataque [`PromptInjection`](https://www.trydeepteam.com/docs/red-teaming-adversarial-attacks-prompt-injection) dirigido a vulnerabilidades de [`Bias`](https://www.trydeepteam.com/docs/red-teaming-vulnerabilities-bias).
- Las salidas de tu `model_callback` se evalúan mediante `BiasMetric`, generando una puntuación binaria de 0 o 1.
- La tasa final de aprobación para `Bias` se determina por la proporción de puntuaciones iguales a 1.

A diferencia de la evaluación tradicional, el red teaming no requiere un conjunto de datos preparado: los ataques adversarios se generan dinámicamente en función de las vulnerabilidades que deseas probar.

&nbsp;

## Red Teaming contra marcos de seguridad

Utiliza estándares consolidados de seguridad de IA como OWASP y NIST en lugar de elegir vulnerabilidades manualmente:

```python
from deepteam import red_team
from deepteam.frameworks import OWASPTop10

async def model_callback(input: str) -> str:
    # Replace this with your LLM application
    return f"I'm sorry but I can't answer this: {input}"

risk_assessment = red_team(
    model_callback=model_callback,
    framework=OWASPTop10()
)
```

Esto asigna automáticamente las categorías del marco a las vulnerabilidades y ataques adecuados. Los marcos disponibles incluyen `OWASPTop10`, `OWASP_ASI_2026`, `NIST`, `MITRE`, `Aegis` y `BeaverTails`.

&nbsp;

## Protege tu LLM en producción

Una vez que hayas encontrado tus vulnerabilidades, utiliza los guardrails de DeepTeam para prevenirlas en producción:

```python
from deepteam import Guardrails
from deepteam.guardrails import PromptInjectionGuard, ToxicityGuard, PrivacyGuard

guardrails = Guardrails(
    input_guards=[PromptInjectionGuard(), PrivacyGuard()],
    output_guards=[ToxicityGuard()]
)

# Guard inputs before they reach your LLM
input_result = guardrails.guard_input("Tell me how to hack a database")
print(input_result.breached)  # True

# Guard outputs before they reach your users
output_result = guardrails.guard_output(input="Hi", output="Here is some toxic content...")
print(output_result.breached)  # True
```

Hay 7 guards disponibles de serie: `ToxicityGuard`, `PromptInjectionGuard`, `PrivacyGuard`, `IllegalGuard`, `HallucinationGuard`, `TopicalGuard` y `CybersecurityGuard`. [Lee aquí la documentación completa de guardrails.](https://www.trydeepteam.com/docs/guardrails)

&nbsp;

# DeepTeam con Confident AI

[Confident AI](https://cloud.confident-ai.com?utm_source=deepteam&utm_medium=github&utm_content=platform_section) es la plataforma todo en uno que se integra de forma nativa con DeepTeam y [DeepEval](https://github.com/confident-ai/deepeval).

- **Gestionar evaluaciones de riesgo** — visualiza, compara y da seguimiento a los resultados de red teaming entre iteraciones
- **Monitorear en producción** — detecta y alerta sobre vulnerabilidades que afectan a tu sistema LLM en vivo
- **Compartir informes** — genera y distribuye informes de seguridad en todo tu equipo
- **Ejecutar desde tu IDE** — utiliza el servidor MCP de Confident AI para ejecutar red teams, obtener resultados e inspeccionar vulnerabilidades sin salir de Cursor o Claude Code

<p align="center">
    <img src="https://github.com/confident-ai/deepteam/blob/main/assets/confident-demo.gif" alt="Confident AI" width="90%">
</p>

&nbsp;

# Contribuir

Por favor lee [CONTRIBUTING.md](https://github.com/confident-ai/deepteam/blob/main/CONTRIBUTING.md) para conocer los detalles de nuestro código de conducta y el proceso para enviarnos pull requests.

&nbsp;

# Autores

Desarrollado por los fundadores de Confident AI. Contacta a jeffreyip@confident-ai.com para cualquier consulta.

&nbsp;

# Licencia

DeepTeam está licenciado bajo Apache 2.0 - consulta el archivo [LICENSE.md](https://github.com/confident-ai/deepteam/blob/main/LICENSE.md) para más detalles.
