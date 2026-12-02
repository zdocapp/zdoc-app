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


### 🚀 简介

LilRAG 是一个轻量级的检索增强生成（RAG）框架，专为快速实验与便捷集成而设计。  
它提供了简洁的接口来连接检索器与大语言模型（LLM），帮助开发者构建将知识检索与生成式推理相结合的智能应用。  

---

在 LilRAG 中，用户可以在 `config.yaml` 中定义核心配置，包括文档存储路径、嵌入模型、FAISS 向量存储以及大语言模型（LLM）参数。

工作流程首先使用 `all-MiniLM-L6-v2` 嵌入模型将原始文档转换为稠密向量表示，随后将这些向量存入高效的相似度检索库 FAISS 中。

当发起查询时，RAG 流水线会从 FAISS 存储中检索最相关的向量，并将其与用户查询一并发送给选定的 LLM。LLM 结合检索到的上下文与用户查询，生成信息充分、上下文感知的回答。

这种设计确保系统不仅依赖 LLM 的通用知识，还能将回答建立在用户自有文档集合之上，从而使回答既准确又贴合特定领域。

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ 特性
- **轻量快速** — 依赖极少，专为快速原型开发而设计。  
- **可定制流水线** — 提供灵活的组件，用于构建和扩展 RAG 工作流。  


### 📂 项目结构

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





### ⚡ 快速开始

克隆仓库

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

创建并激活虚拟环境。
推荐使用 `conda` 管理依赖。

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

安装依赖

```
pip install -r requirements.txt
```

在项目根目录下创建 `.env` 文件并添加你的 API Key（例如 OpenAI 或其他 LLM 提供商）。只要你在 `/llm` 下实现相应的类，也可以使用其他模型。

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

将原始文档放入 `data/raw` 文件夹

```
data/raw/text
  ├── example.txt
  └── ...
```

修改 `config.yaml` 文件，相应更新 `data_dir` 以及 `faiss` 的 `index_path` 和 `meta_path`。

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

构建向量存储

```
python scripts/build_vectorstore.py
```
这会读取 `data/raw` 下的文件并生成向量索引，保存在：

```
data/store/
```

运行问答（交互式）

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 演示
我进行了一个简单的实验。
我在 `data/raw/rag-mini-bioasq` 下放置了一个 `test.json` 文件，其中包含 30 条专业医学知识条目。
其中一条数据示例如下：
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

修改 `config.yaml` 文件，相应更新 `data_dir` 以及 `faiss` 的 `index_path` 和 `meta_path`。

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

运行以下命令：
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

结果如下：
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
可以明显看出 RAG 是有效的。  
实验结果已记录在 `log/rag-mini-bioasq` 下。

### 🔥 面向初学者

**这是一个专为学习与实践而设计的独立教学项目。**

如果你是开源新手：
- 别担心！本项目专门面向初学者设计，非常友好 
- 你可以从小处着手（更新 README、添加注释、修复小 Bug） 
- 你可以在本项目基础上进行二次开发、定制，甚至将其用于课程作业或个人练习项目。🤪

### 🎉 许可证
本项目基于 Apache 许可证开源 — 详情请参阅 [LICENSE](LICENSE) 文件。
