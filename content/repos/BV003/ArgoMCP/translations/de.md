# ArgoMCP

<div align="center">

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/BV003/ArgoMCP) | 
[English](https://zdoc.app/en/BV003/ArgoMCP) | 
[Español](https://zdoc.app/es/BV003/ArgoMCP) | 
[français](https://zdoc.app/fr/BV003/ArgoMCP) | 
[日本語](https://zdoc.app/ja/BV003/ArgoMCP) | 
[한국어](https://zdoc.app/ko/BV003/ArgoMCP) | 
[Português](https://zdoc.app/pt/BV003/ArgoMCP) | 
[Русский](https://zdoc.app/ru/BV003/ArgoMCP) | 
[中文](https://zdoc.app/zh/BV003/ArgoMCP)

</div>


### 🚀 Einführung

ArgoMCP demonstriert, wie das Model Context Protocol (MCP) mit intelligenten Agenten kombiniert werden kann, um deren Fähigkeiten über das Kern-Sprachmodell hinaus zu erweitern. Durch die Anbindung von Agenten an Werkzeuge wie Dateisysteme, Web-Fetcher und Speichermodule veranschaulicht das Projekt, wie Agenten Wissen modular und kontextbezogen abrufen, verarbeiten und generieren können.


### ✨ Funktionen

MCP-zentriertes Design: Das System ist um das Model Context Protocol (MCP) herum aufgebaut und gewährleistet eine standardisierte Kommunikation sowie Interoperabilität.


### 📂 Projektstruktur

```
.
├── LICENSE
├── README.md
├── examples
│   ├── demo1.py
│   ├── demo2.py
│   └── demo3.py
├── knowledge
│   ├── user_1.md
│   ├── user_10.md
│   ├── user_2.md
│   ├── user_3.md
│   ├── user_4.md
│   ├── user_5.md
│   ├── user_6.md
│   ├── user_7.md
│   ├── user_8.md
│   └── user_9.md
├── logs
├── output
│   └── antonette.md
├── requirements.txt
├── pyproject.toml
├── run.sh
├── src
│   ├── argomcp
│   │   ├── agent
│   │   │   └── Agent.py
│   │   ├── llm
│   │   │   ├── ChatDoubao.py
│   │   │   └─ ChatOpenAI.py
│   │   ├── mcp
│   │   │   └─── MCPClient.py
│   │   ├── rag
│   │   │   ├── EmbeddingRetriver.py
│   │   │   └─ VectorStore.py
│   │   └── utils
│   │       └── logTitle.py
```

```mermaid
classDiagram
    class Agent {
        +init()
        +close()
        +invoke(prompt: string)
        -mcpClients: MCPClient[]
        -llm: ChatOpenAI
        -model: string
        -systemPrompt: string
        -context: string
    }
    class ChatOpenAI {
        +chat(prompt?: string)
        +appendToolResult(toolCallId: string, toolOutput: string)
        -llm: OpenAI
        -model: string
        -messages: OpenAI.Chat.ChatCompletionMessageParam[]
        -tools: Tool[]
    }
    class EmbeddingRetriever {
        +embedDocument(document: string)
        +embedQuery(query: string)
        +retrieve(query: string, topK: number)
        -embeddingModel: string
        -vectorStore: VectorStore
    }
    class MCPClient {
        +init()
        +close()
        +getTools()
        +callTool(name: string, params: Record<string, any>)
        -mcp: Client
        -command: string
        -args: string[]
        -transport: StdioClientTransport
        -tools: Tool[]
    }
    class VectorStore {
        +addEmbedding(embedding: number[], document: string)
        +search(queryEmbedding: number[], topK: number)
        -vectorStore: VectorStoreItem[]
    }
    class VectorStoreItem {
        -embedding: number[]
        -document: string
    }

    Agent --> MCPClient : uses
    Agent --> ChatOpenAI : interacts with
    ChatOpenAI --> ToolCall : manages
    EmbeddingRetriever --> VectorStore : uses
    VectorStore --> VectorStoreItem : contains
```

### ⚡ Schnellstart
Repository klonen
```
git clone https://github.com/BV003/ArgoMCP.git
cd ArgoMCP
```
Virtuelle Umgebung erstellen und aktivieren. Wir empfehlen die Verwendung von Conda für das Abhängigkeitsmanagement.
```
conda create -n argomcp python=3.10 -y
conda activate argomcp
```
Abhängigkeiten installieren
```
pip install -r requirements.txt
pip install -e .
```
Erstellen Sie eine .env-Datei im Projekt-Stammverzeichnis und fügen Sie Ihre API-Schlüssel hinzu (z. B. OpenAI oder andere LLM-Anbieter). Sie können auch andere Modelle verwenden, solange Sie die entsprechende Klasse unter /llm implementieren.
```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
EMBEDDING_MODEL=all-MiniLM-L6-v2

githubtoken=your_api_key_here   //for demo2

NOTION_API_KEY=your_api_key_here    //for demo3
NOTION_PAGE_ID=your_page_id_here
```


### 🧪 Demo
#### Demo1

Verwenden Sie fileMCP, um das lokale Verzeichnis knowledge/ (enthält 10 .md-Benutzerdateien) zu durchsuchen, die Inhalte zu Chelsey Dietrich abzurufen, eine kurze Biografie und Geschichte zu generieren und das Ergebnis als Markdown-Datei wieder im Repository zu speichern.

```
./run.sh
# or
python examples/demo1.py
```

Das Ergebnis wird unter output/antonette.md abgelegt.

#### Demo2
- Es wurde eine Webanwendungs-Oberfläche für den GitHub MCP Agent implementiert, mit der Benutzer Informationen zu GitHub-Repositories über natürliche Sprache abfragen können.


Stellen Sie vor der Ausführung sicher, dass Docker installiert und gestartet ist.
```
streamlit run examples/demo2.py
```
![result](images/demo2.png)

#### Demo3
- Ein terminalbasierter interaktiver Notion-Assistent, der Notion-Seiten direkt über MCP-Tools manipuliert und gleichzeitig GPT nutzt, um Befehle in natürlicher Sprache zu verstehen und entsprechende Aktionen zu generieren.

```
python examples/demo3.py
```
Ergebnis
```
Notion MCP Agent is ready! Start chatting with your Notion pages.

Type 'exit' or 'quit' to end the conversation.

 🤖 You : what can you do
INFO Successfully created table 'agno_sessions'                                                                                                                                   
┏━ Message ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                                                                                                                                                                                ┃
┃ what can you do                                                                                                                                                                ┃
┃                                                                                                                                                                                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┏━ Response (5.9s) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                                                                                                                                                                                ┃
┃ I can help you interact with your Notion pages in various ways. Here are some of the things I can do:                                                                          ┃
┃                                                                                                                                                                                ┃
┃  1 Read Page Content: Retrieve and display the content of your Notion pages.                                                                                                   ┃
┃  2 Search Information: Search for specific information within your Notion workspace.                                                                                           ┃
┃  3 Add or Update Content: Insert new content or update existing content, including creating lists, tables, and other Notion blocks.                                            ┃
┃  4 Page Management: Create new pages, update page properties, and manage page icons and covers.                                                                                ┃
┃  5 Block Management: Retrieve, update, or delete specific blocks within a page.                                                                                                ┃
┃  6 Database Management: Query, update, or retrieve database information.                                                                                                       ┃
┃  7 Commenting: Add comments to specific blocks or pages and retrieve existing comments.                                                                                        ┃
┃  8 Explain Page Structure: Provide information on how your page is structured.                                                                                                 ┃
┃                                                                                                                                                                                ┃
┃ If you have any specific tasks you'd like assistance with, feel free to ask!                                                                                                   ┃
┃                                                                                                                                                                                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛

 🤖 You : Explain Page Structure          
┏━ Message ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                                                                                                                                                                                ┃
┃ Explain Page Structure                                                                                                                                                         ┃
┃                                                                                                                                                                                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┏━ Tool Calls ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                                                                                                                                                                                ┃
┃ • API-retrieve-a-page(page_id=200fe1fbb5e7800a93d8fdea8c4013c6)                                                                                                                ┃
┃                                                                                                                                                                                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
┏━ Response (9.8s) ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┓
┃                                                                                                                                                                                ┃
┃ The structure of a Notion page involves several elements that help organize and display content effectively. Here's a breakdown of the page structure based on the current     ┃
┃ page with ID 2:                                                                                                                                 ┃
┃                                                                                                                                                                                ┃
┃  1 Basic Information:                                                                                                                                                          ┃
┃     • Page ID: Unique identifier for the page.                                                                                                                                 ┃
┃     • Created Time: When the page was created.                                                                                                                                 ┃
┃     • Last Edited Time: The most recent time the page was modified.                                                                                                            ┃
┃  2 User Information:                                                                                                                                                           ┃
┃     • Created By: The user who created the page.                                                                                                                               ┃
┃     • Last Edited By: The user who last edited the page.                                                                                                                       ┃
┃  3 Visual Elements:                                                                                                                                                            ┃
┃     • Icon: An emoji used as an icon, in this case, "🔥".                                                                                                                      ┃
┃     • Cover Image: No cover image has been set for this page.                                                                                                                  ┃
┃     • Parent Type: This page is part of the overall workspace.                                                                                                                 ┃
┃  4 Properties:                                                                                                                                                                 ┃
┃     • Title: The title of the page, which is "身体".                                                                                                                   ┃
┃  5 URLs:                                                                                                                                                                       ┃
┃     • Page URL: The direct link to access the page is here.                                                                                                                    ┃
┃                                                                                                                                                                                ┃
┃ Each page can include content blocks like text, images, tables, lists, and more. These blocks can be arranged and customized to suit the needs and preferences of the user.    ┃
┃ You can further append, update, and delete content as needed to organize your information effectively.                                                                         ┃
┃                                                                                                                                                                                ┃
┃ Is there anything specific you would like to explore or modify in this page?                                                                                                   ┃
┃                                                                                                                                                                                ┃
┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛
```
### 🤝 Mitwirken

Wir freuen uns über Beiträge! Sei es durch:

- Fehlerbehebungen
- Neue Funktionen
- Dokumentationsverbesserungen
- Übersetzungen

Bitte:  
- Prüfen Sie zunächst bestehende Issues  
- Eröffnen Sie ein Issue, um größere Änderungen zu besprechen  
- Reichen Sie PRs mit klaren Beschreibungen ein  



### 🔥 Für Einsteiger

**Dies ist ein unabhängiges Bildungsprojekt, das zum Lernen und Üben konzipiert wurde.**

Wenn Sie neu im Bereich Open Source sind:
- Keine Sorge! Dieses Projekt soll einsteigerfreundlich sein 
- Sie können klein anfangen (README aktualisieren, Kommentare hinzufügen, kleine Fehler beheben) 
- Sie können auf diesem Projekt aufbauen, es anpassen und es sogar für Studienarbeiten oder persönliche Übungsprojekte nutzen.🤪


### 🎉 Lizenz
Dieses Projekt ist unter der MIT-Lizenz lizenziert – Einzelheiten finden Sie in der Datei [LICENSE](LICENSE).
