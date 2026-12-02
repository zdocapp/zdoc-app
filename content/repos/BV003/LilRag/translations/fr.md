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


### 🚀 Introduction

LilRAG est un framework léger de Génération Augmentée par Récupération (RAG) conçu pour l'expérimentation rapide et une intégration facile.  
Il fournit une interface simple pour connecter des moteurs de recherche (retrievers) et des grands modèles de langage (LLM), permettant aux développeurs de créer des applications intelligentes qui associent recherche de connaissances et raisonnement génératif.  

---

Dans LilRAG, les utilisateurs peuvent définir les paramètres principaux dans `config.yaml`, notamment le chemin de stockage des documents, le modèle d'embedding, le magasin vectoriel FAISS et les paramètres du grand modèle de langage (LLM).

Le workflow commence par la conversion des documents bruts en représentations vectorielles denses à l'aide du modèle d'embedding `all-MiniLM-L6-v2`. Ces vecteurs sont ensuite stockés dans FAISS, une bibliothèque efficace de recherche par similarité.

Lorsqu'une requête est soumise, le pipeline RAG récupère les vecteurs les plus pertinents dans le magasin FAISS et les transmet, avec la requête de l'utilisateur, au LLM sélectionné. Le LLM intègre à la fois le contexte récupéré et la requête pour générer une réponse documentée et adaptée au contexte.

Cette conception garantit que le système ne s'appuie pas uniquement sur les connaissances générales du LLM, mais ancre également ses réponses dans la propre collection de documents de l'utilisateur, rendant les réponses à la fois précises et spécifiques au domaine.

---

- [Retrieval Augmented Generation](https://scriv.ai/guides/retrieval-augmented-generation-overview/)

### ✨ Fonctionnalités
- **Léger et rapide** — conçu pour le prototypage rapide avec un minimum de dépendances.  
- **Pipeline personnalisable** — des composants flexibles pour construire et étendre des workflows RAG.  


### 📂 Structure du projet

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





### ⚡ Démarrage rapide

Cloner le dépôt

```
git clone https://github.com/BV003/LilRag.git
cd LilRag
```

Créer et activer un environnement virtuel.
Nous recommandons d'utiliser `conda` pour la gestion des dépendances.

```
conda create -n lilrag python=3.10 -y
conda activate lilrag
```

Installer les dépendances

```
pip install -r requirements.txt
```

Créez un fichier `.env` à la racine du projet et ajoutez vos clés API (par ex. OpenAI ou d'autres fournisseurs de LLM). Vous pouvez également utiliser d'autres modèles, à condition d'implémenter la classe correspondante sous `/llm`.

```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```

Placez vos documents bruts dans le dossier `data/raw`

```
data/raw/text
  ├── example.txt
  └── ...
```

Modifiez votre fichier `config.yaml` en mettant à jour `data_dir`, ainsi que `index_path` et `meta_path` de `faiss` en conséquence.

```
data:
   data_dir: "data/raw/text/"

faiss:
   index_path: "data/store/text/faiss.index"
   meta_path: "data/store/text/meta.pkl"
```

Construire le magasin vectoriel

```
python scripts/build_vectorstore.py
```
Cela lira les fichiers sous `data/raw` et générera un index vectoriel stocké dans :

```
data/store/
```

Exécuter la QA (Interactif)

```
python scripts/run_qa.py --query "什么是 RAG？"
```

### 🧪 Démo
J'ai réalisé une expérience simple.
J'ai placé un fichier `test.json` sous `data/raw/rag-mini-bioasq`, qui contient 30 éléments de connaissances médicales spécialisées.
Un exemple d'élément de données est le suivant :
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

Modifiez votre fichier `config.yaml` en mettant à jour `data_dir`, ainsi que `index_path` et `meta_path` de `faiss` en conséquence.

```
data:
   data_dir: "data/raw/rag-mini-bioasq/"

faiss:
   index_path: "data/store/rag-mini-bioasq/faiss.index"
   meta_path: "data/store/rag-mini-bioasq/meta.pkl"
```

exécuté les commandes suivantes :
```
python scripts/build_vectorstore.py
python scripts/localtest.py
```

Les résultats sont les suivants :
```
=== Evaluation Results ===
No RAG: {'bleu_avg': 0.021502071709305383, 'rouge_l_f1_avg': 0.19045467608115832, 'bertscore_f1_avg': 0.17610591650009155}
With RAG: {'bleu_avg': 0.09911253919776065, 'rouge_l_f1_avg': 0.2799770875273718, 'bertscore_f1_avg': 0.21979865431785583}
```
Il apparaît clairement que le RAG est efficace.  
Les résultats expérimentaux ont été enregistrés sous `log/rag-mini-bioasq`.

### 🔥 Pour les débutants

**Ceci est un projet pédagogique indépendant, conçu pour l'apprentissage et la pratique.**

Si vous débutez dans l'open source :
- Pas d'inquiétude ! Ce projet est pensé pour être accessible aux débutants 
- Vous pouvez commencer petit (mettre à jour le README, ajouter des commentaires, corriger de petits bugs) 
- Vous pouvez vous appuyer sur ce projet, le personnaliser et même l'utiliser dans le cadre de vos travaux de cours ou de projets personnels d'entraînement.🤪

### 🎉 Licence
Ce projet est sous licence Apache — voir le fichier [LICENSE](LICENSE) pour plus de détails.
