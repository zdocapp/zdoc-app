# LilRag

<div align="center">

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/BV003/LilRag) | 
[English](https://zdoc.app/en/BV003/LilRag) | 
[Español](https://zdoc.app/es/BV003/LilRag) | 
[français](https://zdoc.app/fr/BV003/LilRag) | 
[日本語](https://zdoc.app/ja/BV003/LilRag) | 
[한국어](https://zdoc.app/ko/BV003/LilRag) | 
[Português](https://zdoc.app/pt/BV003/LilRag) | 
[Русский](https://zdoc.app/ru/BV003/LilRag) | 
[中文](https://zdoc.app/zh/BV003/LilRag)
</div>


### 🚀 Einführung

LilRAG ist ein leichtgewichtiges Retrieval-Augmented-Generation-(RAG-)Framework, das für schnelles Experimentieren und einfache Integration entwickelt wurde.  
Es bietet eine einfache Schnittstelle zur Verbindung von Retrievern und Large Language Models (LLMs), sodass Entwickler intelligente Anwendungen erstellen können, die Wissensabruf mit generativem Schlussfolgern kombinieren.  

---

In LilRAG können Benutzer die Kerneinstellungen in `config.yaml` definieren, einschließlich des Dokumentenspeicherpfads, des Embedding-Modells, des FAISS-Vektorspeichers und der Parameter des Large Language Model (LLM).

Der Workflow beginnt damit, Rohdokumente mithilfe des Embedding-Modells `all-MiniLM-L6-v2` in dichte Vektorrepräsentationen umzuwandeln. Diese Vektoren werden anschließend in FAISS, einer effizienten Bibliothek für Ähnlichkeitssuche, gespeichert.

Wenn eine Anfrage gestellt wird, ruft die RAG-Pipeline die relevantesten Vektoren aus dem FAISS-Speicher ab und leitet sie zusammen mit der Benutzeranfrage an das ausgewählte LLM weiter. Das LLM verbindet sowohl den abgerufenen Kontext als auch die Anfrage, um eine fundierte, kontextbezogene Antwort zu generieren.

Dieses Design stellt sicher, dass sich das System nicht nur auf das Allgemeinwissen des LLM verlässt, sondern seine Antworten auch auf der eigenen Dokumentensammlung des Benutzers verankert, wodurch die Antworten sowohl präzise als auch domänenspezifisch werden.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ Funktionen
- **Leichtgewichtig & schnell** — entwickelt für schnelles Prototyping mit minimalen Abhängigkeiten.  
- **Anpassbare Pipeline** — flexible Komponenten zum Aufbau und zur Erweiterung von RAG-Workflows.  


### 📂 Projektstruktur

```
LilRag/
├── data/                        # 原始文档（pdf, md, txt等）| Original documents (pdf, md, txt, etc.)
├── configs/                     # 配置文件（模型、数据库参数等）| Configuration files (model, database parameters, etc.)
│   ├── config.yaml
├── src/                         # 核心源码 | Core source code
│   ├── __init__.py
│   ├── embeddings/              # 向量化相关 | Embedding related
│   │   ├── __init__.py
│   │   └── embedder.py
│   ├── vectorstore/             # 向量数据库 | Vector database
│   │   ├── __init__.py
│   │   └── faiss_store.py
│   ├── retriever/               # 检索模块 | Retrieval module
│   │   ├── __init__.py
│   │   └── retriever.py
│   ├── llm/                     # 大模型调用（OpenAI / 本地模型）| LLM calls (OpenAI / local models)
│   │   ├── __init__.py
│   │   └── openai_llm.py
│   ├── pipeline/                # RAG 主流程 | RAG main workflow
│   │   ├── __init__.py
│   │   └── rag_pipeline.py
│   └── utils/                   # 工具类 | Utility classes
│       ├── __init__.py
│       └── text_splitter.py
├── tests/                       # 单元测试 | Unit tests
│   └── test_pipeline.py
├── scripts/                     # 脚本（数据导入/构建向量库/运行demo）| Scripts (data import/build vector store/run demo)
│   ├── build_vectorstore.py
│   └── run_qa.py
├── requirements.txt             # Python依赖 | Python dependencies
├── README.md
└── .env                         # 存放API key（环境变量）| Store API keys (environment variables)
```





### ⚡ Schnellstart

Repository klonen

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

Virtuelle Umgebung erstellen und aktivieren.
Wir empfehlen `conda` für das Abhängigkeitsmanagement.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

Abhängigkeiten installieren

```
pip install -r requirements.txt
```

Erstelle eine `.env`-Datei im Stammverzeichnis des Projekts und füge deine API-Schlüssel hinzu (z. B. OpenAI oder andere LLM-Anbieter). Du kannst auch andere Modelle verwenden, solange du die entsprechende Klasse unter `/llm` implementierst.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

Lege deine Rohdokumente im Ordner `data/raw` ab

```
data/raw/text
  ├── example.txt
  └── ...
```

Passe deine Datei `config.yaml` an, indem du `data_dir` sowie `index_path` und `meta_path` von `faiss` entsprechend aktualisierst.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

Vektorspeicher aufbauen

```
python scripts/build_vectorstore.py
```
Dadurch werden die Dateien unter `data/raw` eingelesen und ein Vektorindex erzeugt, der gespeichert wird unter:

```
data/store/
```

QA ausführen (Interaktiv)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 Demo
Ich habe ein einfaches Experiment durchgeführt.
Ich habe eine Datei `test.json` unter `data/raw/rag-mini-bioasq` abgelegt, die 30 fachliche medizinische Wissenseinträge enthält.
Ein beispielhafter Dateneintrag sieht wie folgt aus:
```
{
         "body": "Is Hirschsprung disease a mendelian or a multifactorial disorder?", 
         "documents": [
            "http://www.ncbi.nlm.nih.gov/pubmed/15858239", 
            "http://www.ncbi.nlm.nih.gov/pubmed/15829955", 
            "http://www.ncbi.nlm.nih.gov/pubmed/6650562", 
            "http://www.ncbi.nlm.nih.gov/pubmed/12239580", 
            "http://www.ncbi.nlm.nih.gov/pubmed/21995290", 
            "http://www.ncbi.nlm.nih.gov/pubmed/23001136", 
            "http://www.ncbi.nlm.nih.gov/pubmed/15617541", 
            "http://www.ncbi.nlm.nih.gov/pubmed/8896569", 
            "http://www.ncbi.nlm.nih.gov/pubmed/20598273"
         ], 
         "ideal_answer": [
            "Coding sequence mutations in RET, GDNF, EDNRB, EDN3, and SOX10 are involved in the development of Hirschsprung disease. The majority of these genes was shown to be related to Mendelian syndromic forms of Hirschsprung's disease, whereas the non-Mendelian inheritance of sporadic non-syndromic Hirschsprung disease proved to be complex; involvement of multiple loci was demonstrated in a multiplicative model."
         ], 
         "concepts": [
            "http://www.disease-ontology.org/api/metadata/DOID:10487", 
            "http://www.nlm.nih.gov/cgi/mesh/2015/MB_cgi?field=uid&exact=Find+Exact+Term&term=D006627", 
            "http://www.nlm.nih.gov/cgi/mesh/2015/MB_cgi?field=uid&exact=Find+Exact+Term&term=D020412", 
            "http://www.disease-ontology.org/api/metadata/DOID:11372"
         ], 
         "type": "summary", 
         "id": "55031181e9bde69634000014", 
         "snippets": [
            {
               "offsetInBeginSection": 131, 
               "offsetInEndSection": 358, 
               "text": "Hirschsprung disease (HSCR) is a multifactorial, non-mendelian disorder in which rare high-penetrance coding sequence mutations in the receptor tyrosine kinase RET contribute to risk in combination with mutations at other genes", 
               "beginSection": "abstract", 
               "document": "http://www.ncbi.nlm.nih.gov/pubmed/15829955", 
               "endSection": "abstract"
            }, 
            ......
         ]
      }, 
```

Passe deine Datei `config.yaml` an, indem du `data_dir` sowie `index_path` und `meta_path` von `faiss` entsprechend aktualisierst.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

habe folgende Befehle ausgeführt:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

Die Ergebnisse sind wie folgt:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
Es zeigt sich deutlich, dass RAG wirksam ist.  
Die experimentellen Ergebnisse wurden unter `log/rag-mini-bioasq` gespeichert.

### 🔥 Für Einsteiger

**Dies ist ein eigenständiges Lernprojekt, das zum Lernen und Üben gedacht ist.**

Wenn du neu in Open Source bist:
- Keine Sorge! Dieses Projekt ist bewusst einsteigerfreundlich gestaltet 
- Du kannst klein anfangen (README aktualisieren, Kommentare hinzufügen, kleine Bugs beheben) 
- Du kannst auf diesem Projekt aufbauen, es anpassen und es sogar als Teil deiner Kursaufgaben oder persönlichen Übungsprojekte nutzen.🤪

### 🎉 Lizenz
Dieses Projekt ist unter der Apache-Lizenz lizenziert — siehe die Datei [LICENSE](LICENSE) für Details.
