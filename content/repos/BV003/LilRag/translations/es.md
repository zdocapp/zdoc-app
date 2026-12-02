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


### 🚀 Introducción

LilRAG es un framework ligero de Generación Aumentada por Recuperación (RAG) diseñado para experimentar rápidamente e integrarse con facilidad.  
Ofrece una interfaz sencilla para conectar recuperadores y modelos de lenguaje de gran tamaño (LLM), permitiendo a los desarrolladores crear aplicaciones inteligentes que combinan recuperación de conocimiento con razonamiento generativo.  

---

En LilRAG, los usuarios pueden definir la configuración principal en `config.yaml`, incluyendo la ruta de almacenamiento de documentos, el modelo de embeddings, el almacén vectorial FAISS y los parámetros del modelo de lenguaje (LLM).

El flujo de trabajo comienza convirtiendo los documentos sin procesar en representaciones vectoriales densas mediante el modelo de embeddings `all-MiniLM-L6-v2`. Estos vectores se almacenan en FAISS, una biblioteca eficiente para búsqueda por similitud.

Cuando se realiza una consulta, el pipeline RAG recupera los vectores más relevantes del almacén FAISS y los envía, junto con la consulta del usuario, al LLM seleccionado. El LLM integra tanto el contexto recuperado como la consulta para generar una respuesta fundamentada y consciente del contexto.

Este diseño garantiza que el sistema no dependa únicamente del conocimiento general del LLM, sino que fundamente sus respuestas en la colección de documentos propia del usuario, haciendo que las respuestas sean precisas y específicas del dominio.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ Características
- **Ligero y rápido** — diseñado para prototipado rápido con dependencias mínimas.  
- **Pipeline personalizable** — componentes flexibles para construir y ampliar flujos de trabajo RAG.  


### 📂 Estructura del proyecto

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





### ⚡ Inicio rápido

Clonar el repositorio

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

Crear y activar un entorno virtual.
Recomendamos usar `conda` para gestionar las dependencias.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

Instalar dependencias

```
pip install -r requirements.txt
```

Crea un archivo `.env` en el directorio raíz del proyecto y añade tus claves de API (por ejemplo, OpenAI u otros proveedores de LLM). También puedes usar otros modelos siempre que implementes la clase correspondiente bajo `/llm`.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

Coloca tus documentos sin procesar en la carpeta `data/raw`

```
data/raw/text
  ├── example.txt
  └── ...
```

Modifica tu archivo `config.yaml` actualizando `data_dir`, así como `index_path` y `meta_path` de `faiss` según corresponda.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

Construir el almacén vectorial

```
python scripts/build_vectorstore.py
```
Esto leerá los archivos en `data/raw` y generará un índice vectorial guardado en:

```
data/store/
```

Ejecutar QA (Interactivo)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 Demo
Realicé un experimento sencillo.
Coloqué un archivo `test.json` en `data/raw/rag-mini-bioasq`, que contiene 30 elementos de conocimiento médico profesional.
Un ejemplo de elemento de datos es el siguiente:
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

Modifica tu archivo `config.yaml` actualizando `data_dir`, así como `index_path` y `meta_path` de `faiss` según corresponda.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

ejecuté los siguientes comandos:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

Los resultados son los siguientes:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
Es evidente que RAG resulta eficaz.  
Los resultados experimentales se registraron en `log/rag-mini-bioasq`.

### 🔥 Para principiantes

**Este es un proyecto educativo independiente, diseñado para aprender y practicar.**

Si eres nuevo en el código abierto:
- ¡No te preocupes! Este proyecto está pensado para ser amigable con principiantes 
- Puedes empezar poco a poco (actualizar el README, añadir comentarios, corregir pequeños errores) 
- Puedes construir sobre este proyecto, personalizarlo e incluso usarlo como parte de tus trabajos académicos o proyectos personales de práctica.🤪

### 🎉 Licencia
Este proyecto está licenciado bajo la Licencia Apache; consulta el archivo [LICENSE](LICENSE) para más detalles.
