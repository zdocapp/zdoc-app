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


### 🚀 はじめに

LilRAG は、迅速な実験と容易な統合を目的として設計された軽量な Retrieval-Augmented Generation（RAG）フレームワークです。  
リトリーバーと大規模言語モデル（LLM）を接続するためのシンプルなインターフェースを提供し、知識検索と生成的推論を組み合わせたインテリジェントなアプリケーションを開発者が構築できるようにします。  

---

LilRAG では、ドキュメントの保存パス、埋め込みモデル、FAISS ベクトルストア、大規模言語モデル（LLM）のパラメーターなどのコア設定を `config.yaml` で定義できます。

ワークフローは、`all-MiniLM-L6-v2` 埋め込みモデルを使用して生のドキュメントを高密度ベクトル表現に変換することから始まります。これらのベクトルは、高速な類似度検索ライブラリである FAISS に保存されます。

クエリが発行されると、RAG パイプラインは FAISS ストアから最も関連性の高いベクトルを取得し、ユーザーのクエリとともに選択された LLM へ渡します。LLM は取得したコンテキストとクエリの双方を統合し、根拠のあるコンテキスト認識型の回答を生成します。

この設計により、システムは LLM の一般的な知識だけに頼るのではなく、ユーザー自身のドキュメントコレクションに基づいて回答を生成するため、正確でドメイン特化型の回答が得られます。

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ 特徴
- **軽量かつ高速** — 最小限の依存関係で迅速なプロトタイピングが行えるよう設計されています。  
- **カスタマイズ可能なパイプライン** — RAG ワークフローを構築・拡張するための柔軟なコンポーネントを備えています。  


### 📂 プロジェクト構成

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





### ⚡ クイックスタート

リポジトリをクローンします

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

仮想環境を作成して有効化します。
依存関係の管理には `conda` の使用を推奨します。

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

依存関係をインストールします

```
pip install -r requirements.txt
```

プロジェクトのルートディレクトリに `.env` ファイルを作成し、API キー（OpenAI や他の LLM プロバイダーなど）を追加します。`/llm` 配下に対応するクラスを実装すれば、他のモデルも使用できます。

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

生のドキュメントを `data/raw` フォルダーに配置します

```
data/raw/text
  ├── example.txt
  └── ...
```

`config.yaml` ファイルの `data_dir`、および `faiss` の `index_path` と `meta_path` を状況に合わせて更新します。

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

ベクトルストアを構築します

```
python scripts/build_vectorstore.py
```
これにより `data/raw` 配下のファイルが読み込まれ、以下の場所に保存されるベクトルインデックスが生成されます:

```
data/store/
```

QA を実行します（対話形式）

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 デモ
簡単な実験を行いました。
`data/raw/rag-mini-bioasq` 配下に、30 件の専門的な医学知識アイテムを含む `test.json` ファイルを配置しました。
データアイテムの例は次のとおりです:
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

`config.yaml` ファイルの `data_dir`、および `faiss` の `index_path` と `meta_path` を状況に合わせて更新します。

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

次のコマンドを実行しました:
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

結果は次のとおりです:
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
RAG が有効であることは明らかです。  
実験結果は `log/rag-mini-bioasq` 配下に記録されました。

### 🔥 初心者の方へ

**これは学習と実践のために作られた独立した教育用プロジェクトです。**

オープンソースが初めての方でも:
- ご心配なく！このプロジェクトは初心者にやさしい設計になっています 
- 小さなことから始められます（README の更新、コメントの追加、小さなバグ修正など） 
- このプロジェクトをベースに拡張・カスタマイズしたり、授業の課題や個人の練習プロジェクトとして活用したりすることもできます。🤪

### 🎉 ライセンス
本プロジェクトは Apache ライセンスの下で公開されています — 詳細は [LICENSE](LICENSE) ファイルをご覧ください。
