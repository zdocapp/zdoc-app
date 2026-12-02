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


### 🚀 소개

LilRAG는 빠른 실험과 손쉬운 통합을 위해 설계된 경량 검색 증강 생성(RAG) 프레임워크입니다.  
리트리버(retriever)와 대규모 언어 모델(LLM)을 연결하는 간단한 인터페이스를 제공하여, 개발자가 지식 검색과 생성형 추론을 결합한 지능형 애플리케이션을 구축할 수 있도록 돕습니다.  

---

LilRAG에서는 문서 저장 경로, 임베딩 모델, FAISS 벡터 저장소, 대규모 언어 모델(LLM) 매개변수 등 핵심 설정을 `config.yaml`에 정의할 수 있습니다.

워크플로는 `all-MiniLM-L6-v2` 임베딩 모델을 사용하여 원본 문서를 밀집 벡터 표현으로 변환하는 것으로 시작합니다. 이 벡터들은 효율적인 유사도 검색 라이브러리인 FAISS에 저장됩니다.

질의가 들어오면 RAG 파이프라인은 FAISS 저장소에서 가장 관련성이 높은 벡터를 검색해 사용자 질의와 함께 선택된 LLM으로 전달합니다. LLM은 검색된 컨텍스트와 질의를 모두 통합하여 근거 있고 맥락을 반영한 답변을 생성합니다.

이러한 설계는 시스템이 LLM의 일반 지식에만 의존하지 않고 사용자 고유의 문서 컬렉션에 근거해 응답하도록 보장하여, 정확하고 도메인에 특화된 답변을 제공합니다.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ 주요 기능
- **가볍고 빠름** — 최소한의 의존성으로 빠른 프로토타이핑이 가능하도록 설계되었습니다.  
- **맞춤형 파이프라인** — RAG 워크플로를 구축하고 확장할 수 있는 유연한 컴포넌트를 제공합니다.  


### 📂 프로젝트 구조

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





### ⚡ 빠른 시작

저장소 클론

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

가상 환경 생성 및 활성화.
의존성 관리를 위해 `conda` 사용을 권장합니다.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

의존성 설치

```
pip install -r requirements.txt
```

프로젝트 루트 디렉터리에 `.env` 파일을 생성하고 API 키(예: OpenAI 또는 기타 LLM 공급자)를 추가하세요. `/llm` 아래에 해당 클래스를 구현하면 다른 모델도 사용할 수 있습니다.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

원본 문서를 `data/raw` 폴더에 배치하세요

```
data/raw/text
  ├── example.txt
  └── ...
```

`config.yaml` 파일에서 `data_dir`과 `faiss`의 `index_path`, `meta_path`를 알맞게 수정하세요.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

벡터 저장소 구축

```
python scripts/build_vectorstore.py
```
이 명령은 `data/raw` 아래의 파일을 읽어 다음 경로에 저장되는 벡터 인덱스를 생성합니다:

```
data/store/
```

QA 실행 (대화형)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 데모
간단한 실험을 진행했습니다.
`data/raw/rag-mini-bioasq` 아래에 30개의 전문 의학 지식 항목이 담긴 `test.json` 파일을 배치했습니다.
데이터 항목 예시는 다음과 같습니다:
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

`config.yaml` 파일에서 `data_dir`과 `faiss`의 `index_path`, `meta_path`를 알맞게 수정하세요.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

다음 명령어를 실행했습니다:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

결과는 다음과 같습니다:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
RAG가 효과적임을 분명히 확인할 수 있습니다.  
실험 결과는 `log/rag-mini-bioasq` 아래에 기록되었습니다.

### 🔥 입문자를 위해

**이 프로젝트는 학습과 실습을 위해 만들어진 독립적인 교육용 프로젝트입니다.**

오픈 소스가 처음이더라도:
- 걱정하지 마세요! 이 프로젝트는 초보자에게 친화적으로 구성되어 있습니다 
- 작은 작업부터 시작할 수 있습니다(README 업데이트, 주석 추가, 작은 버그 수정 등) 
- 이 프로젝트를 기반으로 확장하거나 커스터마이징하고, 수업 과제나 개인 연습 프로젝트의 일부로도 활용할 수 있습니다.🤪

### 🎉 라이선스
이 프로젝트는 Apache 라이선스에 따라 배포됩니다 — 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.
