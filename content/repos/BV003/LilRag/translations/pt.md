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


### 🚀 Introdução

LilRAG é um framework leve de Geração Aumentada por Recuperação (RAG) projetado para experimentação rápida e integração fácil.  
Ele fornece uma interface simples para conectar recuperadores e grandes modelos de linguagem (LLMs), permitindo que desenvolvedores criem aplicações inteligentes que combinam recuperação de conhecimento com raciocínio generativo.  

---

No LilRAG, os usuários podem definir as configurações principais no `config.yaml`, incluindo o caminho de armazenamento de documentos, o modelo de embeddings, o armazenamento vetorial FAISS e os parâmetros do modelo de linguagem (LLM).

O fluxo de trabalho começa convertendo documentos brutos em representações vetoriais densas usando o modelo de embeddings `all-MiniLM-L6-v2`. Esses vetores são então armazenados no FAISS, uma biblioteca eficiente para busca por similaridade.

Quando uma consulta é feita, o pipeline RAG recupera os vetores mais relevantes do armazenamento FAISS e os envia, junto com a consulta do usuário, ao LLM selecionado. O LLM integra tanto o contexto recuperado quanto a consulta para gerar uma resposta fundamentada e sensível ao contexto.

Esse design garante que o sistema não dependa apenas do conhecimento geral do LLM, mas também fundamente suas respostas na própria coleção de documentos do usuário, tornando as respostas precisas e específicas para o domínio.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ Recursos
- **Leve e rápido** — projetado para prototipagem rápida com dependências mínimas.  
- **Pipeline personalizável** — componentes flexíveis para construir e estender fluxos de trabalho RAG.  


### 📂 Estrutura do projeto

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





### ⚡ Início rápido

Clonar o repositório

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

Criar e ativar o ambiente virtual.
Recomendamos usar `conda` para gerenciamento de dependências.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

Instalar dependências

```
pip install -r requirements.txt
```

Crie um arquivo `.env` no diretório raiz do projeto e adicione suas chaves de API (por exemplo, OpenAI ou outros provedores de LLM). Você também pode usar outros modelos, desde que implemente a classe correspondente em `/llm`.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

Coloque seus documentos brutos na pasta `data/raw`

```
data/raw/text
  ├── example.txt
  └── ...
```

Modifique seu arquivo `config.yaml` atualizando `data_dir` e os campos `index_path` e `meta_path` do `faiss` conforme necessário.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

Construir o armazenamento vetorial

```
python scripts/build_vectorstore.py
```
Isso lerá os arquivos em `data/raw` e gerará um índice vetorial armazenado em:

```
data/store/
```

Executar QA (Interativo)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 Demonstração
Realizei um experimento simples.
Coloquei um arquivo `test.json` em `data/raw/rag-mini-bioasq`, que contém 30 itens de conhecimento médico profissional.
Um exemplo de item de dados é o seguinte:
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

Modifique seu arquivo `config.yaml` atualizando `data_dir` e os campos `index_path` e `meta_path` do `faiss` conforme necessário.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

executei os seguintes comandos:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

Os resultados são os seguintes:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
Fica evidente que o RAG é eficaz.  
Os resultados experimentais foram registrados em `log/rag-mini-bioasq`.

### 🔥 Para iniciantes

**Este é um projeto educacional independente, criado para aprendizado e prática.**

Se você é novo em código aberto:
- Não se preocupe! Este projeto foi pensado para ser amigável para iniciantes 
- Você pode começar aos poucos (atualizar o README, adicionar comentários, corrigir pequenos bugs) 
- Você pode construir sobre este projeto, personalizá-lo e até usá-lo como parte de trabalhos de curso ou projetos pessoais de prática.🤪

### 🎉 Licença
Este projeto está licenciado sob a Licença Apache — consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
