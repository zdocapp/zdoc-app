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


### 🚀 Введение

LilRAG — это лёгкий фреймворк для генерации, дополненной поиском (RAG), созданный для быстрого экспериментирования и простой интеграции.  
Он предоставляет простой интерфейс для подключения ретриверов и больших языковых моделей (LLM), позволяя разработчикам создавать интеллектуальные приложения, объединяющие поиск знаний с генеративным рассуждением.  

---

В LilRAG пользователи могут задавать основные параметры в `config.yaml`, включая путь хранения документов, модель эмбеддингов, векторное хранилище FAISS и параметры большой языковой модели (LLM).

Рабочий процесс начинается с преобразования исходных документов в плотные векторные представления с помощью модели эмбеддингов `all-MiniLM-L6-v2`. Затем эти векторы сохраняются в FAISS — эффективной библиотеке для поиска по сходству.

При поступлении запроса RAG-пайплайн извлекает наиболее релевантные векторы из хранилища FAISS и передаёт их вместе с запросом пользователя выбранной LLM. LLM объединяет извлечённый контекст и запрос, формируя обоснованный ответ с учётом контекста.

Такая архитектура гарантирует, что система опирается не только на общие знания LLM, но и на собственную коллекцию документов пользователя, делая ответы точными и предметно-ориентированными.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ Возможности
- **Лёгкий и быстрый** — разработан для быстрого прототипирования с минимальными зависимостями.  
- **Настраиваемый пайплайн** — гибкие компоненты для построения и расширения RAG-процессов.  


### 📂 Структура проекта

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





### ⚡ Быстрый старт

Клонируйте репозиторий

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

Создайте и активируйте виртуальное окружение.
Для управления зависимостями рекомендуется использовать `conda`.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

Установите зависимости

```
pip install -r requirements.txt
```

Создайте файл `.env` в корневом каталоге проекта и добавьте свои API-ключи (например, OpenAI или других провайдеров LLM). Вы также можете использовать другие модели, реализовав соответствующий класс в `/llm`.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

Поместите исходные документы в папку `data/raw`

```
data/raw/text
  ├── example.txt
  └── ...
```

Отредактируйте файл `config.yaml`, обновив `data_dir`, а также `index_path` и `meta_path` в разделе `faiss`.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

Постройте векторное хранилище

```
python scripts/build_vectorstore.py
```
Это прочитает файлы в `data/raw` и создаст векторный индекс, сохранённый в:

```
data/store/
```

Запустите QA (интерактивный режим)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 Демо
Я провёл простой эксперимент.
Я поместил файл `test.json` в `data/raw/rag-mini-bioasq`, содержащий 30 профессиональных медицинских записей.
Пример элемента данных выглядит так:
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

Отредактируйте файл `config.yaml`, обновив `data_dir`, а также `index_path` и `meta_path` в разделе `faiss`.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

выполнил следующие команды:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

Результаты выглядят следующим образом:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
Очевидно, что RAG эффективен.  
Результаты эксперимента были сохранены в `log/rag-mini-bioasq`.

### 🔥 Для начинающих

**Это самостоятельный учебный проект, созданный для обучения и практики.**

Если вы новичок в open source:
- Не переживайте! Этот проект задуман как дружелюбный для новичков 
- Вы можете начать с малого (обновить README, добавить комментарии, исправить небольшие баги) 
- Вы можете развивать этот проект, настраивать его под себя и даже использовать в рамках учебных заданий или личных практических проектов.🤪

### 🎉 Лицензия
Этот проект распространяется под лицензией Apache — подробности см. в файле [LICENSE](LICENSE).
