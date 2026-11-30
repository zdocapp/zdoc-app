# 🚀 SpoonOS Core Developer Framework(SCDF)

<div align="center">
  <img src="logo/spoon.gif" alt="SpoonAI Logo" width="200"/>
  <p><strong>Kern-Entwicklerframework von SpoonOS —— Agentic OS für die Sentient Economy. KI-Agenten-Framework der nächsten Generation | Leistungsfähige interaktive CLI | Für Web3-Infrastruktur optimierte Unterstützung</strong></p>
</div>

<div align="center">
<a href="https://deepwiki.com/XSpoonAi/spoon-core"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
<a href="https://zread.ai/XSpoonAi/spoon-core"><img src="https://img.shields.io/badge/Ask_Zread-_.svg?style=flat&color=00b0aa&labelColor=000000&logo=data%3Aimage%2Fsvg%2Bxml%3Bbase64%2CPHN2ZyB3aWR0aD0iMTYiIGhlaWdodD0iMTYiIHZpZXdCb3g9IjAgMCAxNiAxNiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTQuOTYxNTYgMS42MDAxSDIuMjQxNTZDMS44ODgxIDEuNjAwMSAxLjYwMTU2IDEuODg2NjQgMS42MDE1NiAyLjI0MDFWNC45NjAxQzEuNjAxNTYgNS4zMTM1NiAxLjg4ODEgNS42MDAxIDIuMjQxNTYgNS42MDAxSDQuOTYxNTZDNS4zMTUwMiA1LjYwMDEgNS42MDE1NiA1LjMxMzU2IDUuNjAxNTYgNC45NjAxVjIuMjQwMUM1LjYwMTU2IDEuODg2NjQgNS4zMTUwMiAxLjYwMDEgNC45NjE1NiAxLjYwMDFaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00Ljk2MTU2IDEwLjM5OTlIMi4yNDE1NkMxLjg4ODEgMTAuMzk5OSAxLjYwMTU2IDEwLjY4NjQgMS42MDE1NiAxMS4wMzk5VjEzLjc1OTlDMS42MDE1NiAxNC4xMTM0IDEuODg4MSAxNC4zOTk5IDIuMjQxNTYgMTQuMzk5OUg0Ljk2MTU2QzUuMzE1MDIgMTQuMzk5OSA1LjYwMTU2IDE0LjExMzQgNS42MDE1NiAxMy43NTk5VjExLjAzOTlDNS42MDE1NiAxMC42ODY0IDUuMzE1MDIgMTAuMzk5OSA0Ljk2MTU2IDEwLjM5OTlaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik0xMy43NTg0IDEuNjAwMUgxMS4wMzg0QzEwLjY4NSAxLjYwMDEgMTAuMzk4NCAxLjg4NjY0IDEwLjM5ODQgMi4yNDAxVjQuOTYwMUMxMC4zOTg0IDUuMzEzNTYgMTAuNjg1IDUuNjAwMSAxMS4wMzg0IDUuNjAwMUgxMy43NTg0QzE0LjExMTkgNS42MDAxIDE0LjM5ODQgNS4zMTM1NiAxNC4zOTg0IDQuOTYwMVYyLjI0MDFDMTQuMzk4NCAxLjg4NjY0IDE0LjExMTkgMS42MDAxIDEzLjc1ODQgMS42MDAxWiIgZmlsbD0iI2ZmZiIvPgo8cGF0aCBkPSJNNCAxMkwxMiA0TDQgMTJaIiBmaWxsPSIjZmZmIi8%2BCjxwYXRoIGQ9Ik00IDEyTDEyIDQiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLXdpZHRoPSIxLjUiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIvPgo8L3N2Zz4K&logoColor=ffffff" alt="Ask Zread"></a>
</div>

<div align="center">
<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/XSpoonAi/spoon-core">Deutsch</a> |
<a href="https://zdoc.app/en/XSpoonAi/spoon-core">English</a> |
<a href="https://zdoc.app/es/XSpoonAi/spoon-core">Español</a> |
<a href="https://zdoc.app/fr/XSpoonAi/spoon-core">français</a> |
<a href="https://zdoc.app/ja/XSpoonAi/spoon-core">日本語</a> |
<a href="https://zdoc.app/ko/XSpoonAi/spoon-core">한국어</a> |
<a href="https://zdoc.app/pt/XSpoonAi/spoon-core">Português</a> |
<a href="https://zdoc.app/ru/XSpoonAi/spoon-core">Русский</a> |
<a href="https://zdoc.app/zh/XSpoonAi/spoon-core">中文</a>
</div>

## 📘 So verwenden Sie diese README

Diese README ist Ihr Leitfaden für den Einstieg in das **SpoonOS Core Developer Framework (SCDF)**. Sie führt Sie durch alles, was Sie benötigen – vom Verständnis der Kernfunktionen bis hin zum Ausführen Ihrer eigenen Agenten.

So navigieren Sie durch dieses Dokument:

- [✨ Funktionen](#features): Beginnen Sie hier, um zu verstehen, was SpoonOS kann. Dieser Abschnitt gibt Ihnen einen Überblick über die agentische, zusammensetzbare und interoperable Architektur.

- [🔧 Installation](#installation): Stand **Juni 2025** unterstützt SpoonOS derzeit **nur Python**. In diesem Abschnitt erfahren Sie, welche Python-Version zu verwenden ist und wie Sie eine virtuelle Umgebung einrichten.

- [🔐 Umgebungsvariablen & API-Schlüssel-Konfiguration](#environment-variables-and-api-key-Configuration): Erfahren Sie, wie Sie die API-Schlüssel für verschiedene LLMs (z. B. OpenAI, Claude, deepseek) konfigurieren. Wir bieten auch Konfigurationsmethoden für Web3-Infrastruktur wie Chains, RPC-Endpunkte, Datenbanken und Blockchain-Explorer.

- [🚀 Schnellstart](#quick-start): Sobald Ihre Umgebung bereit ist, rufen Sie unseren **MCP-Server** auf, der eine breite Palette von Tools bündelt. Weitere Server sind ebenfalls verfügbar.

- [🛠️ CLI-Tools](#cli-tools): Dieser Abschnitt zeigt, wie Sie die CLI verwenden, um LLM-gestützte Aufgaben mühelos auszuführen.

- [🧩 Agenten-Framework](#agent-framework): Erfahren Sie, wie Sie Ihre eigenen Agenten erstellen, benutzerdefinierte Tools registrieren und SpoonOS mit minimalem Aufwand erweitern.

- [📊 Erweitertes Graph-System](#enhanced-graph-system): Entdecken Sie das leistungsstarke graphbasierte Workflow-Orchestrierungssystem für komplexe KI-Agenten-Workflows.

- [🔌 API-Integration](#api-integration): Binden Sie externe APIs ein, um Ihre Agenten-Workflows zu erweitern.

- [🤝 Mitwirken](#contributing): Möchten Sie sich beteiligen? Hier finden Sie die Richtlinien für Beiträge.

- [📄 Lizenz](#license): Standard-Lizenzinformationen.

Am Ende dieser README werden Sie nicht nur verstehen, was SCDF ist – Sie werden auch bereit sein, Ihre eigenen KI-Agenten zu bauen und auszuführen, und Ideen dafür haben, welche Szenarien SCDF ermöglichen kann. **Viel Spaß!**

## Funktionen

SpoonOS ist ein lebendiges, sich weiterentwickelndes agentisches Betriebssystem. Sein SCDF ist speziell auf die wachsenden Anforderungen von Web3-Entwicklern zugeschnitten – es bietet ein vollständiges Toolkit zum Erstellen empfindungsfähiger, zusammensetzbarer und interoperabler KI-Agenten.

- **🧠 ReAct Intelligenter Agent** – Fortschrittliche Agentenarchitektur, die Schlussfolgern (Reasoning) und Handeln (Action) kombiniert
- **🔧 Benutzerdefiniertes Tool-Ökosystem** – Modulares Tool-System zur einfachen Erweiterung der Agentenfähigkeiten
- **💬 Multi-Modell-Unterstützung** – Kompatibel mit führenden großen Sprachmodellen wie OpenAI, Anthropic, DeepSeek und weiteren Web3-feinabgestimmten LLMs
- **🏗️ Vereinheitlichte LLM-Architektur** – Erweiterbares Provider-System mit automatischem Fallback, Load Balancing und umfassendem Monitoring
- **📊 Erweitertes Graph-System** – Workflow-Orchestrierung mit Zustandsverwaltung, Multi-Agenten-Koordination und Human-in-the-Loop-Mustern
- **⚡ Prompt Caching** – Intelligentes Caching für Anthropic-Modelle zur Senkung der Token-Kosten und Verbesserung der Antwortzeiten
- **🌐 Web3-native Interoperabilität** – Ermöglicht KI-Agenten die Kommunikation und Koordination über Ökosysteme hinweg mittels DID- und ZKML-gestützter Interoperabilitätsprotokolle.
- **🔌 MCP (Model Context Protocol)** – Dynamisches, protokollgesteuertes Tool-Aufrufsystem. Agenten können Tools zur Laufzeit über `stdio`, `http` oder `websocket` entdecken und ausführen – ohne Hardcoding oder Neustarts.
- **📡 Skalierbarer Datenzugriff** – In Kombination mit MCP erhalten Agenten nahtlosen Zugriff auf strukturierte/unstrukturierte Daten, einschließlich Datenbanken, Web3-RPCs, externer APIs und mehr.
- **💻 Interaktive CLI** – Funktionsreiche Befehlszeilenschnittstelle
- **🔄 Zustandsverwaltung** – Umfassende Sitzungshistorie und Zustandspersistenz
- **🔗 Zusammensetzbare Agentenlogik** – Erstellen Sie Agenten, die modular wahrnehmen, schlussfolgern, planen und ausführen können – für Anwendungsfälle in DeFi, Creator Economy und mehr
- **🚀 Einfach zu bedienen** – Durchdachte API für schnelle Entwicklung und Integration
- **🪙 x402-Zahlungsschienen** – Nativer x402-Facilitator-Client, Agenten-Tools, CLI-Hilfsprogramme und FastAPI-Gateway für kostenpflichtige Agentenaktionen

## ⚙️ Schnelle Installation

### Voraussetzungen

- Python 3.12+
- pip-Paketmanager (oder uv als schnellere Alternative)

```bash
# Clone the repo
$ git clone https://github.com/XSpoonAi/spoon-core.git
$ cd spoon-core

# Create a virtual environment
$ python -m venv spoon-env
$ source spoon-env/bin/activate  # For macOS/Linux

# Install dependencies
$ pip install -r requirements.txt
```

Bevorzugen Sie `uv` für eine schnellere, reproduzierbare Installation?

```bash
# Install dependencies with uv (recommended)
$ uv pip install -r requirements.txt
# Editable install for local development
$ uv pip install -e .
```

## 🔐 Konfiguration einrichten

> **Hinweis (Nov. 2025):** Wenn Sie `spoon_ai` direkt in Python importieren, wird die Konfiguration aus Umgebungsvariablen (einschließlich `.env`) gelesen. Die interaktive CLI bzw. das Tool `spoon-cli` liest `config.json` und exportiert diese Werte für Sie in die Umgebung.

SpoonOS verwendet ein einheitliches Konfigurationssystem, das mehrere Einrichtungsmethoden unterstützt. Wählen Sie diejenige, die am besten zu Ihrem Workflow passt:

### Methode 1: Umgebungsvariablen (.env-Datei) – Empfohlen

Erstellen Sie eine `.env`-Datei im Stammverzeichnis:

```bash
cp .env.example .env
```

Tragen Sie Ihre API-Schlüssel ein:

```bash
# LLM Provider Keys
OPENAI_API_KEY=sk-your-openai-key
ANTHROPIC_API_KEY=sk-your-claude-key
DEEPSEEK_API_KEY=your-deepseek-key
GEMINI_API_KEY=your-gemini-api-key

# Web3 Configuration
PRIVATE_KEY=your-wallet-private-key
RPC_URL=https://mainnet.rpc
CHAIN_ID=12345

# Turnkey SDK Configuration
TURNKEY_BASE_URL=https://api.turnkey.com
TURNKEY_API_PUBLIC_KEY=your-turnkey-public-key
TURNKEY_API_PRIVATE_KEY=your-turnkey-private-key-hex
TURNKEY_ORG_ID=your-turnkey-organization-id

# Tool-specific Keys
TAVILY_API_KEY=your-tavily-api-key
OKX_API_KEY=your-okx-api-key
OKX_SECRET_KEY=your-okx-secret-key
OKX_API_PASSPHRASE=your-okx-passphrase
```

Laden Sie diese anschließend in Ihrer Python-Einstiegsdatei:

```python
from dotenv import load_dotenv
load_dotenv(override=True)
```

### Optionale OpenViking-Agentenerinnerung

OpenViking kann als Middleware eingebunden werden, um vor einem Agentenlauf Langzeitkontext abzurufen und danach Nachrichten sowie begrenzte Tool-Aktivitäten zu speichern. Es ersetzt nicht den SpoonOS-Graph-Zustand, Checkpoints, Interrupts, Autorisierung oder Mem0.

```bash
pip install -e '.[openviking]'

# Local server
export OPENVIKING_URL=http://localhost:1933

# Remote server (add the key supplied by the server operator)
export OPENVIKING_URL=https://memory.example.com
export OPENVIKING_API_KEY=your-api-key
```

```python
from spoon_ai.agents import SpoonReactAI
from spoon_ai.middleware import OpenVikingMemoryMiddleware

memory = OpenVikingMemoryMiddleware(
    session_id="stable-conversation-id",
    user="alice",
    actor_peer_id="research-agent",
    provider_timeout_seconds=5.0,
)

agent = SpoonReactAI(..., middleware=[memory])
```

Rufen Sie `memory.close()` beim Herunterfahren der Anwendung auf, um ausstehende Commits zu leeren und Ressourcen freizugeben. Ein über `client=` übergebener Client bleibt im Eigentum des Aufrufers und wird von der Middleware nicht geschlossen.

Siehe `examples/openviking_memory_middleware_demo.py` für ein vollständiges ausführbares Beispiel. OpenViking ist deaktiviert, sofern diese Middleware nicht ausdrücklich hinzugefügt wird, und Dienstfehler blockieren den Agentenlauf nicht.

## 🪙 x402-Zahlungen

SpoonOS wird jetzt mit einer erstklassigen x402-Integration ausgeliefert, mit der Agenten für externe Dienste bezahlen und eigene kostenpflichtige Endpunkte bereitstellen können.

### 1. Zugangsdaten konfigurieren

Fügen Sie folgende Einträge in `.env` hinzu (oder exportieren Sie sie in Ihrer Shell):

```bash
X402_AGENT_PRIVATE_KEY=0xyour-agent-wallet-private-key
X402_RECEIVER_ADDRESS=0xwallet-that-receives-fees
X402_FACILITATOR_URL=https://x402.org/facilitator
X402_DEFAULT_ASSET=0xa063B8d5ada3bE64A24Df594F96aB75F0fb78160  # USDC on Base Sepolia
X402_DEFAULT_NETWORK=base-sepolia
X402_DEFAULT_AMOUNT_USDC=0.10
```

Weitere Werte können Sie in `config.json` unter dem neuen Abschnitt `x402` überschreiben (Branding, Sitzungstoken, ressourcenspezifische Metadaten usw.).

### 2. Agenten-Tools verwenden

`SpoonReactAI` registriert automatisch zwei Tools, wenn x402 konfiguriert ist:

- `x402_create_payment` – signierte `X-PAYMENT`-Header für jede Ressource erzeugen.
- `x402_paywalled_request` – eine 402-Challenge aushandeln, die Zahlung signieren und den HTTP-Aufruf automatisch wiederholen.

### 3. Befehlszeilen-Helfer

Verwenden Sie die mitgelieferte CLI, um Anforderungen zu prüfen, Header zu signieren oder eingehende Anfragen zu verifizieren:

```bash
uv run python -m spoon_ai.payments.cli requirements
uv run python -m spoon_ai.payments.cli sign --amount-usdc 0.05 --resource https://api.example.com/data
uv run python -m spoon_ai.payments.cli verify <base64-header>
```

### 4. Einen kostenpflichtigen Agenten hosten

Starten Sie das FastAPI-Gateway, um Agentenaufrufe mit x402 zu schützen:

```bash
uv run python -m spoon_ai.payments.app
```

Dadurch werden bereitgestellt:
- `GET /x402/requirements` – unterstützte Zahlungsanforderungen abfragen.
- `POST /x402/invoke/{agent_name}` – Pay-to-Invoke-Endpunkt, der Header verifiziert und abrechnet und dann Prompts an Ihren Agenten weiterleitet. Erfolgreiche Antworten enthalten einen `X-PAYMENT-RESPONSE`-Header mit dem Abrechnungsbeleg.

In `examples/x402_agent_demo.py` finden Sie eine vollständige Schritt-für-Schritt-Anleitung.

### Methode 2: CLI-Konfiguration

Starten Sie die CLI und konfigurieren Sie interaktiv:

```bash
python main.py

# Configure API keys
> config api_key openai sk-your-openai-key
> config api_key anthropic sk-your-claude-key

# View current configuration
> config
```

### Methode 3: CLI `config.json` (optional)

Für CLI-Workflows (einschließlich `python main.py` und `spoon-cli`) können Sie eine Datei `config.json` erstellen oder bearbeiten, die von der CLI-Schicht gelesen und anschließend in Umgebungsvariablen exportiert wird. Der Python-Kerncode verwendet weiterhin ausschließlich Umgebungsvariablen.

```json
{
  "api_keys": {
    "openai": "sk-your-openai-key",
    "anthropic": "sk-your-claude-key"
  },
  "default_agent": "trading_agent",
  "agents": {
    "trading_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "enabled": true,
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-tavily-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your-okx-key",
            "OKX_SECRET_KEY": "your-okx-secret",
            "OKX_API_PASSPHRASE": "your-okx-passphrase",
            "OKX_PROJECT_ID": "your-okx-project-id"
          }
        }
      ]
    }
  }
}
```

📖 **[Vollständiger Konfigurationsleitfaden](doc/configuration.md)**

### Konfigurationspriorität

SpoonOS verwendet ein geteiltes Konfigurationsmodell:

- **Core SDK (Python-Importe von `spoon_ai`)**: liest nur Umgebungsvariablen (einschließlich `.env`).
- **CLI-Schicht (main.py / spoon-cli)**: liest `config.json` und materialisiert Werte in Umgebungsvariablen, bevor das SDK aufgerufen wird.

### Tool-Konfiguration

SpoonOS unterstützt zwei Haupttypen von Tools:

- **MCP-Tools**: Externe Tools über das Model Context Protocol (z. B. Websuche, GitHub)
- **Integrierte Tools**: Native SpoonOS-Tools (z. B. Krypto-Daten, Blockchain-Analyse)

Beispiel-Agent mit beiden Tool-Typen:

```json
{
  "agents": {
    "my_agent": {
      "class": "SpoonReactMCP",
      "tools": [
        {
          "name": "tavily-search",
          "type": "mcp",
          "mcp_server": {
            "command": "npx",
            "args": ["--yes", "tavily-mcp"],
            "env": {"TAVILY_API_KEY": "your-key"}
          }
        },
        {
          "name": "crypto_powerdata_cex",
          "type": "builtin",
          "enabled": true,
          "env": {
            "OKX_API_KEY": "your_okx_api_key",
            "OKX_SECRET_KEY": "your_okx_secret_key",
            "OKX_API_PASSPHRASE": "your_okx_api_passphrase",
            "OKX_PROJECT_ID": "your_okx_project_id"
          }
      ]
    }
  }
}
```

## 🏗️ Vereinheitlichte LLM-Architektur

SpoonOS bietet eine vereinheitlichte LLM-Infrastruktur mit nahtloser Integration mehrerer Anbieter, automatischen Fallback-Mechanismen und umfassendem Monitoring.

### Hauptvorteile

- **Anbieterunabhängig**: Wechseln Sie ohne Codeänderungen zwischen OpenAI, Anthropic, Gemini und eigenen Anbietern
- **Automatisches Fallback**: Integrierte Fallback-Ketten sichern hohe Verfügbarkeit
- **Load Balancing**: Verteilen Sie Anfragen auf mehrere Provider-Instanzen
- **Umfassendes Monitoring**: Anfrage-Logging, Leistungsmetriken und Fehlerverfolgung
- **Einfache Erweiterung**: Neue Anbieter mit minimalem Code hinzufügen

### Grundlegende Verwendung

```python
import asyncio
from spoon_ai.llm import LLMManager, ConfigurationManager


async def main():
    # Initialize the LLM manager
    config_manager = ConfigurationManager()
    llm_manager = LLMManager(config_manager)

    # Simple chat request (uses default provider)
    response = await llm_manager.chat(
        [{"role": "user", "content": "Hello, world!"}]
    )
    print(response.content)

    # Use specific provider
    response = await llm_manager.chat(
        messages=[{"role": "user", "content": "Hello!"}],
        provider="anthropic",
    )

    # Chat with tools
    tools = [{"name": "get_weather", "description": "Get weather info"}]
    response = await llm_manager.chat_with_tools(
        messages=[{"role": "user", "content": "What's the weather?"}],
        tools=tools,
        provider="openai",
    )
    print(response.content)


if __name__ == "__main__":
    asyncio.run(main())
```

### Verwendung des Turnkey SDK

Für Blockchain-Schlüsselverwaltung und sichere Transaktionssignierung:

```python
from spoon_ai.turnkey import Turnkey

# Initialize Turnkey client (requires TURNKEY_* env vars)
client = Turnkey()

# Sign an EVM transaction
result = client.sign_evm_transaction(
    sign_with="0x_your_wallet_address",
    unsigned_tx="0x_unsigned_transaction_hex"
)

# Sign a message
result = client.sign_message(
    sign_with="0x_your_wallet_address",
    message="Hello Turnkey!"
)
```

Vollständige Anwendungsbeispiele finden Sie unter `examples/turnkey/`.

### Anbieter-Konfiguration

In CLI-Workflows können Sie Anbieter in der CLI-Datei `config.json` konfigurieren (die CLI exportiert diese Werte vor dem Aufruf des SDK in Umgebungsvariablen). Für reine SDK-Nutzung setzen Sie stattdessen die entsprechenden Umgebungsvariablen, anstatt sich auf `config.json` zu verlassen:

```json
{
  "llm_providers": {
    "openai": {
      "api_key": "sk-your-openai-key",
      "model": "gpt-4.1",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "anthropic": {
      "api_key": "sk-ant-your-key",
      "model": "claude-sonnet-4-20250514",
      "max_tokens": 4096,
      "temperature": 0.3
    },
    "gemini": {
      "api_key": "your-gemini-key",
      "model": "gemini-2.5-pro",
      "max_tokens": 4096
    }
  },
  "llm_settings": {
    "default_provider": "openai",
    "fallback_chain": ["openai", "anthropic", "gemini"],
    "enable_monitoring": true,
    "enable_caching": true
  }
}
```

### Fallback und Load Balancing

```python
# Set up fallback chain
llm_manager.set_fallback_chain(["openai", "anthropic", "gemini"])

# The manager will automatically try providers in order if one fails
response = await llm_manager.chat([
    {"role": "user", "content": "Hello!"}
])
# If OpenAI fails, it will try Anthropic, then Gemini
```

### Integration benutzerdefinierter Anbieter

```python
from spoon_ai.llm import LLMProviderInterface, register_provider

@register_provider("custom", capabilities=["chat", "completion"])
class CustomProvider(LLMProviderInterface):
    async def initialize(self, config):
        self.api_key = config["api_key"]
        # Initialize your provider

    async def chat(self, messages, **kwargs):
        # Implement chat functionality
        return LLMResponse(
            content="Custom response",
            provider="custom",
            model="custom-model",
            finish_reason="stop"
        )

    # Implement other required methods...
```

### Monitoring und Debugging

```python
from spoon_ai.llm import get_debug_logger, get_metrics_collector

# Get monitoring instances
debug_logger = get_debug_logger()
metrics = get_metrics_collector()

# View provider statistics
stats = metrics.get_provider_stats("openai")
print(f"Success rate: {stats['success_rate']:.1f}%")
print(f"Average response time: {stats['avg_response_time']:.2f}s")

# Get recent logs
logs = debug_logger.get_recent_logs(limit=10)
for log in logs:
    print(f"{log.timestamp}: {log.provider} - {log.method}")
```

## OpenRouter verwenden (Multi-LLM-Gateway)

```python
from spoon_ai.chat import ChatBot
from spoon_ai.agents import SpoonReactAI

# Using OpenAI's GPT-4
openai_agent = SpoonReactAI(
    llm=ChatBot(model_name="gpt-4.1", llm_provider="openai")
)

# Using Anthropic's Claude
claude_agent = SpoonReactAI(
    llm=ChatBot(model_name="claude-sonnet-4-20250514", llm_provider="anthropic")
)

# Using OpenRouter (OpenAI-compatible API)
# Uses OPENAI_API_KEY environment variable with your OpenRouter API key
openrouter_agent = SpoonReactAI(
    llm=ChatBot(
        model_name="anthropic/claude-sonnet-4",     # Model name from OpenRouter
        llm_provider="openai",                      # MUST be "openai"
        base_url="https://openrouter.ai/api/v1"     # OpenRouter API endpoint
)
)
```

## 📊 Graph-System

SpoonOS enthält ein leistungsstarkes graphbasiertes Workflow-Orchestrierungssystem für komplexe KI-Agenten-Workflows mit Zustandsverwaltung, Multi-Agenten-Koordination und Human-in-the-Loop-Mustern.

### Hauptfunktionen

- **StateGraph-Architektur** – Workflows mit Knoten, Kanten und bedingtem Routing erstellen
- **Multi-Agenten-Koordination** – Supervisor-Muster und Agenten-Routing-Funktionen
- **Human-in-the-Loop** – Interrupt/Resume-Mechanismen für menschliche Genehmigungs-Workflows
- **Streaming-Ausführung** – Echtzeit-Monitoring mit Values-, Updates- und Debug-Modi
- **LLM-Integration** – Nahtlose Integration in den SpoonOS LLM Manager
- **Zustandspersistenz** – Checkpointing und Wiederaufnahme von Workflows

### Kurzes Beispiel

```python
from spoon_ai.graph import StateGraph
from typing import TypedDict

class WorkflowState(TypedDict):
    counter: int
    completed: bool

def increment(state: WorkflowState):
    return {"counter": state["counter"] + 1}

def complete(state: WorkflowState):
    return {"completed": True}

# Build and execute workflow
graph = StateGraph(WorkflowState)
graph.add_node("increment", increment)
graph.add_node("complete", complete)
graph.add_edge("increment", "complete")
graph.set_entry_point("increment")

compiled = graph.compile()
result = await compiled.invoke({"counter": 0, "completed": False})
# Result: {"counter": 1, "completed": True}
```

🎯 **[RAG-Graph-Agent-Demo](examples/rag_graph_agent_demo.py)**

🎯 **[Intent-Graph-Demo](examples/intent_graph_demo.py)**

## 🧩 Eigenen Agenten bauen

### 1. Eigenes Tool definieren

```python
from spoon_ai.tools.base import BaseTool

class MyCustomTool(BaseTool):
    name: str = "my_tool"
    description: str = "Description of what this tool does"
    parameters: dict = {
        "type": "object",
        "properties": {
            "param1": {"type": "string", "description": "Parameter description"}
        },
        "required": ["param1"]
    }

    async def execute(self, param1: str) -> str:
        # Tool implementation
        return f"Result: {param1}"

```

### 2. Eigenen Agenten definieren

```python
from spoon_ai.agents import ToolCallAgent
from spoon_ai.tools import ToolManager

class MyAgent(ToolCallAgent):
    name: str = "my_agent"
    description: str = "Agent description"
    system_prompt: str = "You are a helpful assistant..."
    max_steps: int = 5

    available_tools: ToolManager = Field(
        default_factory=lambda: ToolManager([MyCustomTool()])
    )
```

#### 3. Agenten ausführen und per Prompt interagieren

```python
import asyncio

async def main():
    agent = MyCustomAgent(llm=ChatBot())
    result = await agent.run("Say hello to Scarlett")
    print("Result:", result)

if __name__ == "__main__":
    asyncio.run(main())
```

Registrieren Sie eigene Tools, überschreiben Sie `run()` oder erweitern Sie mit MCP-Integrationen. Siehe `docs/agent.md` oder `docs/mcp_mode_usage.md`

📖 [Vollständiger Leitfaden](/doc/agent.md)

📁 [Beispiel-Agent](/examples/agent/my_agent_demo)

## 🔌 Erweitert: Web3-Tools über MCP nutzen

SpoonOS unterstützt zur Laufzeit einhängbare Agenten via MCP (Model Context Protocol) – Ihr Agent kann sich ohne zusätzlichen Code mit einem Live-Tool-Server (über SSE/WebSocket/HTTP) verbinden und Tools wie `get_contract_events` oder `get_wallet_activity` aufrufen.

Zwei Möglichkeiten, MCP-gestützte Agenten zu bauen:

Integrierter Agenten-Modus: Bauen und starten Sie Ihren eigenen MCP-Server (z. B. `mcp_thirdweb_collection.py`) und verbinden Sie sich über einen `MCPClientMixin`-Agenten damit.

Community-Agenten-Modus: Nutzen Sie `mcp-proxy`, um sich mit auf GitHub gehosteten Open-Source-Agenten zu verbinden.

📁 [Vollständiger Leitfaden](/doc/mcp_mode_usage.md)

📁 [Beispiel-MCP](/examples/mcp/)

## ⚡ Prompt Caching

SpoonOS unterstützt Prompt Caching für Anthropic-Modelle, um Kosten zu senken und die Leistung zu steigern. Global aktivieren/deaktivieren:

```python
from spoon_ai.chat import ChatBot

# Enable prompt caching (default: True)
chatbot = ChatBot(
    llm_provider="anthropic",
    enable_prompt_cache=True
)
```

## 🗂️ Projektstruktur

```text
spoon-core/
├── 📄 README.md                    # This file
├── 🔧 main.py                      # CLI entry point
├── ⚙️ config.json                  # Runtime configuration
├── 🔐 .env.example                 # Environment template
├── 📦 requirements.txt             # Python dependencies
│
├── 📁 spoon_ai/                    # Core framework
│   ├── 🤖 agents/                  # Agent implementations
│   ├── 🛠️ tools/                   # Built-in tools
│   ├── 🧠 llm/                     # LLM providers & management
│   ├── 📊 graph.py                 # Graph workflow system
│   └── 💬 chat.py                  # Chat interface
│
├── 📁 examples/                    # Usage examples
│   ├── 🤖 agent/                   # Custom agent demos
│   ├── 🔌 mcp/                     # MCP tool examples
│   └── 📊 graph_demo.py            # Graph system demo
│
├── 📁 doc/                         # Documentation
│   ├── 📖 configuration.md         # Setup & config guide
│   ├── 🤖 agent.md                 # Agent development
│   ├── 📊 graph_agent.md           # Graph workflows
│   ├── 🔌 mcp_mode_usage.md        # MCP integration
│   └── 💻 cli.md                   # CLI reference
│
└── 📁 tests/                       # Test suite
    ├── 🧪 test_agents.py
    ├── 🧪 test_tools.py
    └── 🧪 test_graph.py
```

### Wichtige Dateien

- **`main.py`** – Hier starten! CLI-Einstiegspunkt
- **`config.json`** – Hauptkonfigurationsdatei (automatisch generiert)
- **`doc/configuration.md`** – Vollständiger Einrichtungsleitfaden
- **`examples/`** – Sofort ausführbare Beispiele

## Star-Verlauf

[![Star History Chart](https://api.star-history.com/svg?repos=XSpoonAi/spoon-core&type=Date)](https://www.star-history.com/#XSpoonAi/spoon-core&Date)
