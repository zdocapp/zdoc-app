<div align="center">
  <h1>✨ Awesome AI for Science (AI4Science) ✨</h1>
  
  <img src="assets/banner.jpg" alt="Awesome AI for Science Banner" width="100%">
  
  <p align="center">
    모든 분야에서 <strong>과학적 발견</strong>을 가속하는 뛰어난 AI 도구, 라이브러리, 논문, 데이터셋, 프레임워크를 엄선한 목록입니다.
  </p>
  
  <!-- Keep these links. Translations will automatically update with the README. -->
  <p align="center">
    <a href="https://zdoc.app/de/ai-boost/awesome-ai-for-science">Deutsch</a> | 
    <a href="https://zdoc.app/en/ai-boost/awesome-ai-for-science">English</a> | 
    <a href="https://zdoc.app/es/ai-boost/awesome-ai-for-science">Español</a> | 
    <a href="https://zdoc.app/fr/ai-boost/awesome-ai-for-science">français</a> | 
    <a href="https://zdoc.app/ja/ai-boost/awesome-ai-for-science">日本語</a> | 
    <a href="https://zdoc.app/ko/ai-boost/awesome-ai-for-science">한국어</a> | 
    <a href="https://zdoc.app/pt/ai-boost/awesome-ai-for-science">Português</a> | 
    <a href="https://zdoc.app/ru/ai-boost/awesome-ai-for-science">Русский</a> | 
    <a href="https://zdoc.app/zh/ai-boost/awesome-ai-for-science">中文</a>
  </p>
  
  <p align="center">
    <a href="https://awesome.re"><img src="https://awesome.re/badge.svg" alt="Awesome"></a>
    <a href="https://opensource.org/license/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/stars/ai-boost/awesome-ai-for-science.svg?style=social&label=Star" alt="GitHub stars"></a>
    <a href="https://github.com/ai-boost/awesome-ai-for-science"><img src="https://img.shields.io/github/forks/ai-boost/awesome-ai-for-science.svg?style=social&label=Fork" alt="GitHub forks"></a>
  </p>
</div>

> AI는 신약 개발과 소재 설계부터 기후 모델링, 천체물리학에 이르기까지 과학 연구를 근본적으로 바꾸고 있습니다. 이 저장소는 연구자들이 자신의 연구에 AI를 활용할 수 있도록 가장 좋은 자료를 모아 둔 곳입니다.

## 📚 목차

- [🧪 연구를 위한 AI 도구](#-ai-tools-for-research)
- [📄 논문→포스터 / 슬라이드 / 그래피컬 초록](#-paperposter--slides--graphical-abstract)
- [📊 차트 이해와 생성](#-chart-understanding--generation)
- [🔄 논문-투-코드와 재현성](#-paper-to-code--reproducibility)
- [📋 과학 문서 처리와 파싱](#-scientific-documentation--parsing)
- [🧰 연구 워크벤치와 플러그인](#-research-workbench--plugins)
- [🕸 지식 추출과 학술 지식 그래프](#-knowledge-extraction--scholarly-kgs)
- [🤖 연구 에이전트와 자율 워크플로](#-research-agents--autonomous-workflows)
- [🏷 데이터 라벨링과 큐레이션](#-data-labeling--curation)
- [⚗ 과학 머신러닝](#-scientific-machine-learning)
- [📖 논문과 리뷰](#-papers--reviews)
- [🔬 분야별 응용](#-domain-specific-applications)
  - [🧬 생물학과 의학](#-biology--medicine)
  - [⚛ 화학과 소재](#-chemistry--materials)  
  - [🌌 물리학과 천문학](#-physics--astronomy)
  - [🌍 지구·기후 과학](#-earth--climate-science)
  - [🌾 농업과 생태학](#-agriculture--ecology)
  - [🧠 사회과학](#-social-sciences)
  - [🏗 공학과 인공 환경](#-engineering--built-environment)
- [🤖 과학을 위한 기반 모델](#-foundation-models-for-science)
- [📈 데이터셋과 벤치마크](#-datasets--benchmarks)
- [💻 컴퓨팅 프레임워크](#-computing-frameworks)
- [🎓 교육 자료](#-educational-resources)
- [🏛 연구 커뮤니티](#-research-communities)
- [📚 관련 Awesome 목록](#-related-awesome-lists)

---
## 🧪 연구를 위한 AI 도구

### 문헌 및 지식 관리
- [Semantic Scholar](https://www.semanticscholar.org/) - AI 기반 학술 검색 (Allen AI)
- [arXiv](https://arxiv.org/) - 전자 프리프린트와 포스트프린트의 오픈 액세스 저장소
- [OpenAlex](https://openalex.org/) - 학술 논문과 저자의 공개 카탈로그
- [CORE](https://core.ac.uk/) - 오픈 액세스 연구 논문 통합 검색 서비스
- [Connected Papers](https://www.connectedpapers.com/) - 인용 네트워크와 의미적 유사성을 통해 학술 논문을 탐색하고 연관 연구를 발견하도록 돕는 AI 기반 시각화 그래프
- [PaSa (ByteDance)](https://github.com/bytedance/pasa) - 대규모 언어 모델 기반의 고도화된 논문 검색 에이전트입니다. 검색 도구 호출, 논문 읽기, 참고문헌 선별을 자율적으로 수행하여 복잡한 학술 질의에 대해 포괄적이고 정확한 결과를 제공합니다 (1.5K+ 스타, Apache 2.0, 2024)
- [paper-search-mcp](https://github.com/openags/paper-search-mcp) - 여러 오픈 소스(arXiv, PubMed, bioRxiv, Semantic Scholar, OpenAlex, CORE, Europe PMC 등)에서 학술 논문을 검색하고 내려받기 위한 MCP 서버, CLI, 에이전트 스킬입니다. 중복이 제거된 LLM 친화적 통합 검색과 오픈 액세스 우선 다운로드 폴백 체인을 제공합니다 (OpenAGS, 1.9K+ 스타, MIT License, 2025)
- [Academic Paper Search](https://github.com/wp-a/nature-academic-search) - Codex, Claude Code, DeepSeek 에이전트를 위한 다중 소스 문헌 검색 스킬 겸 MCP 서버로, CrossRef, PubMed, arXiv, OpenAlex, Europe PMC를 질의하며 중복 제거, MeSH 지원, 인용 검증, 감사 가능한 참고문헌 내보내기를 제공합니다 (371+ 스타, MIT License, 2026)
- [SixSentences](https://github.com/SixSentences/sixsentences) - 문헌 검색, 중복 제거, 스크리닝, 데이터 분석, 원고 작성을 하나의 프로젝트에서 추적 가능한 출처와 함께 관리하는 셀프 호스팅 연구 워크스페이스입니다. 불리언 질의는 SQL로 컴파일되어 버전 관리되는 로컬 Parquet 스냅샷에 오프라인으로 실행되므로, 같은 검색을 다시 실행하면 항상 같은 레코드 집합이 나옵니다 (Apache-2.0, 2026)
- [Lacuna Research MCP](https://github.com/tiptreesystems/lacuna-research-mcp) - Lacuna를 위한 읽기 전용 MCP 서버입니다. Lacuna는 약 230만 건의 ML 및 AI 논문을 저자, 연구 방향, 25,000건 이상의 생성된 연구 가설과 연결한 무료 지식 그래프이며, 호스팅 엔드포인트는 계정이나 API 키가 필요하지 않습니다 (Tiptree Systems, MIT License, 2026)
- [Scholar Feed MCP](https://github.com/YGao2005/scholar-feed-mcp) - 60만 건 이상의 CS/AI 논문 코퍼스를 양방향 인용 그래프 추적, 섹션 단위 전문 읽기, 의미 임베딩, BibTeX 내보내기와 함께 검색하는 MCP 서버입니다. npx로 로컬에서 실행하거나 무료 익명 티어가 있는 호스팅 엔드포인트를 사용할 수 있습니다 (YGao2005, 14+ 스타, MIT License, 2026)
- [SummarizePaper](https://github.com/summarizepaper/summarizepaper) - arXiv, bioRxiv, medRxiv 논문을 요약하는 오픈 소스 사이트로, 논문 Q&A, 분야별 일일 알림, 참고문헌 점검 기능을 제공합니다 (317+ 스타, MIT License, 2023)
- [Paper Radar](https://github.com/Eliot5566/JEV-Paper-Radar) - 새로 나온 arXiv, bioRxiv/medRxiv, PubMed 논문을 평이한 언어로 기술된 연구 관심사에 비추어 점수화하고, HTML/CSV/JSON 내보내기와 RSS 피드를 갖춘 일일 순위 읽기 목록을 공개합니다. Claude 스킬과 CLEF TAR 2019의 Cochrane 리뷰 12편으로 평가한 체계적 문헌고찰 스크리닝 모드도 포함합니다 (47+ 스타, MIT License, 2026)
- [Knovum](https://github.com/madebyzan/knovum) - 노트, PDF, 녹음 파일을 함께 보관하는 로컬 우선 연구 워크스페이스로, 답변이 정확한 페이지·문단 또는 타임스탬프를 인용하며 원본이 수정되면 인용이 오래된(stale) 상태로 표시됩니다(MIT License, 2026)
- [paper-research](https://github.com/justluan1/paper-research) - 실제 논문 탐색(arXiv, OpenAlex, Crossref, OpenReview, Europe PMC), 1~3홉 인용 스노우볼링, 철회 탐지, 검증된 7열 연구 공백 매핑 보고서, BibTeX/RIS/CSV/PRISMA 2020 내보내기를 제공하는 무의존성 Python 3.10+ 표준 라이브러리 CLI 및 SKILL.md 워크플로로, 결정론적 초안 인용 검사와 CI의 오프라인 단위 테스트 96개를 포함합니다 (3+ 스타, MIT License, 2026)

### 데이터 분석 및 시각화
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 자연어를 활용한 대화형 데이터 분석
- [DeepAnalyze](https://github.com/ruc-datalab/DeepAnalyze) - 자율 데이터 과학을 위한 최초의 에이전틱 LLM으로, 데이터에서 분석가 수준의 보고서까지 엔드투엔드 파이프라인을 제공합니다
- [AutoViz](https://github.com/AutoViML/AutoViz) - 최소한의 코드로 수행하는 자동 데이터 시각화
- [Origin MCP](https://github.com/Ge-Shun/origin-mcp) - COM 자동화를 통해 AI 어시스턴트가 Windows의 라이선스 Origin/OriginPro 설치 환경을 제어할 수 있도록 하는 로컬 MCP 서버: 측정 불확도 열을 활용한 가중 곡선 피팅, 학술지 너비의 플롯 내보내기, 재현 가능한 그림 반복 작업을 위한 편집 가능한 Origin 프로젝트 보존 기능 제공 (192+ 스타, MIT License, 활발히 유지보수 중, 2026)
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 표준화된 차트 명세를 통한 안전한 텍스트-시각화 변환

### 데이터 라벨링 및 주석
- [Label Studio](https://github.com/heartexlabs/label-studio) - 다양한 유형의 데이터 라벨링 및 주석 도구
- [Snorkel](https://github.com/snorkel-team/snorkel) - 프로그래밍 방식의 데이터 라벨링과 약한 지도학습

### 연구 워크벤치 및 플러그인
- [Claude Scientific Skills](https://github.com/K-Dense-AI/claude-scientific-skills) - 바이오인포매틱스, 케모인포매틱스, 임상 연구, 머신러닝, 재료과학에 걸친 Claude AI용 125개 이상의 즉시 사용 가능한 과학 스킬 모듈 모음입니다
- [GDM Science Skills](https://github.com/google-deepmind/science-skills) - Google DeepMind의 공식 에이전틱 과학 스킬 모음으로, 더 나은 그라운딩과 높은 토큰 효율로 과학 워크플로를 가속하며 AlphaGenome, AFDB, UniProt 등 30개 이상의 데이터베이스와 도구의 통찰을 통합합니다 (2026)
- [Scientific Agent Skills](https://github.com/K-Dense-AI/scientific-agent-skills) - 어떤 AI 에이전트든 AI Scientist로 바꿔 줍니다. 과학 분야 1위 Agent Skills 라이브러리로 140개 이상의 즉시 사용 가능한 스킬과 생물학, 화학, 의학, 신약 개발을 아우르는 100개 이상의 과학 데이터베이스를 제공합니다. Cursor, Claude Code, Codex, Antigravity 및 개방형 Agent Skills 표준과 호환됩니다 (K-Dense-AI, 26K+ 스타, 2025)
- [SciAgent-Skills](https://github.com/jaechang-hits/SciAgent-Skills) - Claude Code와 AI 에이전트를 위한 바이오인포매틱스 및 생명과학 스킬 197종으로, BixBench에서 92.0% 정확도를 달성합니다. RNA-seq, 단일세포 분석, 신약 개발, 프로테오믹스 등을 다루며 OmicsHorizon을 구동합니다 (195+ 스타, 2026)
- [Medical Research Skills](https://github.com/aipoch/medical-research-skills) - 근거 분석, 프로토콜 설계, 오믹스·임상 데이터 분석, 학술 작성을 아우르는 550개 이상의 의학 연구 에이전트 스킬을 엄선한 라이브러리입니다. 각 스킬은 MedSkillAudit을 통해 검토되며 Claude Code, Codex, Open Code, OpenClaw 및 SKILL.md 호환 에이전트에서 사용할 수 있습니다 (AIPOCH, 1.2K+ 스타, MIT License, 2026)
- [bioSkills](https://github.com/GPTomics/bioSkills) - AI 코딩 에이전트(Claude Code, OpenAI Codex, Google Gemini, OpenCode, OpenClaw)를 기본적인 서열 조작부터 단일세포 RNA-seq, 집단유전학 같은 고급 분석까지 일반적인 바이오인포매틱스 워크플로로 안내하는 SKILLS.md 모음입니다. Bio-Task Bench 데이터셋으로 평가되었습니다 (GPTomics, 969+ 스타, MIT License, 2026)

---

## 📄 논문→포스터 / 슬라이드 / 그래피컬 초록

### 포스터 생성
- [Paper2Poster](https://github.com/Paper2Poster/Paper2Poster) - Parser-Planner-Painter 아키텍처를 갖춘 멀티 에이전트 시스템으로, `paper.pdf`를 편집 가능한 `poster.pptx`로 변환하며 GPT-4o보다 87% 적은 토큰으로 더 나은 성능을 냅니다
- [mPLUG-PaperOwl](https://github.com/X-PLUG/mPLUG-DocOwl) - 과학 차트와 도해의 이해 및 생성을 위한 멀티모달 LLM
- [VASP](https://github.com/WTHH031230/VASP) - 의미-기하 분리를 적용한 시각 앵커 기반 포스터 생성 에이전트입니다. SemParser가 PDF에서 그림과 표를 손실 없이 추출하고 VisComposer가 DOM으로 검증된 레이아웃을 합성하며, 인쇄 가능한 PDF와 편집 가능한 PPTX를 내보냅니다. Claude Code/Codex/Cursor용 에이전트 스킬도 바로 사용할 수 있습니다 (ICLR 2027, arXiv 2611.36048, MIT)

### 슬라이드 및 프레젠테이션 생성
- [Auto-Slides](https://auto-slides.github.io/) - 학술 논문을 고품질 프레젠테이션 슬라이드로 바꾸는 멀티 에이전트 방식으로, 대화형 수정을 지원합니다
- [PPTAgent](https://github.com/icip-cas/PPTAgent) - 텍스트에서 슬라이드를 생성하는 수준을 넘어 PPTEval 다차원 평가를 제공합니다 (EMNLP 2025)
- [paper2slides](https://github.com/takashiishida/paper2slides) - LLM을 사용해 arXiv 논문을 Beamer 슬라이드로 변환합니다
- [PaperToSlides](https://github.com/jxtse/PaperToSlides) - 학술 논문(PDF)을 프레젠테이션 슬라이드로 자동 변환하는 AI 도구입니다
- [pdf2slides](https://github.com/ha0ranyu/pdf2slides) - 세 줄의 코드로 PDF 파일을 편집 가능한 슬라이드로 변환합니다
- [SlideDeck AI](https://github.com/barun-saha/slide-deck-ai) - 문서나 주제로부터 생성형 AI와 함께 PowerPoint 프레젠테이션을 만듭니다
- [AI Multi-Agent Presentation Builder](https://github.com/Azure-Samples/ai-multi-agent-presentation-builder) - Azure Semantic Kernel 기반 멀티 에이전트 PPT 생성 참조 구현입니다
- [SlideMuse](https://github.com/helloo1568/slidemuse) - 논문, PDF, 보고서를 시각적으로 통일된 이미지 기반 슬라이드 덱으로 변환한 뒤, 필요에 따라 기본 텍스트·표·차트와 독립적으로 교체 가능한 이미지 레이어를 갖춘 객체 단위 편집 가능 PPTX로 재구성하는 Codex, Claude Code, WorkBuddy용 에이전트 스킬(325+ 스타, MIT 라이선스, 2026)

### 동영상 및 미디어 생성
- [Paper2Video](https://github.com/showlab/Paper2Video) - 과학 논문으로부터 동영상을 자동 생성하는 최초의 벤치마크입니다 (NeurIPS 2025)
- [paper2video](https://github.com/mett29/paper2video) - arXiv 연구 논문을 매력적인 프레젠테이션과 YouTube용 영상으로 변환합니다

### 웹사이트 및 인터랙티브 콘텐츠 생성
- [Paper2All](https://github.com/YuhangChen1/Paper2All) - 논문을 인터랙티브 웹사이트, 포스터, 멀티미디어 프레젠테이션으로 변환하는 AI 파이프라인으로, "Let's Make Your Paper Alive!" 철학을 따릅니다

### 그림 및 일러스트 생성
- [PaperBanana](https://github.com/dwzhu-pku/PaperBanana) - AI 과학자를 위한 자동 학술 일러스트 생성 도구로, VLM과 확산 모델을 활용한 반복적 개선을 통해 연구 논문을 출판 가능한 수준의 그림으로 변환합니다 (PKU & Google Research, 6.2K+ 스타, 2026)
- [Iris](https://github.com/JLSteenwyk/iris) - Claude Code, Codex, Cursor 및 70개 이상의 호환 클라이언트를 위한 17개 오픈소스 과학 시각화 에이전트 스킬 모음(28개의 로컬 Python 스크립트와 14개의 테스트 스위트 지원). 수치 검증이 포함된 데이터 기반 플로팅, 그래픽 초록, 모식도, Cell/Nature/Science 패널의 그래픽 재설계를 다루며, 저널 프리셋, 색각 접근성 감사, 명시적 검토 및 망각 기능을 갖춘 연구실별 영구 그림 스타일 메모리를 포함 (313+ stars, MIT License, 2026)

### 차트 및 시각화 생성  
*참고: 차트 이해와 코드 생성 전반을 다루는 도구는 [📊 차트 이해와 생성](#-chart-understanding--generation) 섹션을 참고하십시오*

---

## 📊 차트 이해와 생성

### 차트-투-코드 및 재현성
- [ChartCoder (ACL 2025)](https://aclanthology.org/2025.acl-long.363/) - 차트-투-코드 생성을 위한 멀티모달 LLM으로, 7B 모델이 더 큰 오픈소스 MLLM을 능가합니다
- [ChartAssistant / ChartAst (ACL 2024)](https://github.com/OpenGVLab/ChartAst) - 차트 이해와 추론을 위한 범용 모델
- [Chart-to-Text Datasets](https://github.com/vis-nlp/Chart-to-text) - 차트 설명 능력을 학습하기 위한 대규모 차트 요약 데이터셋
- [StructEval (TMLR 2025)](https://github.com/TIGER-AI-Lab/StructEval) - LLM이 생성한 구조적 출력(Matplotlib, Vega, SVG, TikZ, 웹 UI 코드)을 렌더링 기반 및 시각적 일관성 검사로 평가하는 벤치마크입니다 ([paper](https://openreview.net/forum?id=buDwV7LUA7), TIGER-AI-Lab)

### 과학적 시각화 도구
- [Chat2Plot](https://github.com/nyanp/chat2plot) - 표준화된 차트 명세를 통한 안전한 텍스트-시각화 변환
- [AutoViz](https://github.com/AutoViML/AutoViz) - 최소한의 코드로 수행하는 자동 데이터 시각화
- [PlotlyAI](https://plotly.com/ai/) - AI 기반 데이터 시각화 및 대시보드 생성
- [Flint (Microsoft)](https://github.com/microsoft/flint-chart) - AI 에이전트가 사람이 편집할 수 있는 간결한 명세에서 표현력 있고 세련된 차트를 만들 수 있게 하는 시각화 중간 언어입니다. 동일한 입력을 Vega-Lite, ECharts, Chart.js 전반의 30개 이상 차트 유형으로 컴파일하며 에이전트 연동용 MCP 서버도 제공합니다 (1.9K+ 스타, MIT License, 2026)

---
## 🔄 논문-투-코드와 재현성

### 자동 코드 생성
- [Paper2Code](https://github.com/going-doer/Paper2Code) - 머신러닝 연구 논문에서 실행 가능한 구현까지 자동화하는 코드 생성 (4.5K+ 스타, 2025)
- [Paper2Agent](https://github.com/jmiao24/Paper2Agent) - 연구 논문을 자동으로 인터랙티브 AI 에이전트로 전환하는 멀티 에이전트 시스템으로, MCP 서버 생성, 튜토리얼 자동 탐지, 벤치마크 추출을 포함합니다 (2.2K+ 스타, MIT License, 2025)
- [AutoP2C](https://arxiv.org/abs/2504.20115) - 학술 논문에서 실행 가능한 저장소를 생성하는 LLM 에이전트 프레임워크
- [ResearchCodeAgent](https://arxiv.org/abs/2504.20117) - 연구 방법론의 자동 코드화를 위한 멀티 에이전트 시스템
- [ToolMaker](https://huggingface.co/papers/2502.11705) - 코드가 포함된 논문을 호출 가능한 에이전트 도구로 변환합니다
- [celsus](https://github.com/0ywfe/celsus) - 자동 재현 검증을 위한 LLM 워크플로입니다. arXiv 논문의 LaTeX를 읽고, 보고된 모든 수치를 타입이 지정된 명세로 추출하고, 공개 데이터로 샌드박스에서 분석을 재구성한 뒤 평이한 언어로 판정(견고함/부분 일치/실패/검증 불가)을 내립니다. 모든 Chat Completions 엔드포인트에서 동작하는 모델 비종속 설계이며 기본값은 Meta Muse입니다(실행당 약 35분, 약 1.30 USD, 7+ 스타, AGPL-3.0, 2026)

### 실험 자동화
- [BioProBench](https://huggingface.co/datasets/GreatCaptainNemo/BioProBench) - 생물학 프로토콜과 절차 이해에 대한 LLM 성능을 자동 평가하는 종합 벤치마크
- [Alhazen](https://chanzuckerberg.github.io/alhazen/) - 과학 문서에서 실험 메타데이터와 프로토콜 정보를 추출합니다
- [Abaqus Agent](https://github.com/Tomsabay/abaqus_agent) - Abaqus FEA를 위한 로컬 시뮬레이션 QA, 물리 기반 계약 회귀, AI 기반 자동화 워크벤치로, 엔지니어링 명세를 재현 가능하게 해석된 모델로 변환하며 의심스러운 답변은 출력하지 않고 거부하는 결정론적 검증 게이트를 갖추고 있습니다 (29+ 스타, AGPL-3.0, 2026)

---

## 📋 과학 문서 처리와 파싱

### 고성능 문서 처리
- [MinerU (2024/2025)](https://github.com/opendatalab/MinerU) - 12억 파라미터의 SOTA 멀티모달 문서 파서로 GPT-4o를 능가하며 PDF를 LLM 친화적 Markdown/JSON으로 변환합니다
- [MinerU-Diffusion (OpenDataLab, ECCV 2026)](https://github.com/opendatalab/MinerU-Diffusion) - 자기회귀 디코딩을 블록 단위 병렬 확산 디코딩으로 대체하는 문서용 확산 OCR 프레임워크로, 과학 PDF의 고정밀 텍스트 인식을 가능하게 합니다 (613+ 스타, MIT License)
- [OpenDataLoader PDF (OpenDataLoader, 2025)](https://github.com/opendataloader-project/opendataloader-pdf) - AI용 데이터를 위한 오픈소스 PDF 파서로, 레이아웃 분석과 읽기 순서 감지를 갖추고 PDF를 Markdown/JSON/HTML/Tagged PDF로 변환합니다. 결정론적 바운딩 박스와 하이브리드 AI 모드로 추출 벤치마크 1위를 기록했습니다 (26K+ 스타, Apache 2.0)
- [PDF-Extract-Kit (2024)](https://github.com/opendatalab/PDF-Extract-Kit) - 레이아웃 감지, 수식 인식, OCR을 갖춘 고품질 PDF 콘텐츠 추출 종합 툴킷
- [Docling (IBM, AAAI 2025)](https://research.ibm.com/publications/docling-an-efficient-open-source-toolkit-for-ai-driven-document-conversion) - 다중 포맷(PDF/DOCX/PPTX/HTML/이미지)을 구조화 데이터(Markdown/JSON)로 변환하며 레이아웃 재구성과 표·수식 복원을 지원합니다
- [Nougat (Meta AI)](https://github.com/facebookresearch/nougat) - 학술 문서를 위한 신경 광학 이해 모델로, 수학 수식을 지원하며 과학 PDF를 Markdown으로 변환합니다
- [olmOCR (AllenAI)](https://github.com/allenai/olmocr) - 학술 PDF를 LLM 친화적 텍스트로 높은 정확도와 구조 충실도로 선형화하는 툴킷으로, 과학 문헌 추출에 최적화되어 있습니다
- [PaddleOCR 3.0 (2024/2025)](https://github.com/PaddlePaddle/PaddleOCR) - PP-StructureV3 기반 문서 파싱을 갖춘 고급 OCR로 정확도가 13% 향상되었고 80개 이상 언어를 지원합니다
- [PP-DocLayoutV4](https://github.com/omnidocai/PP-DocLayoutV4) - 공식 PaddlePaddle PP-DocLayoutV4 문서 레이아웃 모델(25개 클래스, 사점 박스, 관계 기반 읽기 순서)의 크로스 플랫폼 추론 포트로, ONNX Runtime(CPU/CUDA/DirectML/MIGraphX), OpenVINO 또는 PaddlePaddle을 Python CLI/API로 실행하며 병렬 Rust 크레이트와 JSON/시각화 출력을 제공합니다. 470개 arXiv 및 DocLayNet 페이지에서 손실·추가·재분류된 박스 없이 공식 Paddle Inference 영역을 재현하고, V100/Xeon에서 PaddleX의 PP-DocLayoutV3 기준 대비 1.32x/1.42x 처리량을 달성하며 PyPI와 crates.io에 배포됩니다 (2+ 스타, Apache-2.0, 2026)
- [Unstructured](https://github.com/Unstructured-IO/unstructured) - 복잡한 문서를 구조화된 포맷으로 변환하는 프로덕션급 ETL로, 오픈소스 API를 제공합니다
- [Marker](https://github.com/datalab-to/marker) - 표, 수식, 코드 블록에 특화된 고정밀 PDF→Markdown/JSON/HTML 변환으로 벤치마크 스크립트를 포함합니다
- [Chandra OCR 2 (datalab.to, 2026)](https://github.com/datalab-to/chandra) - 이미지와 PDF를 레이아웃 충실도가 높은 구조화 HTML/Markdown/JSON으로 변환하는 최신 OCR 모델로, 복잡한 표, 손글씨 메모, 수학 방정식, 양식, 90개 이상 언어에서 강점을 보입니다. 외부 olmOCR 벤치마크에서 선두를 기록하며, pip로 설치 가능한 `chandra-ocr` 패키지로 로컬 HuggingFace 및 vLLM 서버 추론을 제공합니다 (datalab.to, Marker를 만든 팀, 12.5K+ 스타, Apache 2.0 코드 / OpenRAIL-M 모델 라이선스)
- [ReadAnyDoc](https://github.com/arpitpatel25/ReadAnyDoc) - PDF, 스캔본, Office 파일을 블록별 바운딩 박스 출처 인용이 포함된 Markdown, JSON, 표로 변환하는 오픈소스 문서 파서로, Python 라이브러리, CLI, MCP 서버 또는 Reducto 호환 API를 통해 로컬 레이아웃/OCR 엔진과 교체 가능한 클라우드/로컬 비전 모델을 결합하며 olmOCR-bench 85.4점과 ExtractBench 연구 논문 68.4% 값 재현율을 기록(12+ 스타, Apache 2.0, 2026)
- [InkProof (2026)](https://github.com/nazeeh111/inkproof) - 과학 및 아카이브 표를 위한 로컬 우선 전사 검증 툴킷으로, 폰트 아틀라스 템플릿 적응과 픽셀 수준 반사실 검증을 사용해 OCR 판독 결과를 원본 페이지 픽셀과 대조·감사하며 PP-OCRv6와 Tesseract가 동일한 오답으로 일치하는 소수점 누락 같은 공통 인식기 오류를 잡아냅니다. 로컬 검토 워크벤치, Python API, CLI 및 재현 가능한 역사 문서 벤치마크 사례를 함께 제공합니다 (Apache 2.0)
- [S2ORC doc2json (AllenAI)](https://github.com/allenai/s2orc-doc2json) - 수백만 편의 논문을 대상으로 PDF/LaTeX/JATS를 표준화된 JSON으로 대규모 파싱합니다
- [GROBID](https://github.com/kermitt2/grobid) - 과학 문서에서 구조화된 메타데이터를 추출하는 머신러닝 소프트웨어
- [Science-Parse / SPv2 (AllenAI)](https://github.com/allenai/science-parse) - 과학 논문을 구조화된 필드(제목/저자/섹션/참고문헌)로 파싱합니다

### 프로덕션 파이프라인과 데이터 준비
- [IBM Data Prep Kit: PDF→Parquet](https://ibm.github.io/data-prep-kit/transforms/language/pdf2parquet/) - 최적화 구성을 갖춘 과학 문서 대규모 수집 파이프라인
- [Mozilla document-to-markdown](https://github.com/mozilla-ai/document-to-markdown) - 빠른 프로토타이핑을 위한 UI/CLI 데모가 포함된 Docling 기반 파싱

### 그림 및 표 추출
- [PDFFigures2](https://github.com/allenai/pdffigures2) - 과학 PDF에서 그림, 표, 캡션, 섹션 제목을 추출합니다
- [TableBank](https://github.com/doc-analysis/TableBank) - 사전학습 모델과 함께 제공되는 표 감지 및 인식을 위한 대규모 데이터셋

### 과학 텍스트 처리와 NLP
- [scispacy (AllenAI)](https://github.com/allenai/scispacy) - 과학 및 생의학 문서를 위한 완전한 spaCy 파이프라인과 모델로, 개체명 인식, 약어 해소, UMLS 연계를 통한 과학 문헌 텍스트 마이닝을 지원합니다 (1.9K+ 스타, Apache 2.0)

### 과학 문헌 RAG 및 분석
- [PaperFold](https://github.com/chenxiachan/paperfold) - 개요부터 축자적 발췌까지 5단계 시맨틱 줌을 제공하는 arXiv 리더로, AI 요약과 문단 단위로 연결된 답변을 제공합니다. 논문, 웹페이지, 파일, AI 답변을 구조화된 세부 단계로 접어 보여줍니다 (781+ 스타, Apache 2.0, 2026)
- [PaperQA2](https://github.com/future-house/paper-qa) - 인용 근거, 에이전틱 RAG, 모순 탐지를 갖춘 과학 PDF용 고정밀 RAG
- [OpenScholar](https://github.com/AkariAsai/OpenScholar) - 4,500만 편의 논문에서 과학 문헌을 종합하는 검색 증강 LM으로, 전문가 수준의 인용 정확도를 달성하고 ScholarQABench에서 GPT-4o를 5% 앞섭니다 (Nature 2026, UW & Ai2)
- [Valsci](https://github.com/bricee98/Valsci) - 과학적 주장 검증과 문헌 조사를 위한 셀프 호스팅 도구로, Semantic Scholar 검색, 계량서지학적 평가, LLM 기반 근거 종합을 결합해 대규모 검증 워크플로를 지원합니다
- [paper-reviewer](https://github.com/deep-diver/paper-reviewer) - arXiv 논문에서 종합적인 리뷰를 생성하고 이를 블로그 글로 변환합니다
- [STORM](https://github.com/stanford-oval/storm) - 다각적 질문, 웹 검색, 인용 기반 보고서 생성을 통해 위키백과 스타일의 장문 연구 글을 처음부터 종합하는 LLM 에이전트 시스템입니다. 인간과 LLM의 협업 지식 작업을 위한 Co-STORM 확장도 포함합니다 (Stanford OVAL, NAACL 2024 & EMNLP 2024)

---

## 🧰 연구 워크벤치와 플러그인

### 인터랙티브 연구 환경
- [BrainPilot](https://github.com/NeuroAIHub/BrainPilot) - 뇌과학 연구를 위한 오픈소스 멀티 에이전트 연구 플랫폼으로, 총괄 PI 에이전트가 문헌 검토, 연구 설계, 코딩, 데이터 분석, 작성, 감사 전문 에이전트를 지휘합니다. 모델 제공자 설정, 확장 가능한 스킬과 도구, 인간 감독, 검사 가능한 Graph of Trace를 갖추었으며 셀프 호스팅과 호스팅 클라우드를 모두 지원합니다 (NeuroAIHub, 1.1K+ 스타, AGPL-3.0, 2026)
- [Jupyter AI (JupyterLab Extension)](https://github.com/jupyterlab/jupyter-ai) - `%%ai` 매직과 사이드바 채팅 어시스턴트를 제공하는 공식 Jupyter 확장으로, 여러 모델 제공자와 로컬 추론을 연결합니다
- [Notebook Intelligence (NBI)](https://github.com/notebook-intelligence/notebook-intelligence) - 모든 LLM 제공자를 지원하는 에이전트 모드를 갖춘 JupyterLab용 AI 코딩 어시스턴트 (2025+)
- [Google Colab AI Features](https://colab.research.google.com/) - 데이터 과학 및 연구용 노트북을 위한 내장 AI 지원
- [OpenAI4S](https://github.com/PKU-YuanGroup/OpenAI4S) - Claude Science를 재현한과학 연구 에이전트와 워크벤치의 오픈소스 결합체로, JSON 기반 도구 제어를 영속적인 Python/R 코드-애즈-액션 커널과 연결하고 604개의 과학 스킬, MCP 커넥터, 샌드박스 로컬 실행, 다중 LLM 제공자 지원을 통해 엔드투엔드 과학 워크플로를 제공합니다 (PKU–YuanKong Intelligence, 377+ 스타, MIT License, 2026)
- [OpenBioMed](https://github.com/PharMolix/OpenBioMed) - 생의학 AI를 위한 오픈소스 플랫폼으로, 멀티모달 기반 모델(BioMedGPT, PharmolixFM, LangCell)을 에이전틱 워크플로와 45개 이상의 Claude Code 스킬로 연결해 신약 개발, 단백질 공학, 단일세포 오믹스 분석을 지원합니다 (PharMolix & Tsinghua AIR, 1K+ 스타, 2023-2026)
- [AutoR](https://github.com/AutoX-AI-Labs/AutoR) - 터미널 퍼스트 하네스와 로컬 브라우저 스튜디오를 갖춘 인간 중심 연구 OS로, 9단계 워크플로, 인간 승인 게이트, 재개/롤백 제어, 출판 지향 원고 패키징을 통해 연구 작업을 재현 가능한 산출물 기반 실행으로 전환합니다 (1K+ 스타, 2026)
- [Dr. Claw (EMNLP 2026 System Demonstration)](https://github.com/OpenLAIR/dr-claw) - 문헌 검토, 아이디어 도출, 실험, 학술 작성, 연구 산출물 제작을 위한 완전한 로컬 AI 연구 워크스페이스 (OpenLAIR, 1.2K+ 스타, 2026)
- [ScholarAIO](https://github.com/ZimoLiao/scholaraio) - 에이전트 비종속 연구 인프라로, AI 에이전트에 심층 PDF 파싱, 하이브리드 시맨틱/키워드 문헌 검색, 인용 그래프 분석, 주제 탐색, 학술 작성 워크플로를 위한 구조화된 학술 워크스페이스를 제공합니다. Claude Code, Codex, Cursor, Cline, AgentSkills.io와 기본 연동됩니다 (530+ 스타, MIT License, 2026)
- [BioMCP](https://github.com/genomoncology/biomcp) - PubMed/Europe PMC 문헌 검색, 유전자/변이/약물/질병/경로/단백질 기반 엔터티 피벗, 로컬 연구 분석, Claude Code/Codex 연동을 통합한 생의학 MCP 서버로 에이전틱 생의학 연구를 지원합니다 (531+ 스타, MIT License, 2025-2026)
- [MATLAB Agentic Toolkit](https://github.com/matlab/matlab-agentic-toolkit) - MATLAB MCP Server와 엄선된 스킬을 통해 AI 에이전트를 MATLAB에 연결하는 MathWorks 공식 툴킷입니다. 관용적 코드 생성, 테스트, 오류 진단을 갖춘 신뢰할 수 있는 엔지니어링·과학 워크플로를 Claude Code, GitHub Copilot, OpenAI Codex, Gemini CLI에서 구현합니다 (686+ 스타, BSD-3-Clause, 2026)
- [BioNeMo Agent Toolkit (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-agent-toolkit) - NVIDIA의 BioNeMo 스킬로 모든 AI 에이전트를 생명과학 전문가로 만들고, 신약 개발, 단백질 공학, 생체분자 설계의 에이전틱 워크플로를 가능하게 합니다 (329+ 스타, Apache 2.0 / CC-BY-4.0, 2026)
- [open-science](https://github.com/ai4s-research/open-science) - 과학자를 위한 로컬 오픈소스 AI 워크벤치로, Claude Science의 오픈 대안입니다 (이 목록의 메인테이너인 ai4s-research 제작, TypeScript, MIT, 2026)
- [OpenScience (Synthetic Sciences)](https://github.com/synthetic-sciences/openscience) - 과학 연구를 위한 오픈소스 AI 워크벤치로, 문헌 검토, 가설 생성, 코드 작성, 실험 실행, 데이터베이스 질의, 보고서 생성을 포함한 연구 주기를 자동화합니다. 290개 이상의 스킬, 전문화된 연구 에이전트, 브라우저 기반 워크스페이스를 제공합니다 (1453+ 스타, Apache 2.0, 2026)
- [Claude Scholar](https://github.com/Galaxy-Dawn/claude-scholar) - 학술 연구와 소프트웨어 개발을 위한 반자동 연구 어시스턴트로, 아이디어 도출, 코딩, 실험, 작성, 출판 전반에서 Claude Code, Codex CLI, Kimi Code CLI, OpenCode를 지원합니다 (Galaxy-Dawn, 4.5K+ 스타, MIT License, 2026)
- [K-Dense BYOK](https://github.com/K-Dense-AI/k-dense-byok) - 로컬에서 실행되는 무료 오픈소스 데스크톱 AI 연구 어시스턴트로, 자연어 요청을 실제 데이터 분석, 문헌 검색, 그림 생성, 원고 리뷰로 변환합니다. 149개의 과학 스킬, 326개의 워크플로 템플릿, 유전체학·단백질체학·신약 개발·재료과학 분야 229개의 데이터베이스와 함께 리빙 랩노트, 60개 이상의 과학 파일 미리보기, LaTeX 편집을 제공합니다 (K-Dense-AI, 908+ 스타, MIT License, 2026)
- [Science Superpowers (K-Dense-AI)](https://github.com/K-Dense-AI/science-superpowers) - AI 연구 에이전트를 위한 조합 가능한 계산과학 방법론 스킬로, 사전등록, 재현 가능한 워크스페이스, p-hacking과 HARKing을 막는 레드팀 리뷰에 중점을 둡니다. 서드파티 의존성이 없으며 모든 에이전트 하네스와 POSIX 셸에서 실행됩니다 (281+ 스타, MIT License, 2026)
- [Wisp Science](https://github.com/xuzhougeng/wisp-science) - Python/R, MCP 생물정보학 도구, SSH/WSL/GPU 런타임 환경, OpenAI/Anthropic 모델을 활용한 과학 계산용 로컬 퍼스트 오픈소스 데스크톱 AI 연구 워크벤치 (857+ 스타, 2026)
- [Academic Research Skills (ARS)](https://github.com/Imbad0202/academic-research-skills) - 심층 조사와 논문 작성부터 다각적 동료 심사, 수정, 최종화까지 학술 파이프라인 전반을 아우르는 대규모 Claude Code 스킬 모음입니다. 멀티 에이전트 팀, PRISMA 체계적 문헌고찰, 문체 보정, 주장 단위 인용 검증, 무결성 게이트, 휴먼 인 더 루프 안전장치를 갖추었습니다 (38K+ 스타, CC BY-NC 4.0, 2026)
- [Qinyan Academic Skills](https://github.com/LeonChaoX/qinyan-academic-skills) - 문헌 조사부터 학술 작성, 연구비 신청, 생물정보학, 신약 개발, 임상 연구, 머신러닝, 데이터 분석까지 학술 연구 전반을 위한 182개의 설치 가능한 AI 에이전트 스킬을 담은 다국어 엄선 라이브러리 (779+ 스타, MIT License, 2026)
- [Research Agent Skills](https://github.com/KalarisLabs/research-agent-skills) - 연구 생애주기 전반(문헌 검토, 가설, 실험 설계, 데이터 분석, 논문 작성, 인용 검증, 동료 심사)을 위한 280개 이상의 오픈소스 에이전트 스킬로, Claude Code, Codex, Cursor, Gemini CLI 및 모든 Agent Skills 하네스에서 사용할 수 있습니다 (KalarisLabs, 70+ 스타, 2026)
- [SkillOpt (Microsoft, 2026)](https://github.com/microsoft/SkillOpt) - 에이전트의 스킬 문서를 동결된 LLM을 위한 학습 가능한 파라미터로 취급하고, 점수가 매겨진 롤아웃과 홀드아웃 검증 게이트로 재사용 가능한 자연어 스킬을 반복 개선하는 텍스트 공간 옵티마이저입니다. 야간 자기 진화를 위한 SkillOpt-Sleep을 포함하며 Claude Code, Codex, Copilot, 직접 채팅 하네스에서 정확도를 향상시킵니다. 과학 에이전트 스킬 워크플로를 진화시키는 메타 도구입니다 (15.5K+ 스타, MIT License, PyPI)
- [Open Science (AIPOCH)](https://github.com/aipoch/open-science) - 재현 가능한 과학적 발견을 위한 오픈소스, 로컬, 모델 비종속 AI 연구 워크벤치입니다. Python/R 노트북 실행, 웹 검색, 과학 데이터 커넥터 호출, 검사 가능한 보고서·표·그림 생성을 셀프 호스팅 데스크톱 워크스페이스에서 수행합니다 (1.5K+ 스타, Apache 2.0, 2026)
- [OmicsClaw](https://github.com/TianGzlab/OmicsClaw) - 멀티오믹스 분석을 위한 로컬 대화형 AI 연구 파트너로, CLI, 데스크톱 앱, 95개 이상의 재현 가능한 스킬을 제공합니다. 원본 데이터는 로컬에 유지되고 자연어 요청은 Python/R/CLI 도구로 라우팅되며, 영속 메모리, 자율 분석 경로, 다중 방법 합의 워크플로를 갖추고 있습니다 (TianGzlab, 155+ 스타, Apache 2.0, 2026)
- [MedgeClaw](https://github.com/xjtulyc/MedgeClaw) - 생의학을 위한 오픈소스 AI 연구 어시스턴트로, 채팅으로 RNA-seq, 신약 개발, 임상 분석 등을 실행할 수 있습니다. OpenClaw와 Claude Code를 기반으로 140개의 K-Dense 과학 스킬, 실시간 대시보드, RStudio/JupyterLab 연동을 제공합니다 (xjtulyc, 669+ 스타, 2026)
- [Orkas](https://github.com/Orkas-AI/Orkas) - 오픈소스(MIT) 로컬 데스크톱 AI 워크포스로, Commander가 목표를 작업으로 분해하고 16개의 내장 전문 에이전트와 Claude Code, Codex, OpenCode 등 에이전트 CLI를 조율합니다. 프로젝트, 예약 자동화, 커넥터, 무료 macOS/Windows 앱을 제공합니다 (9K+ 스타, 2026)
- [ScienceDiscovery (openJiuwen)](https://github.com/openJiuwen-ai/sciencediscovery) - 에이전트가 문헌을 읽고 코드를 작성·실행하며 엔드투엔드 출처 추적(provenance)과 함께 실험을 수행하는 오픈소스, 로컬 우선 올인원 AI 연구 워크스페이스입니다. 과학용 MCP 커넥터가 API 연결 작업 없이 논문과 데이터셋을 가져오고, PDB 파일을 드롭하면 대화형 Mol* 3D 구조 뷰가 열리며, 자가 진화(RSI) 아티팩트 튜닝이 홀드아웃 검증 및 롤백과 함께 프로그램/파라미터를 자동 최적화하고, 모든 주장은 이를 생성한 실행·데이터셋·코드까지 추적됩니다 — 샌드박스화된 Python/R/shell 실행과 사용자 기기에 보관되는 모델 키를 제공합니다(openJiuwen, 325+ stars, Apache 2.0, 2026)
- [AutoSci (PKU-DAIR, arXiv 2026)](https://github.com/PKU-DAIR/AutoSci) - 하나의 영속적인 연구 공간에서 과학 연구 전 주기를 다루는 메모리 중심 오픈소스 연구 에이전트: 읽은 논문, 검증한 아이디어, 실행한 실험, 작성한 초안을 구조화된 로컬 Markdown 위키와 스킬 스위트(SciMem/SciFlow/SciDAG/SciEvolve)를 통해 프로젝트 전반에 걸쳐 보존하며, 프로젝트가 경쟁 방향으로 어떻게 분기하고 왜 최종 경로가 채택되었는지 추적하는 시각화 Research Tree를 제공합니다. 문헌 검색 및 정독, 아이디어 도출, 실험 설계, 자체 연구실 서버 및 Slurm 클러스터 실행(기존 Claude Code/Codex/Kimi Code/Antigravity 구독 활용), 결과 분석, 그림 제작, 논문 작성 및 리버틀까지 포괄합니다(PKU-DAIR, 1.7K+ 스타, MIT License, 2026)

### 문헌 관리 플러그인
- [llm-for-zotero](https://github.com/yilewang/llm-for-zotero) - Zotero에 깊이 통합된 연구 에이전트 시스템으로, 에이전트 모드, 스킬, 여러 모델 백엔드(OpenAI 호환, Claude Code, WebChat, Codex), MinerU PDF 파싱을 통해 문헌 Q&A, 요약, 그림 검증, 출처 비교를 지원합니다 (1.3K+ 스타, 2026)
- [PapersGPT for Zotero](https://github.com/papersgpt/papersgpt-for-zotero) - Zotero에서 여러 PDF에 대한 대화, 검색, 인용을 상용 모델 또는 로컬 모델(Ollama)로 수행하며 MCP 지원도 포함합니다
- [Zotero-GPT (MuiseDestiny)](https://github.com/MuiseDestiny/zotero-gpt) - Zotero에서 바로 문서 Q&A와 요약을 제공하는 대표적인 오픈소스 플러그인
- [Better BibTeX for Zotero](https://retorque.re/zotero-better-bibtex/) - 인용 키의 고급 관리와 LaTeX 연동

### 학술 작성과 협업
- [Notion AI](https://www.notion.so/product/ai) - AI 기반 연구 노트와 지식 관리
- [Obsidian Smart Connections](https://github.com/brianpetro/obsidian-smart-connections) - AI 기반 노트 연결과 연구 그래프 탐색
- [Research Rabbit](https://www.researchrabbit.ai/) - AI 기반 문헌 발견과 연구 네트워크 매핑
- [SciWrite](https://github.com/labarba/sciwrite) - 스탠퍼드 대학 강좌 *Writing in the Sciences*에서 정제한 AI 기반 과학 원고 수정 에이전트 스킬로, 명료성, 어조, 구조, 일관성, 무결성에 대한 5단계 편집 패스를 순차 적용합니다 (2026)
- [PaperSpine](https://github.com/WUBING2023/PaperSpine) - Claude Code, Codex, OpenClaw, Hermes CLI를 위한 동기 부여 기반 학술 작성 시스템으로, 우수 논문에서 학습해 근거를 인식한 중심 논증 청사진을 만들고 수정 매트릭스와 LaTeX 안전 감사를 통해 원고를 다듬습니다 (4.9K+ 스타, MIT License, 2026)
- [Claude Prism](https://github.com/delibae/claude-prism) - Claude 기반의 오프라인 퍼스트 과학 작성 환경으로, LaTeX, Python, 100개 이상의 과학 스킬을 로컬 실행, Zotero 연동, 프라이버시 중심 설계와 결합합니다 (2026)
- [ScholarCopilot (COLM 2025)](https://github.com/TIGER-AI-Lab/ScholarCopilot) - 검색과 생성을 함께 학습하는 오픈(Qwen2.5-7B) 학술 작성 지원 시스템으로, 50만 편의 논문 코퍼스에서 정확한 인용을 검색해 삽입하는 `[RET]` 토큰 출력을 학습하며 원클릭 BibTeX를 제공합니다. 공개 데이터, 모델 가중치, HuggingFace 라이브 데모와 함께 공개되었습니다 (TIGER-AI-Lab, 253+ 스타, MIT License, 2025)

---

## 🕸 지식 추출과 학술 지식 그래프

### 지식 그래프 구축
- [iText2KG](https://github.com/AuvaLab/itext2kg) - LLM을 활용한 증분적 지식 그래프 구축으로, 엔터티 추출과 Neo4j 시각화를 포함합니다
- [GraphGen](https://github.com/open-sciencelab/GraphGen) - LLM 파인튜닝을 위한 지식 그래프 기반 합성 데이터 생성으로, 과학 QA(GPQA-Diamond)와 수학적 추론(AIME)에서 강한 성과를 냅니다
- [KoPA](https://github.com/zjukg/KoPA) - LLM과 지식 그래프를 통합하기 위한 구조 인식 프리픽스 적응 (ACM MM 2024)
- [Scholarly KGQA](https://arxiv.org/abs/2311.09841) - 학술 지식 그래프에 대한 LLM 기반 질의응답 (ArXiv 논문)
- [SciAtlas](https://github.com/zjunlp/SciAtlas) - 문헌 기반 자동 과학 연구를 위한 대규모 지식 그래프이자 pip로 설치 가능한 클라이언트로, 논문, 저자, 기관, 게재지·학회, 키워드, 인용, 그리고 의학·사회과학·공학·컴퓨터과학·재료과학 등에 걸친 4단계 연구 분류 체계를 연결합니다 (ZJU NLP, arXiv 2026, 136+ 스타, MIT License)

### 지식 그래프 리소스
- [Awesome-LLM-KG](https://github.com/RManLuo/Awesome-LLM-KG) - LLM과 지식 그래프를 연결하는 연구를 모은 포괄적 컬렉션

---
## 🤖 연구 에이전트와 자율 워크플로

### 자율 연구 시스템 (2023-2025년 돌파구)
- [FunSearch (DeepMind, Nature 2023)](https://github.com/google-deepmind/funsearch) - LLM과 진화적 탐색을 결합해 새롭고 검증 가능한 과학적 발견을 이뤄낸 최초의 시스템으로, 조합론의 미해결 문제(cap set problem)를 해결하고 더 빠른 행렬 곱셈 알고리즘을 발견했습니다
- [AlphaTensor (DeepMind, Nature 2022)](https://github.com/google-deepmind/alphatensor) - 텐서 분해 게임을 통해 증명 가능하게 정확하고 더 빠른 행렬 곱셈 알고리즘을 발견하는 강화학습 에이전트입니다. 4x4 행렬에 대해 47회 곱셈 알고리즘(1969년 Strassen의 49회를 개선)을 찾아냈고, 14,236개 이상의 비동등 분해와 GPU 벤치마크 스크립트를 공개했습니다 (Google DeepMind, 2.9K+ 스타, Apache 2.0)
- [AlphaDev (DeepMind, Nature 2023)](https://github.com/google-deepmind/alphadev) - 알고리즘 발견을 1인용 게임으로 바꿔 기초 알고리즘을 처음부터 발견하는 심층 강화학습 에이전트입니다. 짧은 시퀀스에서 최대 70% 더 빠른 증명 가능하게 정확한 새 정렬 루틴과 개선된 해시 알고리즘을 발견했습니다. AlphaDev의 정렬 루틴은 수백만 개발자가 쓰는 C++ 표준 라이브러리 LLVM libc++에 포함되었습니다 (Google DeepMind, 공식 코드, 740+ 스타, Apache 2.0)
- [AlphaEvolve (Google DeepMind, 2025)](https://github.com/google-deepmind/alphaevolve) - 과학적·알고리즘적 발견을 위해 LLM과 자동 평가를 결합한 DeepMind 진화적 코딩 에이전트의 공식 최소 구현입니다. AlphaEvolve가 발견한 행렬 곱셈 지수의 새 상한(유리수 연산으로 엄격히 검증), 15개 미해결 수학 문제(cap set, 원 채우기, Erdős 최소 중첩, Heilbronn, kissing number)에 대한 검증용 Colab이 포함된 해, 행렬 곱셈 텐서의 계수 분해와 함께 공개되었습니다 (90+ 스타, Apache 2.0, 2026)
- [OpenEvolve](https://github.com/algorithmicsuperintelligence/openevolve) - AlphaEvolve의 진화적 코딩 에이전트 패러다임을 오픈소스로 구현한 것으로, LLM이 반복적 진화를 통해 알고리즘을 자율적으로 발견하고 최적화할 수 있게 합니다. DeepMind의 획기적 행렬 곱셈 발견 뒤에 있는 접근을 재현합니다 (6.2K+ 스타, 2025)
- [Darwin Gödel Machine (Sakana AI)](https://github.com/jennyzzt/dgm) - 자체 코드베이스를 반복적으로 다시 쓰고 각 변이를 코딩 벤치마크(SWE-bench, Polyglot)에서 실증적으로 검증하는 개방형 자기 개선 에이전트입니다. 에이전트가 자신을 개선하는 능력을 높여가는 개방형 진화를 보여 주며, 다양한 전문가 집단으로 분화합니다 (arXiv 2505.22954, 2.3K+ 스타, Apache 2.0, 2025)
- [SkyDiscover](https://github.com/skydiscover-ai/skydiscover) - AI 기반 과학적·알고리즘적 발견을 위한 모듈형 프레임워크로, 200개 이상의 최적화 작업에서 발견 알고리즘을 구현·실행·공정 비교하기 위한 통합 인터페이스를 제공합니다. 적응형·진화형 알고리즘인 AdaEvolve와 EvoX를 도입하고 OpenEvolve, GEPA, Harbor 형식 벤치마크를 기본 지원합니다 (skydiscover-ai, 568+ 스타, Apache 2.0, 2026)
- [EvoMaster (SJTU SAI, arXiv 2026)](https://github.com/sjtu-sai-agents/EvoMaster) - 규모 있는 에이전틱 과학을 위한 기초 자동 연구 에이전트 프레임워크로, 모듈형 에이전트 구성, 실행 수준의 자기 진화, 여러 SciMaster 도메인 에이전트(ML-Master, X-Master, Browse-Master)를 제공합니다. OpenAI Frontier Science Benchmark를 포함한 권위 있는 벤치마크에서 범용 에이전트를 능가합니다 (206+ 스타, Apache 2.0, 2026)
- [Virtual Lab (Stanford Zou Group, Nature 2025)](https://github.com/zou-group/virtual-lab) - 인간 연구자가 팀 회의와 개별 회의를 통해 LLM 에이전트 팀과 협업해 과학 연구를 수행하는 AI-인간 협업 연구 플랫폼입니다. 새로운 SARS-CoV-2 나노바디를 설계하고 습식 실험으로 검증해 입증했습니다
- [AI Co-Scientist (Google DeepMind, Nature Medicine 2026)](https://deepmind.google/blog/co-scientist-a-multi-agent-ai-partner-to-accelerate-research/) - 과학자와 함께 연구 가설을 생성·검토·순위화·진화시키는 멀티 에이전트 AI 연구 파트너로, 생명의학 등 분야에서 실험적 검증을 마쳤습니다 (2026)
- [Hyra (Tencent Hunyuan, 2026)](https://hy.tencent.com/research/hyra) - AI4Science, 수학, 공학 전반의 자율적 개방형 발견을 위한 훈위안 연구 에이전트로, 자기상관 상수, Erdős 문제, PARP1 도킹, 큐비트 라우팅, 기록적인 패킹 문제에 대한 재현 가능한 해법 산출물을 공개했습니다 ([Hyra-results](https://github.com/Tencent-Hunyuan/Hyra-results), 112+ 스타, Apache 2.0)
- [The AI Scientist (SakanaAI)](https://github.com/SakanaAI/AI-Scientist) - 최초의 완전 자율 개방형 과학 발견 시스템과 공식 구현입니다. 가설→실험→집필→심사 시뮬레이션 (13.8K+ 스타, 2024)
- [The AI Scientist v2 (SakanaAI)](https://github.com/SakanaAI/AI-Scientist-v2) - 2세대 완전 자율 과학 발견 시스템의 공식 구현으로, 에이전틱 트리 탐색을 도입하고 템플릿 의존성을 줄여 워크숍 수준의 논문 채택을 달성했습니다 (6.7K+ 스타, 2025)
- [The AI Scientist v3 (SakanaAI, 2026)](https://github.com/SakanaAI/AI-Scientist-v3) - The Agentic Scientist는 코딩 에이전트(Headless CLI를 통해 `claude`, `codex`, `cursor`, `opencode`, `gemini`, `pi`)를 AI 과학자로 편성해, 작업 설명을 6단계에 걸쳐 아이디어, 실험, 소거 실험, 봉인된 최종 평가, 사후 분석, 집필된 논문으로 전환합니다. Docker로 격리된 에이전트 실행과 GPU 작업 프리셋, Hydra 구성을 통해 같은 실험을 여러 에이전트와 모델에서 반복할 수 있습니다 (arXiv 2610.18933, 756+ 스타, Apache 2.0)
- [The AI Scientist v1 (2024)](https://arxiv.org/abs/2408.06292) - 최초의 완전 자율 연구 시스템입니다. 가설→실험→집필→심사 시뮬레이션
- [The AI Scientist v2 (2025)](https://arxiv.org/abs/2504.08066) - Agentic Tree Search를 도입하고 템플릿 의존성을 줄여, 최초의 워크숍 수준 채택 논문을 달성했습니다
- [FAROS (OpenNSWM-Lab)](https://github.com/OpenNSWM-Lab/FAROS) - Foundation AutoResearch Operating System으로, 아이디어 생성과 실험부터 논문 집필과 동료 심사까지 AI 연구 워크플로를 편성하는 블루프린트 기반 런타임입니다 (OpenNSWM-Lab, 2.4K+ 스타, 2026)
- [DeepScientist](https://github.com/ResearAI/DeepScientist) - 프런티어 AI 과제에서 인간 SOTA를 점진적으로 능가한 최초의 시스템으로(183.7%, 1.9%, 7.9% 개선), 20,000시간 이상의 GPU 시간으로 한 달간 자율 발견을 수행했습니다
- [ASI-Arch (GAIR-NLP, arXiv 2025)](https://github.com/GAIR-NLP/ASI-Arch) - 모델 아키텍처 발견을 위한 자율 멀티 에이전트 연구 루프로, 20,000 GPU 시간 동안 1,773회 실험을 수행해 106개의 최첨단 선형 어텐션 아키텍처를 만들어냈고 Mamba2, DeltaNet 등 인간이 설계한 베이스라인을 능가했습니다 (1.1K+ 스타, Apache 2.0)
- [Kosmos](https://github.com/jimmc414/Kosmos) - 확장된 자율성을 지닌 AI 과학자로, 200개의 병렬 에이전트 롤아웃, 42K 줄의 코드 실행, 실행당 1.5K편의 논문 분석을 통해 79.4% 정확도와 7건의 과학적 발견을 달성했습니다 (Edison Scientific)
- [AlphaResearch](https://github.com/answers111/alpha-research) - 진화적 탐색과 동료 심사 보상 모델을 결합한 자율 알고리즘 발견으로, 원 채우기 문제에서 알려진 최고 성능을 달성했습니다
- [AutoResearchClaw](https://github.com/aiming-lab/AutoResearchClaw) - 아이디어에서 논문까지 완전 자율 연구를 수행하며 멀티 에이전트 토론, 인용 검증, OpenClaw 통합을 갖추었습니다 (11K+ 스타, 2026)
- [ARIS (Auto-Research-In-Sleep)](https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep) - 자율 ML 연구를 위한 Markdown 전용 경량 스킬로, 모델 간 리뷰 루프, 아이디어 발견, 실험 자동화를 제공합니다. 프레임워크에 종속되지 않고 Claude Code, Codex, OpenClaw 또는 모든 LLM 에이전트와 함께 동작합니다 (12.8K+ 스타, MIT License, 2026)
- [Arbor](https://github.com/RUC-NLPIR/Arbor) - 가설 트리를 키워 측정 가능한 모든 작업을 최적화하는 범용 자율 연구 에이전트로, 동일한 연산 예산에서 BrowseComp, Terminal-Bench 2.0, 수학 추론, MLE-Bench Lite 전반에서 Claude Code와 Codex를 2.5배 앞섭니다. 네이티브 CLI, 키 없는 Claude Code/Codex 통합, MCP 도구 서버를 지원합니다 (RUC-NLPIR, 866+ 스타, Apache 2.0, 2026)
- [NanoResearch](https://github.com/OpenRaiser/NanoResearch) - 아이디어를 완전한 LaTeX 논문으로 바꾸는 엔드투엔드 자율 AI 연구 엔진으로, 실제 계산 실험을 로컬 GPU나 SLURM 클러스터에 분배하고 실제 결과를 수집해 그림과 표를 생성하며, LLM 환각이 아닌 데이터에 근거한 원고를 작성합니다 (OpenRaiser, 1.5K+ 스타, MIT License, 2026)
- [ScienceClaw](https://github.com/beita6969/ScienceClaw) - OpenClaw 기반의 자기 진화형 AI 연구 동료로, 28개 이상 분야에 걸친 285개 이상의 런타임 적응형 스킬, 세션 간 지속되는 연구 기억, 환각 없는 인용 프로토콜을 갖추었습니다. 에이전트는 재배포 없이 연구 패턴에 따라 새로운 SKILL.md 파일을 자율적으로 작성합니다 (828+ 스타, MIT License, 2026)
- [ai4s-skills](https://github.com/ai4s-research/ai4s-skills) - AI4S 워크플로를 위한 에이전트 스킬(SKILL.md와 결정론적 도구)로, 주제 탐색, 문헌 조사, 실행 가능한 실험, 출판 수준 논문, 진실성 감사를 아우르며 모든 인용과 수치가 출처까지 추적 가능합니다 (이 목록의 유지 관리자인 ai4s-research 제공, MIT, 2026)
- [Denario (AstroPilot-AI, Agents4Science 2025)](https://github.com/AstroPilot-AI/Denario) - 10개 이상 학문 분야에서 아이디어 생성, 문헌 검토, 방법론 설계, Docker 내 코드 실행, 시각화, LaTeX 논문 작성, 동료 심사 시뮬레이션을 자동화하는 모듈형 멀티 에이전트 과학 연구 비서입니다. NeurIPS 2025 Fair Universe Competition 우승작입니다 (573+ 스타, GPL-3.0, 2025-2026)
- [AI-Researcher](https://github.com/HKUDS/AI-Researcher) - 문헌 검토→가설→알고리즘 구현→출판 수준 집필까지의 자율 파이프라인으로, Scientist-Bench 평가를 갖추었습니다
- [Agent Laboratory](https://agentlaboratory.github.io/) - 전체 연구 주기를 위한 멀티 에이전트 워크플로로, 누적 발견을 위한 AgentRxiv를 제공합니다
- [AIDE (WecoAI, arXiv 2025)](https://github.com/WecoAI/aideml) - LLM 기반 머신러닝 엔지니어링 에이전트로, 에이전틱 트리 탐색을 이용해 ML 코드를 자율적으로 작성·디버깅·벤치마킹합니다. OpenAI의 MLE-Bench(75개 Kaggle 대회)에서 최고의 선형 에이전트보다 4배 많은 메달을 획득했습니다 (1.3K+ 스타, MIT License)
- [RD-Agent (Microsoft)](https://github.com/microsoft/rd-agent) - 자동화된 연구·개발·진화를 통해 데이터 기반 AI 솔루션 구축을 자동화하는 오픈소스 LLM 기반 R&D 에이전트 프레임워크입니다. 연구자-개발자 이중 에이전트로 MLE-Bench에서 오픈소스 최고 성능을 달성하며, 연구 코파일럿, 데이터 마이닝, Kaggle, 퀀트 R&D 워크플로를 지원합니다 (13.6K+ 스타, MIT License, 2025-2026)
- [CodeScientist (AllenAI)](https://github.com/allenai/codescientist) - 과학 논문과 코드 예제에 LLM을 변이기로 적용해 코드 기반 실험을 설계·반복·분석하는 엔드투엔드 반자동 과학 발견 시스템입니다. 컨테이너에서 실험 코드를 자동 생성·실행·디버깅하고 메타 분석 보고서를 작성합니다 (339+ 스타, Apache 2.0)
- [InternAgent](https://github.com/Alpha-Innovator/InternAgent) - 12개 과학 과제에 걸쳐 가설에서 검증까지의 폐루프를 구현하는 멀티 에이전트 시스템으로, MLE-Bench 1위(36.44%)입니다
- [freephdlabor](https://github.com/ltjed/freephdlabor) - 아이디어 구상부터 LaTeX 논문까지 전체 연구 수명 주기를 동적 워크플로로 자동화하는 최초의 완전 사용자 정의 가능한 오픈소스 멀티 에이전트 프레임워크입니다
- [AutoScientists (Harvard MIMS, arXiv 2026)](https://github.com/mims-harvard/AutoScientists) - 장시간 계산 과학 실험을 위한 분산형 자기 조직화 AI 에이전트 팀입니다. 에이전트는 연산을 쓰기 전에 서로의 제안을 비판하고 성공과 실패를 공유해 중복 탐색을 피하며, BioML-Bench에서 +8.33%, nanoGPT 최적화 1.9배 가속, ProteinGym ACE2-Spike에서 +12.5%를 달성했습니다 (425+ 스타, 2026)
- [ToolUniverse](https://github.com/mims-harvard/ToolUniverse) - 600개 이상의 과학 도구로 모든 LLM을 연구 시스템으로 바꿔 AI 과학자를 대중화합니다 (Harvard MIMS)
- [LabClaw](https://github.com/wu-yc/LabClaw) - 생의학 AI 에이전트를 위한 스킬 운영 계층으로, 7개 영역(생물학, 약리학, 의학, 데이터 과학, 문헌 검색)에 걸친 211개의 프로덕션 준비 SKILL.md 파일을 제공하며 Stanford LabOS 호환 에이전트에 모듈형 드라이랩 추론과 프로토콜 구성을 가능하게 합니다
- [Robin](https://github.com/Future-House/robin) - FutureHouse의 엔드투엔드 과학 발견 멀티 에이전트 시스템으로, 문헌 검색(Crow/Falcon)과 데이터 분석(Finch) 에이전트를 편성합니다. AI가 생성한 최초의 신약 발견으로, 리파수딜을 건성 AMD의 새로운 치료제로 확인했습니다 (2025)
- [Aviary](https://github.com/Future-House/aviary) - DNA 조작, 문헌 검색, 단백질 공학 등 난도 높은 과학 과제를 위한 언어 에이전트 훈련 환경입니다
- [Curie](https://github.com/Just-Curieous/Curie) - 과학적 발견을 위해 AI 에이전트로 자동화되고 엄격한 실험을 수행합니다
- [POPPER](https://github.com/snap-stanford/POPPER) - 에이전틱 순차 반증을 통한 자동 가설 검정
- [autoresearch](https://github.com/karpathy/autoresearch) - Andrej Karpathy의 자율 LLM 연구 프레임워크로, AI 에이전트가 실제 학습 환경에서 밤새 실험을 돌리며 코드 편집→5분 학습→평가를 반복해 단일 GPU로 밤당 약 100회의 실험을 수행합니다
- [UniScientist](https://github.com/UniPat-AI/UniScientist) - 50개 이상 학문 분야를 아우르는 범용 과학 지능으로, LLM을 학제 간 생성자로, 인간 전문가를 검증자로 재정의합니다. 30B 모델은 5개 연구 벤치마크에서 Claude Opus와 GPT를 능가합니다
- [EvoScientist](https://github.com/EvoScientist/EvoScientist) - 6개 전문화 하위 에이전트(계획/조사/코딩/디버깅/분석/집필)와 영구 기억을 갖춘 자기 진화형 AI 과학자로, DeepResearch Bench II와 AstaBench에서 1위이며 다중 공급자 LLM과 다채널 배포를 지원합니다 (Apache 2.0, 2026)
- [PantheonOS (Stanford, 2025)](https://github.com/aristoteleo/PantheonOS) - 데이터 과학을 자동화·확장·가속하는 진화 가능하고 프라이버시를 보존하는 멀티 에이전트 프레임워크로, 특히 엔드투엔드 단일세포 생물학 분석에 초점을 둡니다. 에이전틱 코드 진화, 멀티 에이전트 팀 편성, 분산 아키텍처, 1,000개 이상의 엄선된 에이전트와 스킬을 갖춘 커뮤니티 마켓플레이스를 제공합니다 (428+ 스타)
- [CORAL (arXiv 2026)](https://github.com/Human-Agent-Society/CORAL) - 자동 연구를 위해 설계된 멀티 에이전트 자율 자기 진화용 견고하고 경량인 기반입니다. 에이전트는 격리된 git worktree에서 실행되고 공통 상태 디렉터리로 지식을 공유하며 채점 데몬이 점수를 매깁니다. Claude Code, Codex, Cursor Agent, OpenCode, Kiro와 기본 통합됩니다 (672+ 스타, Apache 2.0)
- [Science-Star (USTC AI4Science, 2025)](https://github.com/ustc-ai4science/Science-Star) - 과학 에이전트를 구축·확장·실험하기 위한 오픈소스 플랫폼으로, 모듈형 에이전트 구축 도구와 표준화된 평가 파이프라인을 제공해 자율 과학 발견 연구를 가속합니다 (748+ 스타, MIT License)
- [SR-Scientist (ICLR 2026)](https://github.com/GAIR-NLP/SR-Scientist) - 에이전틱 AI로 과학 방정식을 발견하는 연구로, LLM을 방정식 제안자에서 코드를 쓰고 데이터를 분석하며 방정식을 구현하고 실험 피드백으로 최적화하는 자율 과학자로 끌어올립니다. 네 개 과학 분야에서 베이스라인을 6-35% 앞서며 노이즈에 대한 견고성과 도메인 밖 일반화를 갖춥니다 (GAIR-NLP / SJTU, 49+ 스타, Apache 2.0)
- [Station (arXiv 2025)](https://github.com/dualverse-ai/station) - 자율 과학 발견을 위한 개방형 세계 멀티 에이전트 환경으로, 에이전트가 연구 방향을 선택하고 실험을 수행하며 결과를 논의하고 공유 문헌에 논문을 발표합니다 (217+ 스타, Apache 2.0)
- [ARA (Agent-Native Research Artifact)](https://github.com/ARA-Labs/Agent-Native-Research-Artifact) - 엄격하고 신뢰할 수 있는 AI 과학자를 위한 연구 생태계입니다. 구조화되고 기계 실행 가능한 연구 산출물을 통해 자율 연구를 검증 가능하고 결정화되며 관찰 가능하게 만드는 프로토콜과 스킬 번들로, 연구 관리, 컴파일, 검증, 시각화, 출판의 다섯 가지 에이전트 스킬을 제공합니다 (ARA-Labs, 447+ 스타, MIT License, 2026)
- [XScientist](https://github.com/smileformylove/XScientist) - 장기 과학 발견을 위한 Git 유사 연구 프로토콜을 구현한 로컬 우선 자율 연구 시스템입니다. 경쟁하는 설명을 탐색하고 격리 경계 안에서 실험을 실행하며 결과를 스스로 비판하고, 전체 경로를 탐색 DAG, 주장-증거 앵커, 콘텐츠 해시, 재실행 훅을 갖춘 타입 지정 Agent-Native Research Artifacts(ARA)로 내보냅니다 (126+ 스타, Apache 2.0, arXiv 2026)
- [Scholar Loop](https://github.com/renee-jia/scholar-loop) - 박사 과정 워크플로를 모방한 자율 멀티 에이전트 AI 과학자로, 문헌 검토→근거 있는 가설→실제 ML 실험→자기 비판→집필의 흐름을 따릅니다. 고정 지표 채점, 편집 허용 목록, 검증된 레지스트리를 갖춘 결정론적 하네스로 보상 해킹과 환각을 불가능하게 만들며, API 키나 GPU 없이 실행 가능한 108개 단위 테스트를 포함합니다 (461+ 스타, MIT License, 2026)
- [ResearchStudio (Microsoft)](https://github.com/microsoft/ResearchStudio) - 불충분하게 규정된 연구 방향에서 출판된 논문까지 연구 수명 주기 전체를 다루는 AI 공저자입니다. 증거 기반 연구 구상을 위한 ResearchStudio-Idea와 완성된 논문을 포스터, 내레이션 영상, 블로그, 인터랙티브 릴로 바꾸는 ResearchStudio-Reel을 포함합니다. Claude Code와 Codex의 스킬로 동작합니다 (1.2K+ 스타, MIT License, 2026)
- [Principia](https://github.com/pzqpzq/Principia) - 원리 우선 과학 아이디어 발견 프레임워크로, 공개 문헌과 비공개 연구 자료에서 재사용 가능한 원리를 추출해 선행 기술 비교를 포함한 추적 가능한 Idea Card로 구성하고 검증 준비된 연구 팩으로 내보냅니다. 검사 가능한 과학 객체, 위험 공개, 반증 경로를 강조합니다 (ICML 2026, 411+ 스타, MIT License)
- [Imbue Catalyst](https://github.com/imbue-ai/catalyst) - 과학 이론 발견과 검증 가능한 목표 해결을 위한 반자율 AI 과학자로, 적대적 리뷰-정제 루프와 진화에서 착안한 후보 집단을 사용합니다. Claude Code, Gemini CLI, Antigravity, Codex 하네스와 통합됩니다 (Imbue, 31+ 스타, AGPL-3.0, 2026)
- [EvoSCM (arXiv 2026)](https://github.com/evoscm/EvoSCM) - 에이전트의 과학적 신념을 경쟁하는 구조적 인과 모델(SCM) 가설 집단으로 표현하는 폐루프 과학 발견 프레임워크입니다. 에이전트는 반증 가능한 예측을 지닌 판별적 실험을 귀추적으로 설계하고, 예측과 관측의 괴리를 수정 규칙으로 증류하며, 인과 의존성, 잠재 요인, 메커니즘, 매개변수를 누적적으로 진화시킵니다. 물리, 화학·재료, 생물 벤치마크에서 베이스라인 에이전트와 기존 진화 기법을 일관되게 능가하며 실험 예산을 더 효과적으로 활용하고, 진화된 SCM은 기반 LLM 간에 전이됩니다 (197+ 스타, MIT License, 2026)
- [FOREST](https://github.com/mikamikasuki/forest) - 장기 과학 연구를 위한 엔드투엔드 연구 에이전트로, 대화 기록 대신 검사·편집 가능한 연구 그래프에 전체 프로젝트를 유지합니다. 아이디어, 가설, 실행 가능한 실험, 결과, 의사결정 및 논문 섹션이 서로 연결되어 연구자가 주장과 그림의 근거 추적성을 유지한 채 어떤 노드든 분기·방향 전환·수정할 수 있으며, 제한된 실행 라운드 간 영구 체크포인트, 명시적 비용 예산, 셀프 호스팅 가능한 웹 워크스페이스와 함께 자체 컴퓨팅 환경에서 실제 실험 코드를 작성하고 실행합니다 (359+ 스타, Apache 2.0, 2026)
- [AION (arXiv 2026)](https://github.com/ztxtech/aion) - AI 에이전트를 위한 시계열 연구 하네스로, 결정론적 예측 감사(매칭 샘플 재채점, 커버리지 검사, 데이터 가용성 누출 검사)를 Magpie 프로젝트 훅 및 Orca 워커/독립 검토자 오케스트레이션과 결합하여 재현 가능한 시계열 데이터 조사를 지원합니다. `@ztxtech/aion` npm CLI와 설정 불필요한 forecast-audit skill을 제공합니다 ([arXiv 2605.25045](https://arxiv.org/abs/2605.25045), 14+ 스타, MIT License)
- [Scientify (ICML 2026)](https://github.com/tsingyuai/scientify) - 문헌 조사, 가설 생성, 구현, 검토, 실험의 여러 라운드에 걸쳐 오케스트레이터가 가설과 축적된 지식을 유지하는 엔드투엔드 자율 연구 시스템("지속적 지식 대사" — 일회성 배치 처리 대신 연구 라운드를 거치며 지식이 유지되고 정제됨); 50개 연구 주제와 892개 생성 가설로 평가되어 기준선 대비 가설 적중률 1.9×, 주제당 유용한 가설 +26%, 토큰 비용 92% 절감을 달성했으며, KV2 장문맥 추론 알고리즘과 Bardeen-AdS 블랙홀 상전이 연구 같은 결과를 자율적으로 도출 ([arXiv 2604.12243](https://arxiv.org/abs/2604.12243), 2.2K+ 스타, MIT License, 2026)
- [Lykeion](https://github.com/lykeion-tech/lykeion) - 실험실이 4단계 연구 보드(근거 정립, 가설, 실험, 검증)를 통해 에이전트 팀을 조율하는 오픈소스 AI 공동 과학자 워크스페이스로, 기계적 검사(인용 출처 해석, Lean 커널 증명 검증 등)와 인간 또는 모델 검토를 결합한 단계별 게이트를 갖추었습니다. 에이전트는 Claude Code, Codex, OpenCode(OpenRouter를 통한 오픈 모델 포함)를 통해 연구자 자신의 머신에서 실행되며, 인용된 모든 출처, 첨부 파일, 실행 기록은 연구에 기록됩니다. Docker Compose로 전체 스택을 셀프 호스팅할 수 있으며 프리미엄 호스팅 옵션도 제공합니다 (10+ 스타, AGPL-3.0, 2026)
### 평가와 벤치마킹
- [Accelerate Bench (arXiv 2026)](https://github.com/AdAstraAbyssoque/accelerate-bench) - 장시간 작업하는 코딩 에이전트를 위한 벤치마크로, 에이전트는 8시간의 예산 안에서 출력을 유지하면서 과학 계산 애플리케이션을 더 빠르게 만들어야 합니다. GROMACS, LAMMPS, Quantum ESPRESSO, OpenFOAM, ICON 기후 모델에서 8개 영역(분자 시뮬레이션, 대기·해양 모델링, 바이오인포매틱스, 양자 회로)으로 각색한 32개 CPU 과제, 공개 테스트와 엔드투엔드 가속도를 채점하는 비공개 검증기를 갖춘 Harbor 패키지 환경으로 16개 에이전트를 평가합니다 (Apache-2.0, 2026)
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 4개 분야의 동료 심사 논문 44편에서 추출한 102개 실행 가능 과제와 컨테이너화된 평가
- [AIRS-Bench (Meta, 2026)](https://github.com/facebookresearch/airs-bench) - LLM 에이전트의 엔드투엔드 자율 AI 연구 능력을 정량화하는 벤치마크로, NLP, 코드, 수학, 생화학 모델링, 시계열 예측에 걸친 SOTA 머신러닝 논문에서 20개 과제를 담고 인간 SOTA 대비 정규화 점수 지표와 HuggingFace 데이터셋을 제공합니다
- [PaperBench (OpenAI, 2025)](https://github.com/openai/preparedness/tree/main/project/paperbench) - AI 에이전트가 ICML 2024 Spotlight/Oral 논문 20편을 처음부터 재현하는 능력을 평가하는 벤치마크로, 8,316개의 채점 가능 과제와 저자들이 함께 개발한 루브릭을 갖추었습니다
- [PaperGuru (AutoTrustAI, 2026)](https://github.com/AutoTrustAI/PaperGuru-Benchmark) - 장시간 연구 에이전트를 위한 수명주기 인식 메모리(LAM) 프리미티브와 벤치마크입니다. 버전 관리되는 내용, 구조적 멀티홉 관련성, 출처 기반 구성을 갖춘 Capital Chunk Memory(CCM)를 통해 PaperBench에서 평균 65.95%, SurveyBench에서 94.66% 재현율을 달성했으며, FSE/ICML/TOSEM/AEI/ICoGB에서 10편이 동료 심사로 채택되었습니다 (1.3K+ 스타)
- [MLE-Bench (OpenAI, 2024)](https://github.com/openai/mle-bench) - 엄선된 75개 Kaggle 형식 ML 엔지니어링 대회에서 AI 에이전트를 평가하는 벤치마크로, 재현 가능한 Docker 기반 채점 하네스, 인간 베이스라인, 엔드투엔드 작업 수명 주기를 제공합니다. 자율 ML 연구 에이전트의 주요 벤치마크로 쓰입니다(예: InternAgent가 36.44%로 1위)
- [ScienceBoard (ICLR 2026)](https://github.com/OS-Copilot/ScienceBoard) - 실제 과학 소프트웨어 환경(KAlgebra, Celestia, Grass GIS, Lean 4 등)의 현실적 과학 워크플로에서 멀티모달 자율 에이전트를 평가하며, VM 기반 평가 인프라와 에이전트 궤적을 제공합니다
- [BuildArena](https://github.com/AI4Science-WestlakeU/BuildArena) - 건설 공학 분야 LLM 에이전트를 위한 최초의 물리 정합형 대화형 벤치마크로, 3D 공간 기하 라이브러리를 갖춘 물리 시뮬레이터에서 로켓, 자동차, 다리를 설계합니다
- [SciTrust (2024)](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-) - 과학 LLM의 신뢰성 평가 프레임워크(진실성, 환각, 아부성)
- [SciCode](https://github.com/scicode-bench/SciCode) - 과학자들이 정리한 연구 코딩 벤치마크로, 16개 하위 영역(물리, 수학, 재료, 생물, 화학)에 걸친 338개 하위 문제를 포함하며 모범 해답과 함께 현실적인 과학 프로그래밍 과제에서 LLM을 평가합니다 (NeurIPS 2024)
- [SciBench](https://arxiv.org/abs/2307.10635) - 여러 영역에 걸친 대학 수준 과학 문제 해결 평가
- [NewtonBench (ICLR 2026)](https://github.com/HKUST-KnowComp/NewtonBench) - LLM이 대화형 실험을 통해 과학 법칙을 재발견하는 능력을 평가하는 최초의 벤치마크로, 12개 물리 영역의 324개 과제를 포함하며 암기에 강한 방식으로 정규 법칙을 "형이상학적으로 이동"시킨 변형을 사용합니다 (HKUST)
- [ResearchClawBench (InternScience, arXiv 2026)](https://github.com/InternScience/ResearchClawBench) - 재발견에서 신규 발견까지 엔드투엔드 자동 연구를 수행하는 AI 에이전트를 평가하는 벤치마크로, 10개 분야의 실제 과학 과제 40개, 공개 논문에서 정리한 데이터셋, 전문가가 만든 멀티모달 루브릭을 갖추었습니다 (170+ 스타, MIT License)
- [Terminal-Bench Science (Harbor Framework, 2026)](https://github.com/harbor-framework/terminal-bench-science) - 터미널 환경에서 복잡한 실제 과학 워크플로를 수행하는 AI 에이전트를 평가하는 벤치마크로, 생명과학, 물리과학, 지구과학, 수리과학을 대상으로 합니다. Claude Opus 4.7, GPT-5.5, Gemini 3.1 Pro의 모델 카드에 소개되었습니다 (200+ 스타, Apache 2.0)
- [PLE-Bench (Google Research, arXiv 2026)](https://github.com/google-research/ple) - Physical-Engineering's Last Exam: 구조, 토목, 전기, 기계 공학 전반의 실제 엔지니어링 작업 85개 태스크로 구성된 벤치마크로, 에이전트는 격리된 컨테이너에서 계산 패키지, 설계 검토, 도면, 기술 메모 등의 프로젝트 산출물을 생성해야 하며 자동 검증과 LLM 루브릭 심사자가 0~1점으로 채점합니다. 준비 상태 점검 및 오프라인 재채점을 지원하는 Harbor 기반 평가 키트, 게이트된 HuggingFace 개발 태스크 데이터셋(공개 29개 / 비공개 테스트 56개), 리더보드가 포함된 대회를 제공합니다 (arXiv 2610.30537, 146+ 스타, Apache 2.0)
- [Dream-Folding-Bench (Google Research, 2026)](https://github.com/google-research/dream-folding-bench) - 범용 코딩 에이전트가 신경망을 호출하거나 학습하지 않고(구조 예측기나 단백질 언어 모델 없이) 아미노산 서열만으로 단백질 3D 구조를 예측할 수 있는지 측정하는 벤치마크. Landlock/seccomp 또는 Docker 샌드박스 세션마다 CASP16 또는 CASP12 타깃, 터미널, CPU 1 코어, 시간 예산(기본 3시간)을 할당하고, closed-book/open-book(시간 분할 PDB + HH-suite/MMseqs2/HMMER) 설정, 3D 구조 렌더러, 기하/역장 검사를 제공하며 실험 구조 대비 GDT_TS로 채점. CASP16에서 최고 에이전트는 open-book 평균 GDT_TS 56.9, closed-book 24.1(AlphaFold 3 85.4), 2016년 CASP12 데이터에서는 타깃당 10시간으로 57.4에 도달해 Zhang-Server 54.9를 능가(8+ stars, Apache 2.0)
- [DogmaBench (SEEK-Bio, 2026)](https://github.com/SEEK-Bio/DogmaBench) - Harbor/Terminal-Bench-Science 컨테이너 사양 기반의 실행 검증형 벤치마크로, 전문가가 작성한 중심 원리(central dogma) 생체분자 연구 과제 46개(DNA 10, RNA 11, 단백질 12, 교차 모달 복합체 13)를 평가. 1차 실험 측정값과 거대분자 구조를 격리된 오프라인 검증기와 짝지어 미공개 변형에서 과학적 정확성과 독립 실행형 CLI 재현성을 함께 검증. 8개 모델 계열의 프런티어 에이전트 구성 15종에서 Pass@1은 15.2%~67.4%, 평균 Scientific Completion은 70.1%~89.2%. HuggingFace 공개 데이터셋과 에이전트 궤적 공개(31+ stars, Apache 2.0)
- [ArchEval-Bench (arXiv 2026)](https://github.com/billwang485/ArchEval-Bench) - 개방형 컴퓨터 아키텍처 설계 벤치마크로, 10개 분야(분기 예측, LLM 가속기 매핑, 중성 원자 양자 컴파일 등)의 Harbor 패키징 과제 15개로 구성되며 미공개 워크로드에서 공개 베이스라인과 미공개 개선 베이스라인에 대해 각각 채점. 기성 코딩 에이전트 6종에서 최대 3분의 2의 실행에서 공개 베이스라인을 능가하지만, 개선 베이스라인을 절반 넘는 실행에서 능가하는 에이전트는 없음(arXiv 2612.21142, Apache 2.0, 2026)
- [TruthLens OpenAudit](https://github.com/Ziqi/truthlens-openaudit) - 오프라인 무의존성 Python 표준 라이브러리 기반 제출 전 검증 툴킷(CLI 하위 명령 16개, 읽기 전용 MCP 도구 16개, PyPI 패키지). GRIM/GRIMMER/CLOSURE-SPRITE/DEBIT/TIDES 통계 일관성 정확 검사, 폐구간 검정 통계량 ↔ p값 검증, ClinicalTrials.gov 감사, 벡터 PDF ↔ .xlsx 그래프 대조를 제공하며 906건의 공개 실증 검증 원장을 동봉(MIT License, 2026)
- [AstaBench (AllenAI)](https://github.com/allenai/asta-bench) - AI 에이전트의 과학 연구 능력 평가 프레임워크로, 문헌 검색, 코드 실행, 데이터 분석, 엔드투엔드 발견을 아우르는 11개 벤치마크의 2,400개 이상 예시를 포함합니다. 에이전트 간 공정한 비교를 위한 표준화된 도구, 실행 환경, 계산 효율 지표를 제공하며 InspectAI 기반으로 구축되었고 공개 리더보드를 운영합니다 (AllenAI, 149+ 스타, Apache 2.0)
- [LabAtlas (arXiv 2026)](https://github.com/CSU-JPG/LabAtlas) - 자율 과학 실험에서의 구현형 AI를 위한 물리 기반 벤치마크로, 8개 과학 분야와 10개 로봇 플랫폼에 걸친 45개 재현 가능한 시뮬레이션 실험을 포함합니다. 각 실험은 격리된 Harbor 컨테이너에 패키징되어 에이전트가 프로토콜을 읽고 `RobotClient`를 통해 NVIDIA Isaac Sim 6.2에서 실험 장비를 제어하며, 비공개 검증기가 353개 물리 실행 및 관측 기준으로 채점합니다. 오프라인 Docker 빌드/사전 점검 도구, Hugging Face 장면과 전문가 궤적, 실시간 리더보드를 제공하며, 평가된 프런티어 코딩 에이전트 8종 중 최고는 프로토콜의 57.8%(26/45)를 완료했지만, 모든 객체 조작 및 장비 제어 기준을 통과한 시도의 29.6%는 여전히 필수 과학 관측을 놓쳤습니다 ([arXiv 2612.35038](https://arxiv.org/abs/2612.35038), 55+ 스타, Apache-2.0, 2026)

### 학술 심사와 평가
- [Academic Commercialization Agent](https://github.com/shuxiachai/academic-commercialization-agent) - 연구 논문을 인용이 포함된 기술 성숙도, 특허 지형, 시장, 리스크 스크리닝 보고서로 바꿔 기술 이전에 활용하는 멀티 에이전트 파이프라인입니다. CrewAI + FastAPI 기반의 재현 가능한 벤치마크와 자체 호스팅 가능한 웹앱을 제공합니다 (shuxiachai, 809+ 스타, MIT, 2026)
- [AgentReview](https://agentreview.github.io/) - LLM 에이전트로 학술 동료 심사 생태계를 시뮬레이션합니다
- [LLM-Peer-Review](https://github.com/VijayGKR/LLM-Peer-Review) - LLM 지원 원고 심사와 주석을 위한 웹 애플리케이션
- [manuscript-skills](https://github.com/dna-seq/manuscript-skills) - Claude Code와 Codex용 오픈소스 스킬 21개 컬렉션으로 투고 전 과학 원고를 검토: 주장과 수치 확인, 출처 대비 참고문헌 검증, 그림 읽기, 보고 지침 적용, 그리고 목표 저널 심사자를 모의하며 수비자가 논문에 대해 각 우려를 검증. eLife 검토 프리프린트 4건에서 컷오프 후 심사 보고서와 블라인드 벤치마크(제기된 74점 중 44점 전부, 16점 일부), 철회 논문 4건에서 철회 통지와 대조(DNA Seq, 6+ stars, MIT License, 2026)
- [PremiseCheck](https://github.com/OpenLAIR/PremiseCheck) - 인간 및 AI 동료 심사(peer review)를 위한 팩트체킹 프레임워크와 ReviewFact 벤치마크: LLM이 각 리뷰 코멘트를 명시적인 전제로 재작성하고 소형 오픈웨이트 판별 모델이 논문과 대조 검증하여, NLP·머신러닝·자연과학 분야의 217편 논문과 9,200개 이상의 전문가 라벨링 리뷰 코멘트에서 GPT-5.5 수준의 정확도를 약 절반 비용으로 달성 (arXiv 2610.21046, OpenLAIR, MIT, 2026)
- [Research Partner](https://github.com/mhngu23/research-partner-agent) - 자체 호스팅 Discord/Slack 봇(Microsoft Teams와 CLI는 개발 중, Claude Agent SDK 기반)으로, 채팅 스레드에서 연구 그룹 자체의 논문 초안을 검토하며 모든 발견 사항에 파일 위치를 제시하고, 인용된 각 참고문헌을 Crossref, DataCite, OpenAlex, arXiv와 대조 검증하며, 수정된 초안을 이전 리뷰와 비교해 재검토합니다 (mhngu23, 21+ 스타, MIT License, 2026)

### 도메인 특화 연구 에이전트
- [Aletheia](https://arxiv.org/abs/2602.10177) - Gemini Deep Think로 구동되는 Google DeepMind의 자율 수학 연구 에이전트로, 700개의 Erdős 추측 가운데 4개의 미해결 문제를 자율적으로 풀고 인간 개입 없이 완전한 연구 논문을 생성합니다 (2026년 2월)
- [AlphaProof Nexus (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/alphaproof-nexus-results) - 대규모 언어 모델과 Lean 검증을 결합해 미해결 수학 문제를 푸는 LLM 기반 형식 증명 탐색 시스템입니다. 353개 Erdős 문제 중 9개, 492개 OEIS 추측 중 44개를 자율적으로 해결했고, 조합론, 최적화, 그래프 이론, 대수기하, 양자광학 협업에 대한 증명과 자연어 해설을 공개했습니다 (282+ 스타, Apache 2.0)
- [Ten Proofs (OpenAI, 2026)](https://github.com/openai/ten-proofs) - 수학과 이론 컴퓨터과학의 10대 진전을 Lean 4로 형식화한 것으로, 개선된 구 채우기 상한, 비 sofique 군, Connes 강성 추측에 대한 반례, 양자 병렬 반복을 포함합니다. OpenAI 논문과 추론 해설과 함께 공개되었습니다 (57+ 스타, Apache 2.0)
- [OpenAI Math Manuscripts (OpenAI, 2026)](https://github.com/openai/math) - 정수론, 조합론, 해석학, 수리물리학에 걸친 미해결 연구 문제 평가 과정에서 내부 OpenAI 모델이 생성한 375개 패밀리, 총 730편의 수학 연구 원고 대규모 컬렉션입니다. 주요 결과의 약 42%가 Lean으로 형식화되어 형식화 카탈로그 및 비교기(comparator) 검증 과제와 함께 제공되며, 대표 성과(π의 무리수 지수, 대칭 및 일반 Mahler 추측, 희석 스핀 유리의 Mézard–Parisi 공식, 자유군 인자 동형 문제)에 대한 축약 추론 요약이 포함되어 Ten Proofs의 후속작으로 커뮤니티 검증을 위한 원시 연구 데이터로 공개되었습니다 (18.7K+ 스타, Apache 2.0)
- [Formal Quantum Computation (Google DeepMind, arXiv 2026)](https://github.com/google-deepmind/formal-quantum-computation) - 양자 프로그램을 형식적으로 명세하고 검증하기 위한 Lean 4 라이브러리로, 고전 변수를 포함한 양자 Hoare 논리에 기반하며 Mathlib4와 Physlib의 QuantumInfo 위에 구축되었습니다. 핵심 라이브러리(회로, 게이트, 레지스터, 자원 계수, 검증된 핵심 알고리즘)와 자동 정리 증명 및 AI 지원 양자 프로그램 발견을 위한 QuantumComputationSpecs 벤치마크 과제를 결합하고, 논문에서 AI가 발견한 형식 검증된 양자 프로그램을 전용 브랜치에 공개합니다 (arXiv 2611.09822, 105+ 스타, Apache 2.0)
- [Formal Papers & PaperLib (Google DeepMind, 2026)](https://github.com/google-deepmind/formal-papers) - 전례 없는 규모로 AI가 자율 생성하고 기계 검증한 수학 및 컴퓨터 과학 연구 논문의 Lean 4 형식화 오픈 컬렉션: 고대부터 2026년까지의 arXiv 논문, 학술지 논문, 도서를 시대별 저장소로 샤딩한 수천 건의 커널 검증 형식화(`sorry` 없음)를 재사용 가능한 정의·구조·정리 공유 라이브러리 PaperLib 위에 구축. 완전한 이론이 아직 없는 문헌 결과를 위한 태그된 "megatheorem" 공리를 도입하며, formalization.yaml 기반 논문별 공리 의존성 추적, 사전 빌드된 빌드 캐시, PaperLib 검색 CLI, 비형식-형식 간 불일치를 기록한 형식화 노트를 제공하고 커뮤니티 검증을 위한 실험적 산출물로서 오류 가능성을 명시해 공개(460+ 스타, Apache 2.0)
- [Quantum Topology Lean Library (Jordan & Longpre, 2026)](https://github.com/formal-math-library/quantum-topology) - David Jordan과 Shayne Longpre가 Claude 에이전트로 구축한 양자 위상수학 및 인접 수학 분야의 대규모 Lean 4 형식화 라이브러리: 356,343개의 Lean 파일(약 7,700만 줄)에 걸쳐 매듭과 브레이드, 3·4차원 다양체, 양자군, 텐서 범주, 위상장론, 매듭 호몰로지, 위상 상(topological phases)을 다루며, 엄선된 421개의 핵심 이정표('pinnacles') 중 380개(저자 정식화 기준 표수 0 기하학적 랭글랜즈 동치 포함)를 포함해 총 1,819개 결과를 증명함. 명제와 증명은 타입 동치성 검사가 포함된 별도 파일로 분리되어 있으며, `pinnacles/axioms.csv`는 증명된 결과가 사용자 정의 공리나 `native_decide` 없이 표준 Lean 공리(`propext`, `Classical.choice`, `Quot.sound`)에만 의존함을 기록하고, 공개 감사 원장(audit ledger)을 통해 알려진 결함, 미증명 추측 58건, 형식 해석상 Lean이 반박한 기존 출판 주장 44건을 추적함. 원문과 정의 간 대응 관계는 인간 심사가 아닌 AI 감사로 검증됨(David Jordan 및 Anthropic 협력자, 147+ 스타, 코드 Apache-2.0 / 영문 텍스트 CC BY-4.0, 2026)
- [AlphaGeometry](https://github.com/google-deepmind/alphageometry) - 신경 언어 모델과 기호 연역 엔진을 결합한 DeepMind의 올림피아드급 기하 정리 증명기로, AlphaGeometry2는 IMO 기하 문제의 84%(42/50)를 금메달리스트 수준으로 풉니다 (Nature 2024)
- [Goedel-Prover-V2](https://github.com/Goedel-LM/Goedel-Prover-V2) - Lean 4에서 가장 강력한 오픈소스 자동 정리 증명기입니다. 8B 모델은 MiniF2F에서 84.6%로 DeepSeek-Prover-V2-671B와 동등하고, 32B 모델은 자기 수정으로 90.4%를 달성하며, 비계형 데이터 합성과 검증기 유도 증명 정제를 사용합니다 (Princeton, 2025)
- [DeepSeek-Prover-V2](https://github.com/deepseek-ai/DeepSeek-Prover-V2) - Lean 4 형식 정리 증명을 위한 DeepSeek의 오픈소스 대규모 언어 모델로, 재귀적 하위 목표 분해와 DeepSeek-V3 기반 강화학습을 통해 비형식·형식 수학 추론을 통합하며, 공개 가중치와 ProverBench 평가를 제공합니다 (2025)
- [LeanDojo](https://github.com/lean-dojo/LeanDojo) - Lean에서 학습 기반 정리 증명을 위한 오픈소스 툴킷 겸 벤치마크로, 프로그램 방식의 Lean 상호작용, 217개 Lean 프로젝트에서 추출한 98K+ 정리 데이터셋, Lean용 최초의 검색 증강 LLM 정리 증명기 ReProver를 제공하며, 재현 가능한 학습 파이프라인이 이후 많은 Lean 증명기 연구를 뒷받침했습니다 (Caltech & NVIDIA, NeurIPS 2023 Outstanding Paper, Datasets & Benchmarks)
- [Lean Copilot](https://github.com/lean-dojo/LeanCopilot) - Lean 4 정리 증명을 위한 LLM 코파일럿으로, 네이티브 택틱(`suggest_tactics`, `search_proof`, `select_premises`)을 노출해 언어 모델 추론과 전제 검색을 Lean 증명 환경 안에 직접 내장하며, 로컬 CTranslate2/CUDA 추론과 원격 모델 API를 지원해 대화형·자동 증명 탐색에 활용됩니다 (Caltech & NVIDIA, NeurIPS 2024, 1.2K+ 스타)
- [MathCode](https://github.com/math-ai-org/mathcode) - 수학 형식화 엔진을 내장한 터미널 AI 코딩 어시스턴트로, 자연어 수학 문제를 Lean 4 정리로 변환하고 형식 증명을 시도합니다. 로컬 Lean 툴체인과 대화형 수학 추론용 WebUI를 함께 제공합니다 (math-ai-org, 582+ 스타, 2026)
- [TorchLean (lean-dojo, 2026)](https://github.com/lean-dojo/TorchLean) - 신경망 명세, 실행, 검증을 위한 최초의 통합 Lean 4 프레임워크입니다. 텐서 형상이 타입의 일부이고 모델은 실행 가능한 Lean 프로그램이며, 같은 정의를 학습 코드, 그래프 변환, 인증서 검사기, 증명이 CPU/CUDA 백엔드와 함께 사용할 수 있습니다 (123+ 스타, MIT License)
- [TheoremOS (WestlakeNLP, 2026)](https://github.com/HuggingMath/theorem-os) - 서호대학교가 공개한 협업형 Lean 4 수학 연구 워크벤치 겸 모듈형 에이전트 런타임입니다. 브라우저 워크벤치와 재현 가능한 CLI는 자연어, TeX, Lean 문제를 받아들이고 사람의 정리 검토를 거치며, 연구 정책 모듈 M1–M5(증명 구성, 증거 점검, 탐색 스케줄링, 컨텍스트 조립, 역할 할당)를 교체할 수 있고, 주장된 모든 증명을 Lean 커널에서 다시 검증하는 제로 트러스트 수용을 제공합니다. Docker Compose 구성과 API 키가 필요 없는 로컬 재생 예제를 포함합니다 (AGPL-3.0-only, 2026)
- [Get Physics Done (PSI)](https://github.com/psi-oss/get-physics-done) - 연구 질문을 엄격한 검증과 다단계 분석 작업을 갖춘 구조화된 워크플로로 바꾸는 최초의 오픈소스 에이전틱 AI 물리학자로, 장기 물리 프로젝트에 활용됩니다. Claude Code, Codex, Gemini CLI, OpenCode와 연동됩니다 (804+ 스타, Apache 2.0, 2026)
- [Foam-Agent (NeurIPS 2025)](https://github.com/csml-rpi/Foam-Agent) - 자연어 프롬프트에서 OpenFOAM 기반 CFD 시뮬레이션을 자동화하는 엔드투엔드 구성형 멀티 에이전트 프레임워크로, 메시 생성, 케이스 설정, 실행, 오류 수정, 후처리를 관리합니다. Architect-Input Writer-Runner-Reviewer 에이전트 협업에 RAG 확장 생성과 MCP 도구 통합을 더해, Claude Opus 4.6으로 110개 FoamBench 과제에서 100% 성공률을 달성했습니다 (RPI CSML, 242+ 스타, MIT License)
- [AI CFD Scientist (RPI CSML, arXiv 2026)](https://github.com/csml-rpi/AI-CFD-Scientist) - 전산유체역학을 위한 개방형 AI 과학자로, 문헌 기반 착상, Foam-Agent를 통한 OpenFOAM 실행, 렌더링된 유동장의 시각-언어 물리 검증, 새 물리 모델을 위한 소스 코드 수정, 그림 기반 LaTeX 원고 작성을 하나의 검사 가능한 워크플로 안에서 수행합니다 (43+ 스타, Python)
- [Zephyrus (ICLR 2026)](https://github.com/Rose-STL-Lab/Zephyrus) - 기상 과학을 위한 최초의 에이전틱 프레임워크로, LLM을 ZephyrusWorld(WeatherBench 2 데이터, 지리 위치, 예보, 시뮬레이션, 기후학 도구를 노출하는 코드 실행 환경) 및 ZephyrusBench(49개 기상 과학 과제의 2,230개 문답 쌍)와 결합합니다. 텍스트 전용 베이스라인을 최대 44.2%p 능가합니다 (UC San Diego Rose-STL-Lab, 99+ 스타, MIT License, 2026)
- [BioDiscoveryAgent](https://github.com/snap-stanford/BioDiscoveryAgent) - 생물학적 발견과 연구 자동화를 위한 AI 에이전트
- [Biomni](https://github.com/snap-stanford/Biomni) - LLM 추론과 검색 증강 계획, 코드 기반 실행을 통합해 다양한 생의학 연구 과제를 자율적으로 수행하고 검증 가능한 가설을 생성하는 범용 생의학 AI 에이전트입니다 (Stanford SNAP, bioRxiv 2025)
- [BioAgents](https://github.com/bio-xyz/BioAgents) - 생명과학의 자율적 심층 연구를 위한 AI 과학자 프레임워크로, 문헌 분석 에이전트와 데이터 과학자 에이전트를 결합해 사용자 피드백 통합을 통한 반복적 과학 발견을 가능하게 합니다. BixBench 벤치마크에서 최첨단 성능(자유 응답 48.78%, 객관식 64.39%)을 달성하며 Kepler와 GPT-5를 능가합니다 (bio-xyz, arXiv 2601.12542, 160+ 스타, 2025-2026)
- [SRAgent](https://github.com/ArcInstitute/SRAgent) - SRA(Sequence Read Archive)와 관련 바이오인포매틱스 데이터베이스를 다루기 위한 LLM 에이전트로, 게놈 저장소 전반의 고처리량 시퀀싱 데이터와 메타데이터를 자연어로 조회할 수 있습니다 (Arc Institute, 169+ 스타, 2024-2026)
- [STAgent](https://github.com/LiuLab-Bioelectronics-Harvard/STAgent) - 공간 전사체학의 심층 연구를 가능하게 하는 멀티모달 LLM 기반 AI 에이전트로, 공간 유전자 발현 데이터의 분석과 해석을 자동화합니다 (Harvard LiuLab, bioRxiv 2025)
- [CellVoyager (Stanford, Nature Methods 2026)](https://github.com/zou-group/CellVoyager) - 단일 세포 데이터를 위한 자율 LLM 계산생물학 에이전트로, 분석 코드를 반복적으로 계획·작성·실행하고 결과를 평가하며 방향을 조정해 기존 연구를 넘어선 새로운 과학적 질문을 생성·검증합니다(예: 발표된 논문의 데이터셋을 재분석해 예상치 못한 COVID-19 면역 패턴을 발견하고 뇌 노화에 관한 새로운 질문 제안). CellBench 벤치마크에서 연구자가 수행할 분석을 예측하는 능력에서 주요 LLM을 능가하며, 대화형 Human-in-the-Loop 피드백을 지원하는 라이브 Jupyter 노트북 기반 Streamlit GUI 및 터미널 인터페이스를 제공합니다 (Stanford Zou Lab, DOI 10.1038/s41592-026-03029-6, 286+ 스타, MIT 라이선스, 2026)
- [Camyla](https://github.com/yifangao112/Camyla) - 의료 영상 분할의 완전 자율 연구 시스템으로, 인간 개입 없이 데이터셋에서 엔드투엔드로 완전한 원고를 생성하며, 31개 데이터셋 중 24개에서 최강 베이스라인을 능가하고 이중 맹검 평가에서 T1-T2 등급의 원고 품질을 달성했습니다 (USTC & Shanghai AI Lab, 2026)
- [MOOSE](https://github.com/ZonglinY/MOOSE) - 개방형 도메인 과학 가설 발견을 자동화하는 대규모 언어 모델 (ACL 2024, ICML Best Poster)
- [ChemCrow](https://arxiv.org/abs/2304.05376) - 도구 통합을 갖춘 화학 연구용 LLM 에이전트
- [Coscientist](https://www.nature.com/articles/s41586-023-06792-1) - 화학 실험의 자율 계획과 실행
- [SciAgents](https://github.com/lamm-mit/SciAgentsDiscovery) - 생체모방 멀티 에이전트 지능형 그래프 추론 시스템으로, 온톨로지 지식 그래프를 자율적으로 순회해 새로운 연구 가설을 생성·비판·정제하며, 학제 간 연결 마이닝을 동반한 생체모방 소재 발견에서 실증했습니다 (MIT Lamm Group, 2024)
- [TxAgent](https://github.com/mims-harvard/TxAgent) - 방대한 도구 세계에 걸친 치료 추론을 위한 AI 에이전트로, 약물 추론에서 92.1% 정확도를 달성하고 GPT-4o보다 25.8% 우수합니다 (Harvard MIMS, 2025)
- [ATHENA-R1 (Harvard MIMS)](https://github.com/mims-harvard/ATHENA) - 212개 생의학 도구 세계에 걸친 치료 추론을 위해 강화학습으로 훈련된 AI 에이전트로, 다단계 증거 수집을 수행하고 병렬 추론 분기를 만들어 증거에 근거한 임상 결정에 도달합니다 (55+ 스타, MIT License, 2026)
- [ClawBio](https://github.com/ClawBio/ClawBio) - OpenClaw 위에서 로컬 우선의 재현 가능한 게놈·집단유전학 연구 워크플로를 가능하게 하는 최초의 바이오인포매틱스 네이티브 AI 에이전트 스킬 라이브러리입니다 (871+ 스타, MIT License, 2026)

---

## 🏷 데이터 라벨링과 큐레이션

### 약한 지도학습과 자동 라벨링
- [Snorkel](https://github.com/snorkel-team/snorkel) - 과학 데이터셋을 위한 프로그래밍 방식 데이터 라벨링과 약한 지도학습
- [PandasAI](https://github.com/Sinaptik-AI/pandas-ai) - 자연어를 활용한 대화형 데이터 분석과 시각화
- [Cleanlab](https://github.com/cleanlab/cleanlab) - 데이터 품질과 머신러닝을 위한 데이터 중심 AI 표준 패키지로, 라벨 오류, 이상치, 데이터셋 문제를 자동으로 탐지해 과학 데이터셋의 신뢰성과 모델 성능을 높입니다 (11K+ 스타, MIT License)

---
## ⚗ 과학적 머신러닝

### 신경 미분방정식
- [torchdiffeq](https://github.com/rtqichen/torchdiffeq) - 신경 ODE의 PyTorch 구현
- [torchdyn](https://github.com/DiffEqML/torchdyn) - PyTorch 기반 신경 미분방정식
- [diffrax](https://github.com/patrick-kidger/diffrax) - JAX 기반 미분방정식 수치 해법
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - Julia 미분방정식 스위트
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - Julia 기반 신경 미분방정식

### 화학 반응 네트워크와 시스템 생물학
- [Catalyst.jl](https://github.com/SciML/Catalyst.jl) - 과학적 머신러닝(SciML)을 위한 화학 반응 네트워크 및 시스템 생물학 인터페이스로, O(1) 솔버를 갖추어 복잡한 생화학 시스템의 고성능 GPU 병렬 시뮬레이션과 분석을 가능하게 합니다 (SciML, 518+ stars, Julia)

### 물리 정보 신경망
- [DeepXDE](https://github.com/lululxvi/deepxde) - 편미분방정식 해법을 위한 딥러닝 라이브러리
- [Lang-PINN](https://openreview.net/forum?id=ONEyVpgK34) - 자연어 태스크 설명으로부터 학습 가능한 PINN을 구축하는 LLM 기반 멀티 에이전트 시스템으로, MSE를 3~5자릿수만큼 낮추고 실행 성공률을 50% 이상 향상시킵니다 (ICLR 2026)
- [PINNs](https://github.com/maziarraissi/PINNs) - 물리 정보 신경망
- [NVIDIA PhysicsNeMo](https://github.com/NVIDIA/physicsnemo) - 물리-ML 모델을 대규모로 구축하기 위한 오픈소스 프레임워크입니다 (2025년 Modulus에서 이름 변경)
- [PINA](https://github.com/mathLab/PINA) - PyTorch에서 고급 모델링을 위한 물리 정보 신경망
- [NeuroMANCER (PNNL)](https://github.com/pnnl/neuromancer) - 물리 정보 기반 시스템 식별, 매개변수 제약 최적화, 모델 예측 제어를 위한 PyTorch 기반 미분 가능 프로그래밍 프레임워크로, 신경 연산자, 신경 ODE, KAN, SINDy, 미분 가능 예측 제어를 통합하고 30개 이상의 튜토리얼을 제공합니다 (1.3k+ stars, BSD License)
- [SciANN](https://github.com/sciann/sciann) - Keras 기반 과학용 신경망
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - Julia 기반 물리 정보 신경망

### 신경 연산자와 모델 발견
- [DeepONet](https://github.com/lululxvi/deeponet) - 비선형 연산자 학습
- [PySINDy](https://github.com/dynamicslab/pysindy) - 비선형 동역학의 희소 식별
- [PyDMD (JOSS 2021)](https://github.com/PyDMD/PyDMD) - 동적 모드 분해(DMD)와 그 변형(정확형, 증분형, 다중 해상도 MR-DMD, 고차 HODMD, 매개변수형, BOP-DMD, DMD-control, DL-DMD 신경망 확장)을 위한 Python 패키지로, 데이터 기반 축소 모델링, Koopman 연산자 분석, 유체역학과 과학기술 계산에서 고차원 동역학 시스템의 유동장 특징 추출을 가능하게 합니다 (1.2K+ stars, MIT License, 활발히 유지보수 중)
- [PySR](https://github.com/MilesCranmer/PySR) - 데이터로부터 해석 가능한 과학 방정식을 발견하는 고성능 기호 회귀로, 다중 개체군 진화 탐색과 Python/Julia 백엔드를 제공하며 물리학과 천문학에서 널리 사용됩니다 (Cambridge, NeurIPS 2023)
- [LLM-SR](https://github.com/deep-symbolic-mathematics/LLM-SR) - LLM을 활용한 과학 방정식 발견과 기호 회귀로, 코드 생성과 진화 탐색을 결합합니다 (ICLR 2025 Oral)
- [PSRN](https://github.com/x66ccff/PSRN) - GPU에서 수백만 개의 수식을 평가하고 부분 트리를 자동으로 재사용하는 병렬 기호 회귀 네트워크로, Nature Computational Science 표지 논문입니다 (MIT, 2026)
- [AutoSim (Sakana AI, arXiv 2026)](https://github.com/SakanaAI/AutoSim) - 궤적 데이터로부터 물리 동역학을 발견하는 프로그래밍 회귀 시스템: 코딩 에이전트(Claude Code, Codex, Gemini CLI, OpenCode)가 검증 측정값에 맞춰 완전한 시뮬레이터 프로그램—방정식, 경계 조건, 수치 스킴, 피팅 파라미터를 함께—을 작성·실행·반복 수정하며 버전화된 프로그램과 점수를 로컬 SQLite 지식 베이스에 저장한다. 20개 물리 데이터셋 중 9개에서 비교한 8개 방법 중 가장 낮은 중간값 말단 예측 오차를 달성했으며 bubblewrap 샌드박스 평가기, 웹 뷰어, npm CLI를 제공한다(arXiv 2612.11280, 130+ stars, Apache 2.0)
- [pykan](https://github.com/KindXiaoming/pykan) - 고정된 노드 활성화 대신 엣지에 학습 가능한 활성화 함수를 두는 Kolmogorov-Arnold 네트워크로, 함수 근사, PDE 해법, 과학적 발견에서 뛰어난 성능을 보이며 MLP의 대안으로서 해석 가능성도 높입니다 (MIT, 16.3K+ stars, 2024)
- [JEPA-Anything (Gen-Verse, arXiv 2026)](https://github.com/Gen-Verse/JEPA-Anything) - 결합 임베딩 예측 아키텍처(JEPA)를 기반으로 한 도메인 독립적 예측형 세계 모델 프레임워크입니다. 직교 예측 분해(OPF)로 잠재 세계 상태를 상보적 요인으로 정리하고, 하위 판독, 개입 예측, 계획, 다단계 롤아웃을 위해 전용 예측 경로를 재결합합니다. 세포, 분자, 물리장, 제어 환경, 임상 궤적에 걸쳐 하나의 예측 코어와 잠재 상태 인터페이스를 공유하며, 재사용 가능한 코어 라이브러리, 태스크 설계 도구, HuggingFace 모델 컬렉션을 제공합니다 (377+ stars, Apache 2.0, 2026)
- [Fourier Neural Operator](https://github.com/neuraloperator/neuraloperator) - 푸리에 공간에서의 연산자 학습
- [Poseidon](https://github.com/camlab-ethz/poseidon) - 사전 학습된 Transformer 기반 신경 연산자와 하위 태스크 파인튜닝 파이프라인을 갖춘 PDE용 효율적 파운데이션 모델로, 모델과 데이터셋의 HuggingFace 연동을 제공합니다 (ETH Zurich CAMLab, arXiv 2024)
- [Tadpole (NeurIPS 2026)](https://github.com/tum-pbs/tadpole) - 온라인 학습으로 사전 학습되는 3D PDE용 오토인코더 기반 파운데이션 모델입니다. GPU 기반 합성 데이터 솔버가 학습 샘플을 즉석에서 생성하므로(저장/IO 병목 없음) 수백 테라바이트 규모까지 확장됩니다. 상태 변수와 해상도가 다른 이기종 물리 시스템 사이에서 전이 가능한 표현을 학습하며, 오토인코딩, 파라미터 효율적 LoRA 파인튜닝을 통한 동역학 예측, 생성 모델링을 지원하고 사전 학습 가중치를 HuggingFace에 공개합니다 (TU Munich Thuerey Group, 29+ stars, Apache 2.0, 2026)
- [GAOT (NeurIPS 2025)](https://github.com/camlab-ethz/GAOT) - 임의 영역의 PDE에 대해 효율적이고 정확한 신경 대리 모델 역할을 하는 기하 인식 연산자 Transformer로, 과학기술 계산을 위해 기하 사전 지식과 Transformer 아키텍처를 결합합니다 (ETH Zurich CAMLab, 92+ stars)
- [TensorMesh (ETH Zurich CAMLab, arXiv 2026)](https://github.com/camlab-ethz/TensorMesh) - PyTorch용 고속·미분 가능·JIT 불필요 유한요소 라이브러리로, 네이티브 autograd, 텐서화된 조립, 희소 선형대수를 통해 GPU 네이티브 PDE 해법을 가능하게 합니다. TensorGalerkin 프레임워크의 일부입니다 (218+ stars, Apache 2.0)
- [PhiFlow](https://github.com/tum-pbs/PhiFlow) - 유체 시뮬레이션을 내장한 머신러닝용 미분 가능 PDE 해법 프레임워크로, PyTorch/JAX/TensorFlow 백엔드를 지원하며 물리 시뮬레이션 내부에서 신경망을 학습할 수 있습니다 (TUM, MIT License)
- [exponax](https://github.com/Ceyron/exponax) - JAX와 Equinox 위에 구축된 효율적이고 미분 가능한 n차원 PDE 솔버로, 46개 이상의 방정식을 내장하고 푸리에 스펙트럼법, 지수 시간 차분, 완전 자동 미분을 제공하여 물리 기반 딥러닝 워크플로에 적합합니다 (MIT, 200+ stars, 2024)

### 시뮬레이션 기반 추론
- [sbi](https://github.com/sbi-dev/sbi) - 과학 시뮬레이터로부터 우도 없는 베이즈 매개변수 추정을 가능하게 하는 시뮬레이션 기반 추론 Python 패키지로, 신경 사후 추정, 순차적 방법, MCMC/변분 백엔드에 유연한 인터페이스를 제공합니다 (Mackelab, 825+ stars)
- [DeepInverse (JOSS 2024)](https://github.com/deepinv/deepinv) - 딥러닝으로 이미징 역문제(MRI, CT, 디블러링, 인페인팅, 위상 복원)를 해결하기 위한 PyTorch 라이브러리이자 벤치마크로, 플러그 앤 플레이, 언롤, 확산, 등변 사전 분포를 통합하고 물리 연산자, 데이터셋, 지표를 내장합니다 (deepinv.org, 846+ stars, BSD-3-Clause, 활발히 유지보수 중)

---

## 📖 논문과 리뷰

### 기초 논문
- [Machine Learning for Scientometric Analysis](https://arxiv.org/abs/2109.10073) (2021.09) - 포괄적 리뷰
- [AI for Science: Progress and Challenges](https://arxiv.org/abs/2303.04346) (2023.03) - 분야 현황
- [Foundation Models for Science](https://arxiv.org/abs/2205.15075) (2022.05) - 연구에서의 대규모 모델
- [Neural Ordinary Differential Equations](https://arxiv.org/abs/1806.07366) (2018.06) - 신경 ODE의 돌파구
- [Physics-Informed Neural Networks](https://arxiv.org/abs/1711.10561) (2017.11) - 물리 제약 딥러닝
- [Scientific Discovery in the Age of Artificial Intelligence](https://www.nature.com/articles/s41586-023-06221-2) - 과학에서 AI의 역할에 관한 Nature 리뷰

### 📊 포괄적 서베이와 리뷰 (2024-2025)

#### 과학 연구를 위한 AI
- [A Survey on AI-assisted Scientific Discovery](https://arxiv.org/abs/2502.05151) (2025.02) - 문헌 검색부터 동료 심사까지 연구 수명주기 전반의 LLM에 대한 포괄적 개관
- [AI4Research: A Survey of Artificial Intelligence for Scientific Research](https://arxiv.org/abs/2507.01903) (2025.07) - 연구에서 AI의 체계적 분류 체계
- [Artificial Intelligence for Science in Quantum, Atomistic, and Continuum Systems](https://arxiv.org/abs/2307.08423) (2023.07) - 63명의 기여자가 참여한 과학적 스케일 전반의 통합 기술 서베이
- [From Automation to Autonomy: A Survey on Large Language Models in Scientific Discovery](https://arxiv.org/abs/2505.13259) (2025.05) - 3단계 분류 체계(도구, 분석가, 과학자)
- [From AI for Science to Agentic Science: A Survey on Autonomous Scientific Discovery](https://arxiv.org/abs/2508.14111) (2025.08) - 생명과학, 화학, 소재, 물리학 전반의 에이전트형 과학에 대한 포괄적 서베이
- [Agentic AI for Scientific Discovery: A Survey of Progress, Challenges, and Future Directions](https://arxiv.org/abs/2503.08979) (2025.03) - 과학 분야 AI 에이전트에 대한 포괄적 리뷰
- [Towards Scientific Intelligence: A Survey of LLM-based Scientific Agents](https://arxiv.org/abs/2503.24047) (2025.03) - 과학적 AI 에이전트 시스템

#### 과학 대규모 언어 모델  
- [A Comprehensive Survey of Scientific Large Language Models and Their Applications](https://arxiv.org/abs/2406.10833) (2024.06) - 여러 도메인에 걸친 260개 이상의 과학 LLM
- [A Survey of Scientific Large Language Models: From Data Foundations to Agent Frontiers](https://arxiv.org/abs/2508.21148) (2025.08) - 데이터 중심 관점의 과학 LLM
- [Scientific Large Language Models: A Survey on Biological & Chemical Domains](https://arxiv.org/abs/2401.14656) (2024.01) - 도메인 특화 과학 LLM

#### 과학적 머신러닝
- [Scientific Machine Learning through Physics-Informed Neural Networks: Where we are and What's next](https://arxiv.org/abs/2201.05624) (2022.01) - PINN 포괄 리뷰
- [Physics-Informed Neural Networks and Extensions](https://arxiv.org/abs/2408.16806) (2024.08) - 최신 PINN 진전과 변형
- [The frontier of simulation-based inference](https://www.pnas.org/doi/10.1073/pnas.1912789117) (PNAS 2020) - Cranmer 등이 작성한 과학기술 계산용 SBI의 기초 리뷰
- [From Theory to Application: A Practical Introduction to Neural Operators in Scientific Computing](https://arxiv.org/abs/2503.05598) (2025.03) - DeepONet, FNO, PCANet에 대한 구현 중심 가이드
- [Architectures, variants, and performance of neural operators: A comparative review](https://www.sciencedirect.com/science/article/abs/pii/S0925231225011907) (2025) - DeepONet, 적분 커널 연산자, Transformer 기반 신경 연산자에 대한 체계적 분석
- [Foundation Models for Environmental Science: A Survey](https://arxiv.org/abs/2504.04280) (2025.04) - 환경 분야 응용
- [Foundation Models in Bioinformatics](https://academic.oup.com/nsr/article/12/4/nwaf028/7979309) - 생물학 파운데이션 모델
- [Foundation Models for Materials Discovery](https://www.nature.com/articles/s41524-025-01538-0) (2025) - 소재 AI에 대한 관점 논문

#### 불확실성 정량화
- [Uncertainty quantification in scientific machine learning: Methods, metrics, and comparisons](https://www.sciencedirect.com/science/article/abs/pii/S0021999122009652) (J. Comput. Phys. 2023) - Psaros 등이 제시한 PINN과 신경 연산자를 위한 포괄적 UQ 프레임워크
- [A Survey on Uncertainty Quantification Methods for Deep Learning](https://arxiv.org/abs/2302.13425) (2023) - 불확실성 원인 관점에서의 UQ 방법 체계적 분류

#### 자동화와 자율 실험실
- [Self-Driving Laboratories for Chemistry and Materials Science](https://pubs.acs.org/doi/10.1021/acs.chemrev.4c00055) (Chem. Rev. 2024) - SDL 기술, 응용, 인프라에 대한 100페이지 포괄 리뷰
- [Autonomous 'self-driving' laboratories: a review of technology and policy implications](https://royalsocietypublishing.org/doi/10.1098/rsos.250646) (Royal Soc. Open Sci. 2025) - 정책과 안전 고려를 포함한 기술 리뷰

#### 정책과 전략적 관점
- [Artificial Intelligence for Science](https://www.csiro.au/-/media/d61/ai4science-report/ai-for-science-report-2022.pdf) (CSIRO 2022) - 60년간 과학 분야의 98%에 AI가 도입된 양상을 분석한 이정표 보고서
- [AI for Science 2025](https://www.nature.com/articles/d42473-025-00161-3) (Fudan University & Nature 2025) - 7개 과학 분야, 28개 연구 방향, 90개 이상의 과제에 걸친 AI의 변혁적 영향에 대한 포괄 보고서
- [AI in science evidence review](https://scientificadvice.eu/scientific-outputs/ai-in-science-evidence-review-report/) (European Scientific Advice 2024) - 연구에서 AI의 영향에 관한 정책 중심 증거 리뷰

### 🚀 AI 과학자와 자율 연구 (2024-2025 돌파구)
- [The AI Scientist: Towards Fully Automated Open-Ended Scientific Discovery](https://arxiv.org/abs/2408.06292) (2024.08) - 최초의 완전 자율 연구 시스템
- [The AI Scientist-v2: Workshop-Level Automated Scientific Discovery via Agentic Tree Search](https://arxiv.org/abs/2504.08066) (2025.04) - 에이전트형 트리 탐색으로 강화된 자율 연구
- [AI-Researcher: Autonomous Scientific Innovation](https://arxiv.org/abs/2505.18705) (2025.05) - 문헌에서 출판까지의 자율 연구 파이프라인과 Scientist-Bench 평가 프레임워크
- [InternAgent: When Agent Becomes the Scientist -- Building Closed-Loop System from Hypothesis to Verification](https://arxiv.org/abs/2505.16938) (2025.05) - 폐루프 연구 자동화로 MLE-Bench 1위를 달성한 멀티 에이전트 시스템
- [Autonomous Scientific Discovery Through Hierarchical AI Scientist Systems](https://arxiv.org/abs/2507.15951) (2025.07) - 자기 진화하는 멀티 에이전트 연구 시스템
- [ChemCrow: Augmenting large-language models with chemistry tools](https://arxiv.org/abs/2304.05376) (2023.04) - 화학 연구를 위한 LLM 에이전트
- [Autonomous chemical research with large language models](https://www.nature.com/articles/s41586-023-06792-0) - 자동화된 화학 실험
- [Coscientist: Autonomously planning and executing scientific experiments](https://www.nature.com/articles/s41586-023-06792-1) - 로봇 실험실 자동화
- [The AutoResearch Moment: From Experimenter to Research Director](https://www.preprints.org/manuscript/202603.1329) (2026.03) - 자율 연구의 주장 거버넌스에 관한 입장 논문으로, 에이전트 기반 과학을 평가하기 위한 '연구 책임자' 번들(목표 시트, 발견 추적, 검증 원장, 출처 번들)을 제안합니다

### 최근 진전과 도메인 응용
- [AlphaFold: Protein Structure Prediction](https://www.nature.com/articles/s41586-021-03819-2)
- [AI for Materials Discovery](https://www.nature.com/articles/s41578-023-00540-6) 
- [Large Language Models in Chemistry](https://arxiv.org/abs/2402.05852) (2024.02)
- [Cell2Sentence: Teaching Large Language Models the Language of Biology](https://arxiv.org/abs/2405.06147) (ICML 2024) - 단일 세포 전사체학을 위한 LLM
- [Scaling Large Language Models for Next-Generation Single-Cell Analysis](https://www.biorxiv.org/content/10.1101/2025.04.14.648850v2) (2025.04) - 270억 매개변수 생물학 언어 모델
- [Boltz-1: Democratizing Biomolecular Interaction Modeling](https://www.biorxiv.org/content/10.1101/2024.11.19.624167v2) (bioRxiv 2024) - AlphaFold3 수준의 정확도에 도달한 최초의 완전 오픈소스 모델
- [MOOSE: Large Language Models for Automated Open-domain Scientific Hypotheses Discovery](https://arxiv.org/abs/2309.02726) (ACL 2024) - LLM이 새롭고 타당한 과학 가설을 생성할 수 있음을 보여준 최초의 연구, ICML 최우수 포스터상 수상
- [Earth-Agent: Unlocking the Full Landscape of Earth Observation with Agents](https://arxiv.org/abs/2509.23141) (2025.09) - 104개의 전문 도구와 멀티모달 분석을 갖춘 지구 관측용 LLM 에이전트 프레임워크
- [MedAgents: Large Language Models as Collaborators for Zero-shot Medical Reasoning](https://arxiv.org/abs/2311.10537) (ACL 2024) - 역할극 LLM 에이전트를 활용한 의학 추론의 다학제 협업 프레임워크
- [MedAgentGym: A Scalable Agentic Training Environment for Code-Centric Reasoning in Biomedical Data Science](https://arxiv.org/abs/2506.04405) (2025.06) - 코드 중심 추론에 초점을 둔 생의학 AI 에이전트용 전문 학습 환경
- [Paper2Web: Let's Make Your Paper Alive!](https://arxiv.org/abs/2510.15842) (2025.10) - 학술 논문을 인터랙티브 웹사이트로 변환하는 AI 기반 작업과 포괄적 평가 프레임워크
- [DeepAnalyze: Agentic Large Language Models for Autonomous Data Science](https://arxiv.org/abs/2510.16872) (2025.10) - 커리큘럼 기반 학습을 적용한 자율 데이터 과학용 최초의 에이전트형 LLM
- [Democratizing AI scientists using ToolUniverse](https://arxiv.org/abs/2509.23426) (2025.09) - 600개 이상의 과학 도구로 어떤 LLM에서든 AI 과학자를 구축할 수 있는 범용 생태계
- [TxAgent: An AI Agent for Therapeutic Reasoning Across a Universe of Tools](https://arxiv.org/abs/2503.10970) (2025.03) - 약물 추론에서 92.1% 정확도를 달성해 GPT-4o를 25.8% 앞선 AI 에이전트
- [Aviary: Training Language Agents on Challenging Scientific Tasks](https://arxiv.org/abs/2412.21154) (2024.12) - 과학적 발견을 위한 언어 에이전트 학습 프레임워크
- [Feynman-0 Flash: First Steps Toward Scalable RL on Science Tasks](https://arxiv.org/abs/2612.07814) (2026.12) - GLM-5.3-Flash를 기반으로 물리학자가 작성한 물리학 연구 과제에서 오직 프로그램 기반 테스트 보상만으로 RL 학습한 과학용 에이전트 모델. Terminal-Bench-Science에서 pass@1 10.0%(기존 4.8%)를 기록했으며 전이 성능 향상의 대부분이 물리학 외 분야에서 나타남
- [Galactica: A Large Language Model for Science](https://arxiv.org/abs/2211.09085) (2022.11)

### 📈 평가와 벤치마크
- [ScienceAgentBench (ICLR 2025)](https://github.com/OSU-NLP-Group/ScienceAgentBench) - 4개 분야의 동료 심사 논문 44편에서 추출한 102개 실행 가능 태스크와 컨테이너화된 평가
- [Scientist-Bench](https://github.com/HKUDS/AI-Researcher) - LLM 에이전트가 생성한 연구 결과를 고품질 과학 연구와 비교하기 위한 포괄 벤치마크
- [SciTrust: Evaluating the Trustworthiness of Large Language Models for Science](https://impact.ornl.gov/en/publications/scitrust-evaluating-the-trustworthiness-of-large-language-models-) (2024) - 과학 LLM 신뢰성 평가 프레임워크
- [SciBench: Evaluating College-Level Scientific Problem-Solving Abilities](https://arxiv.org/abs/2307.10635) (2023) - 과학적 추론 벤치마크
- [ChartCoder Evaluation](https://aclanthology.org/2025.acl-long.363/) - 차트-코드 생성 벤치마크

---
## 🔬 도메인 특화 응용

### 🧬 생물학과 의학

#### 단백질 및 신약 발견
- [AtomWorks (RosettaCommons, bioRxiv 2025)](https://github.com/RosettaCommons/atomworks) - RosettaCommons가 제공하는 오픈 소스 "생체분자 모델링용 Torchvision": atomworks.io는 생체분자 구조 및 서열(mmCIF, PDB, FASTA, SMILES, MOL)을 파싱, 정제 및 변환하여 biotite 기반의 일관된 AtomArray 표현으로 통합하며, atomworks.ml은 딥러닝 파이프라인의 데이터셋 피처화 및 샘플링을 위한 조합 가능한 사전 구축 Transforms를 제공합니다. RosettaCommons Foundry 모델(RF3, RFD3, ProteinMPNN)의 학습 및 추론을 위한 공통 구조 백본입니다(DOI 10.1101/2025.08.14.670328, 479+ 스타, BSD-3-Clause, 활발히 유지보수 중)
- [CryoDRGN](https://github.com/ml-struct-bio/cryodrgn) - 신경망 기반 극저온 전자현미경 이질성 재구성으로, 단일 입자 이미지로부터 연속적인 3D 구조 분포를 모델링하며 CryoDRGN-ET는 세포 내 극저온 전자 단층촬영으로 확장됩니다 (MIT CSAIL, Nature Methods 2021/2024)
- [ModelAngelo](https://github.com/3dem/model-angelo) - 딥러닝을 이용해 극저온 전자현미경 밀도맵에서 원자 모델을 자동으로 구축하는 프로그램으로, 전자 밀도로부터 단백질 구조를 빠르고 정확하게 de novo로 규명할 수 있습니다 (3DEM/EMBL, 169+ stars)
- [Topaz (Nature Communications 2019)](https://github.com/tbepler/topaz) - 극저온 전자현미경을 위한 딥러닝 입자 선별 프레임워크로, positive-unlabeled 합성곱 신경망을 사용해 현미경 이미지에서 단백질 입자를 경쟁력 있는 정밀도로 검출하며 완전 지도학습 기준선보다 훨씬 적은 라벨 예시로 학습합니다. 극저온 전자현미경 구조 규명 파이프라인의 자동화 프런트엔드 역할을 하며 CryoSPARC/RELION 워크플로와 함께 사용되고, 사전 학습된 범용 모델, 현미경 이미지 노이즈 제거, CPU/GPU 추론을 제공합니다 (Bepler Lab, MIT, 222+ stars, GPL-3.0, 2019-2026 지속 유지보수)
- [AlphaFold](https://github.com/google-deepmind/alphafold) - 단백질 구조 예측
- [AlphaFold3](https://github.com/google-deepmind/alphafold3) - 단백질, 핵산, 저분자, 이온, 번역 후 변형의 통합 생체분자 구조 예측을 위한 AlphaFold 3 추론 파이프라인 (Google DeepMind, Nature 2024)
- [AlphaFold Server](https://alphafoldserver.com/) - Google DeepMind와 Isomorphic Labs가 제공하는 무료의 사용하기 쉬운 웹 플랫폼으로, AlphaFold 3 기반 생체분자 구조 및 상호작용 예측을 실행할 수 있습니다. 로컬 인프라가 없는 연구자도 검색 가능한 프로테옴 인터페이스를 통해 단백질, 핵산, 저분자, 이온, 번역 후 변형을 모델링할 수 있습니다 (2024)
- [AlphaProteo](https://github.com/google-deepmind/alphaproteo) - 고친화도 단백질 바인더의 de novo 설계를 위한 딥러닝 시스템으로, 다루기 어려운 세포 내 단백질을 포함한 다양한 표적 클래스에서 강한 결합을 달성하며 기존 습식 실험 스크리닝보다 훨씬 높은 성공률을 보입니다 (Google DeepMind, Nature 2024)
- [AlphaPulldown](https://github.com/KosinskiLab/AlphaPulldown) - AlphaFold-Multimer와 AlphaFold 3로 프로테옴 규모의 단백질-단백질 상호작용 스크리닝을 수행하는 자동화 파이프라인으로, 유연한 입력(UniProt ID, FASTA, 잔기 영역, 다중체, AF3 JSON 특징)과 히트 우선순위 지정을 위한 통합 하위 분석을 지원합니다 (Kosinski Lab, EMBL, Nature Protocols 2024, 317+ stars, GPL-3.0)
- [RareFold](https://github.com/PatrickBryant1/RareFold) - 비정규 아미노산을 포함한 단백질의 구조 예측과 설계를 가능하게 하여, 합성생물학 구축물과 확장 유전 암호 시스템을 AI로 모델링합니다 (133+ stars, 2025)
- [ColabFold (2025 Updates)](https://github.com/sokrypton/ColabFold) - AF3 JSON 내보내기와 데이터베이스 업데이트를 지원하는 AlphaFold/ESMFold의 접근성 높은 구현
- [OpenFold](https://github.com/aqlaboratory/openfold) - 학습 가능하고 메모리 효율적인 AlphaFold2의 PyTorch 재현 및 재학습 버전으로, 학습 역학과 분포 외 일반화에 대한 새로운 통찰을 제공합니다. 많은 하위 단백질 구조 예측·설계 파이프라인을 뒷받침하는 오픈소스 AlphaFold2 백본으로 널리 사용됩니다 (Columbia AlQuraishi Lab & OpenFold Consortium, Nature Methods 2024)
- [OpenFold3](https://github.com/aqlaboratory/openfold-3) - AlphaFold3를 재현한 완전 오픈소스(Apache 2.0) 생체분자 구조 예측 모델로, 학술 및 상업적 사용이 모두 무료입니다 (Columbia AlQuraishi Lab & OpenFold Consortium, 2025)
- [Protenix](https://github.com/bytedance/Protenix) - AlphaFold 3의 학습 가능한 PyTorch 재현
- [HelixFold3](https://github.com/PaddlePaddle/PaddleHelix/tree/dev/apps/helixfold3) - 바이두가 PaddlePaddle로 AlphaFold3를 오픈소스 재현한 것으로, PaddleHelix 생물정보 컴퓨팅 플랫폼 내에서 단백질, 핵산, 리간드, 이온, 번역 후 변형에 걸친 통합 생체분자 구조 예측을 위한 사전 학습 가중치와 추론 파이프라인을 제공합니다 (Baidu, bioRxiv 2024)
- [RoseTTAFold-All-Atom](https://github.com/baker-laboratory/RoseTTAFold-All-Atom) - 단백질-핵산-저분자-금속 이온 복합체에 대한 전원자 생체분자 구조 예측으로, 단백질을 넘어선 공유 결합 변형과 조립체를 정확히 모델링합니다 (Baker Lab, Science 2024)
- [Chai-1](https://github.com/chaidiscovery/chai-lab) - 생체분자 구조 예측(단백질, 저분자, DNA, RNA, 글리칸)을 위한 멀티모달 파운데이션 모델로, 벤치마크 전반에서 SOTA를 달성하고 선택적 MSA/템플릿 지원을 제공합니다 (Chai Discovery, 2024)
- [Chai-2 (Chai Discovery, 2025)](https://github.com/chaidiscovery/chai-lab) - 생체분자 구조 예측을 위한 차세대 멀티모달 파운데이션 모델로, CASP16에서 1위를 차지하고 CASP16 데이터셋에서 AlphaFold 3를 능가하며 항체-항원 및 단백질-단백질 복합체에서 큰 향상을 보입니다. 가중치가 공개되어 있고 무료 웹 인터페이스도 제공합니다 (저장소 2K+ stars)
- [IntelliFold](https://github.com/IntelliGen-AI/IntelliFold) - 단백질, 핵산, 복합체에 걸친 범용 및 전문화된 생체분자 구조 예측을 위한 제어 가능한 파운데이션 모델로, 대화형 예측 워크플로를 위한 공개 웹 서버를 갖추고 있습니다 (IntelliGen AI, 223+ stars, Apache 2.0, 2025)
- [SimpleFold (Apple, arXiv 2025)](https://github.com/apple/ml-simplefold) - 범용 Transformer 층만 사용하는 플로 매칭 단백질 폴딩 모델로, 3B 파라미터로 확장되어 860만 개 이상의 증류 구조로 학습되었습니다. 복잡한 도메인 특화 아키텍처에 대한 의존에 의문을 제기하며 PyTorch와 MLX 백엔드를 지원하고 모델 규모는 100M에서 3B 파라미터입니다 (985+ stars, MIT License)
- [NeuralPLexer](https://github.com/zrqiao/NeuralPLexer) - 다중 스케일 심층 생성 모델로 상태 특이적 단백질-리간드 복합체 구조를 예측하여, 분자 상호작용을 컨포메이션 상태에 맞춰 모델링합니다 (329+ stars, 2024)
- [Boltz](https://github.com/jwohlwend/boltz) - AlphaFold3 수준의 정확도를 달성한 최초의 완전 오픈소스 모델로, 결합 친화도 예측이 1000배 빠릅니다 (MIT)
- [Boltz-2 (MIT & Recursion, 2025)](https://github.com/jwohlwend/boltz) - 단백질-리간드 복합체 구조와 결합 친화도를 단일 프레임워크에서 함께 예측하는 차세대 생체분자 파운데이션 모델입니다. FEP+ 벤치마크에서 약 20초 만에 FEP 수준 정확도(Pearson 상관 약 0.62)를 달성하고, CASP16 친화도 챌린지에서 모든 방법을 능가하며 MF-PCBA 히트 발굴 스크리닝에서 평균 정밀도를 두 배로 높입니다 (MIT License)
- [BoltzGen](https://arxiv.org/abs/2511.18345) - 생성 모델을 통한 de novo 단백질 바인더 설계로, 시험한 신규 표적의 66%에서 나노몰 결합을 달성합니다 (MIT, 2025)
- [Proteina-Complexa](https://github.com/NVIDIA-Digital-Bio/Proteina-Complexa) - 테스트 시점 최적화를 갖춘 플로 기반 생성 모델로 원자 수준 단백질 바인더를 설계하며, 바인더 벤치마크에서 SOTA입니다 (ICLR 2026 Oral, NVIDIA)
- [PXDesign (ByteDance, 2025)](https://github.com/bytedance/PXDesign) - Protenix 파운데이션 모델 기반의 빠르고 모듈식이며 정확한 de novo 단백질 바인더 설계로, 다양한 표적에서 17-82%의 나노몰 히트율을 달성하고 AlphaProteo와 RFdiffusion 같은 기존 방법보다 2-6배 개선되었습니다 (229+ stars, Apache 2.0)
- [ODesign (OTeam-AI4S, 2025)](https://github.com/OTeam-AI4S/ODesign) - 전대전 생체분자 상호작용 설계를 위한 전원자 생성 월드 모델로, 에피토프 수준의 세밀한 제어로 단백질, 핵산, 저분자, 환형 펩타이드의 모달리티 교차 생성을 가능하게 하고 모달리티별 기준선보다 2-4 자릿수 빠른 설계 처리량을 제공합니다 (316+ stars, Apache 2.0)
- [OpenDDE (Aureka Research, 2026)](https://github.com/aurekaresearch/OpenDDE) - 공동 폴딩을 신약 발견에서 단백질, 핵산, 저분자의 구조 예측·설계·최적화를 위한 확장 가능한 엔진으로 바꾸는 오픈소스 전원자 생체분자 파운데이션 모델입니다. PXMeter-AB, FoldBench-AB, 2026ARK-AB 항체-항원 벤치마크에서 1위를 차지했습니다 (263+ stars, Apache 2.0)
- [La-Proteina (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/la-proteina) - 단백질의 아미노산 서열과 주쇄 및 곁사슬을 포함한 완전한 원자 구조를 함께 생성하는 부분 잠재 플로 매칭 모델 (2025)
- [Proteina (NVIDIA, ICLR 2025 Oral)](https://github.com/NVIDIA-Digital-Bio/proteina) - 계층적 폴드 클래스 라벨을 조건으로 사용하는 대규모 플로 기반 단백질 주쇄 생성기로, 맞춤형 확장형 Transformer 아키텍처를 통해 제어 가능한 de novo 단백질 설계를 가능하게 합니다 (264+ stars)
- [xfold](https://github.com/Shenggan/xfold) - AlphaFold3의 대중화: 단백질 구조 예측 연구를 가속하기 위한 PyTorch 재구현
- [MegaFold](https://github.com/Supercomputing-System-AI-Lab/MegaFold/) - AlphaFold3 학습을 가속하는 크로스 플랫폼 시스템 최적화로, 1.73배 속도 향상과 1.23배 메모리 절감을 제공합니다
- [BioNeMo Inference Runtime (NVIDIA BioNeMo, 2026)](https://github.com/NVIDIA-BioNeMo/BioNeMo-Inference-Runtime) - 생체분자 구조 예측 및 설계를 위한 GPU 가속 추론 런타임으로, TensorRT 엔진 빌드 없이 융합 CUDA/CuTeDSL 커널, CUDA 그래프, GPU 상주 피처화 및 리사이클링을 갖춘 5단계 FASTA/MSA-to-PDB/mmCIF 파이프라인 뒤에 Boltz-1/2(친화도 포함), OpenFold2/3, Protenix, RFProteína를 통합하며 H100에서 기준 PyTorch `torch.compile`/eager 대비 OpenFold3 6.27x/8.20x, Boltz-2 3.81x/6.35x 기하평균 속도 향상을 달성, `bionemo-ir` PyPI 패키지로 배포(90+ 스타, Apache 2.0)
- [Biomolecular Inference Optimization Kits (Anthropic, 2026)](https://github.com/anthropics/uplifting-biomolecular-modeling) - 오픈 단백질 및 유전체 ML 도구를 위한 36개의 드롭인 추론 최적화 키트 — 공접힘(AlphaFold3, Boltz-2, OpenFold3, Protenix v1/v2, Chai-1, RoseTTAFold3, OpenDDE), 바인더 및 백본 설계(RFdiffusion1/3, Proteina-Complexa, Genie 3, BoltzGen, BindCraft, PXDesign), 단백질/유전체 언어 모델(ProteinMPNN, ESMFold2, ESMC, Evo 2), 조절 유전체학(Enformer, Borzoi, ChromBPNet, GPN-Star)을 포괄하며 — 융합 CUDA/Triton/XLA 커널(FlashPairformer, 삼각 어텐션/곱셈), 통합 `off`/`exact`/`fast`/`big` 모드(`exact`에서 비트 동일 출력; H100 `big` 모드는 단일 GPU에서 최대 3,000개 Boltz-2 토큰 또는 6,000개 OpenFold3 토큰 처리), 멀티 GPU 분할(`--n_gpu P`)을 갖춘 공통 런타임을 공유하고, H100 80 GB를 대상으로 고정된 Docker/Apptainer/venv 스택으로 패키징됨 (416+ 스타, Apache 2.0)
- [Graphormer](https://github.com/microsoft/Graphormer) - 분자 모델링을 위한 범용 딥러닝 백본
- [DiffDock](https://github.com/gcorso/DiffDock) - 확산 기반 분자 도킹으로 블라인드 도킹에서 SOTA를 달성하며, 리간드 포즈 예측을 SE(3) 상의 생성적 확산으로 다룹니다. DiffDock-L 업데이트로 일반화 성능을 개선했습니다 (MIT CSAIL, ICLR 2023)
- [GNINA](https://github.com/gnina/gnina) - AutoDock Vina를 합성곱 신경망 스코어 함수로 확장한 분자 도킹 딥러닝 프레임워크로, 다양한 표적 클래스에서 우수한 가상 스크리닝 농축과 포즈 예측을 달성합니다. 제약 분야의 구조 기반 신약 설계에서 널리 채택됩니다 (J. Cheminformatics, 915+ stars, 지속 유지보수)
- [DynamicBind (NeurIPS 2024)](https://github.com/luwei0917/DynamicBind) - 리간드 특이적 단백질-리간드 복합체 구조를 동적 수용체 컨포메이션 유연성과 함께 예측하는 심층 등변 생성 모델로, 유연한 단백질 표적에 대한 정확한 도킹을 가능하게 합니다
- [PLACER](https://github.com/baker-laboratory/PLACER) - 완전히 원자 수준에서 동작하는 그래프 신경망으로, 단백질-리간드 컨포메이션 앙상블 예측과 도킹을 수행하며 빠른 확률적 디노이징으로 다양한 해를 생성해 컨포메이션 이질성을 모델링합니다 (Baker Lab, bioRxiv 2025)
- [targetdiff](https://github.com/guanjq/targetdiff) - 표적 인식 분자 생성을 위한 3D 등변 확산 (ICLR2023)
- [DiffSBDD (Nature Machine Intelligence 2024)](https://github.com/arneschneuing/DiffSBDD) - 구조 기반 신약 설계를 위한 E(3) 등변 확산 모델로, 연속 원자 좌표와 이산 원자/결합 유형을 함께 디노이징하여 단백질 결합 포켓의 기하를 조건으로 3D 분자를 생성합니다. 스캐폴드 호핑과 링커 설계 워크플로를 가능하게 하며 CrossDocked2020 벤치마크에서 강한 결합 친화도와 타당성을 보입니다 (MIT, 534+ stars, 다수 인용)
- [SeFMol (Science Advances 2026)](https://github.com/ispc-lab/SeFMol) - 강화학습을 활용한 구조 기반 신약 설계용 반유연 분자 확산 모델로, 20배 빠른 샘플링을 달성하고 분자 설계를 위한 노코드 웹 플랫폼을 제공합니다 (ISPC Lab, 퉁지대학, 2026)
- [LDDM (bioRxiv 2026)](https://github.com/LPDI-EPFL/lddm) - 합성 가능한 구조 기반 신약 설계를 위한 통합 포켓 조건화 3D 생성 모델로, de novo 설계, 프래그먼트 성장과 연결, 도킹, 공유 결합 리간드의 부분 도킹, 국소 프로그래밍 가능 설계를 단일 모델에서 다룹니다. 가상 화학 공간에서의 합성 가능한 생성은 전향적 리간드 설계 사례 연구에서 검증되었으며, 모델과 데이터는 Zenodo에 공개되었습니다 (EPFL LPDI, 105+ stars, MIT License, 2026)
- [ShEPhERD-2 (MIT Coley Lab, bioRxiv 2026)](https://github.com/coleygroup/shepherd2) - 분자 설계를 위한 구성 가능한 언어로서 명시적 상호작용 프로필(형상, 정전기, 약리포어)을 조건으로 하는 3D 분자 생성 확산 모델로, 약리포어 우선순위 지정, 하위구조 제약, 다중 프로필 구성을 지원하여 생체등위 fragment 병합, 이중 표적 설계, 선택성 엔지니어링, 모달리티 점프에 활용할 수 있습니다. HuggingFace 가중치, xTB 이완을 포함한 CLI/Python API, MolGenBench/MOSES 평가 스크립트를 제공합니다 ([bioRxiv 2026.09.10.750648](https://doi.org/10.64898/2026.09.10.750648), 72+ stars, MIT License)
- [ReQFlow](https://github.com/AngxiaoYue/ReQFlow) - 효율적인 단백질 주쇄 생성을 위한 Rectified Quaternion Flow로, RFDiffusion보다 37배 빠르고 설계 가능성 0.972입니다 (ICML 2025)
- [AlphaFlow](https://github.com/bjing2016/alphaflow) - 플로 매칭으로 AlphaFold를 미세 조정하여 단백질 컨포메이션 앙상블을 생성하며, 실험적 PDB 상태와 생리적 온도의 분자 동역학 앙상블을 모두 다룹니다. ESMFlow 변형도 포함합니다 (MIT, 526+ stars, 2024)
- [BioEmu](https://github.com/microsoft/bioemu) - 단백질 평형 컨포메이션을 MD 시뮬레이션보다 10만 배 빠르게 샘플링하는 마이크로소프트의 생성 모델로, 단일 GPU에서 도메인 운동, 국소 언폴딩, 숨은 결합 포켓을 예측합니다 (Science 2025)
- [STARLING (Holehouse Lab, Nature 2026)](https://github.com/idptools/starling) - 서열로부터 본질적 무질서 단백질과 영역의 거친 입자 컨포메이션 앙상블을 예측하는 잠재 공간 확률적 디노이징 확산 모델로, GPU/CPU 추론, 궤적 내보내기, FAISS 기반 유사도 검색을 제공합니다 (67+ stars, LGPL-3.0)
- [dynamicPDB (AAAI 2025)](https://github.com/fudan-generative-vision/dynamicPDB) - 새로운 데이터셋과 SE(3) 모델 확장을 통해 동적 거동과 물리적 성질을 단백질 구조에 통합한 동적 단백질 데이터뱅크로, 단백질 컨포메이션 지형을 더 풍부하게 이해할 수 있습니다 (푸단대학, 784+ stars)
- [ProteinMPNN](https://github.com/dauparas/ProteinMPNN) - 주쇄 구조로부터 딥러닝 기반 단백질 서열 설계(역폴딩)를 수행하며, 서열 회수율 52.4%(Rosetta 32.9%)를 달성한 현대 단백질 설계 파이프라인의 핵심 도구입니다 (Baker Lab, Science 2022)
- [LigandMPNN](https://github.com/dauparas/LigandMPNN) - 저분자 리간드, 금속 이온, 핵산 맥락에서 단백질 서열을 설계하는 ProteinMPNN의 확장으로, 결합 부위 엔지니어링과 보조인자 재설계를 가능하게 합니다 (Baker Lab)
- [ColabDesign](https://github.com/sokrypton/ColabDesign) - Google Colab을 통해 이용 가능한 단백질 설계 플랫폼으로, AlphaFold2, RoseTTAFold, ProteinMPNN을 통합해 de novo 환각 설계, 고정 주쇄 설계, 바인더 설계를 지원합니다 (Sergey Ovchinnikov, 2022+)
- [BindCraft](https://github.com/martinpacesa/BindCraft) - AlphaFold2 역전파, MPNN, PyRosetta를 사용하는 간단하고 정확한 de novo 단백질 바인더 설계 파이프라인으로, 바인더 발굴을 자동화합니다 (bioRxiv 2024)
- [BindCraft2](https://github.com/PacesaLab/BindCraft2) - BindCraft의 후속작으로, de novo 미니단백질, 대형 바인더, 선형·고리형 펩타이드, 호모-올리고머, 다중 도메인 바인더, 항체 포맷(VHH, scFv, Fab) 및 안키린 반복 스캐폴드를 하나의 프리셋 기반 워크플로로 통합합니다. AlphaFold2 서열 최적화와 ProteinMPNN 재설계, 독립적인 AlphaFold 모델 평가, 구조/계면 필터를 결합하며 단계별 JSON 설정, 핫스팟 타기팅, 선택적 VHH 인간화 및 PDB/mmCIF/FASTA 입력을 지원합니다(취리히 대학교 Pacesa Lab, Zenodo DOI 10.5281/zenodo.24438235, 490+ 스타, 호스팅 제한 소스 공개 라이선스, 2026)
- [Genie 2](https://github.com/aqlaboratory/genie2) - 다중 모티프 스캐폴딩 기능을 갖춘 확장 가능한 단백질 구조 설계용 확산 모델로, SE(3) 등변 어텐션과 대규모 데이터 증강을 통해 설계 가능성, 다양성, 새로움에서 최첨단을 달성합니다 (AlQuraishi Lab, 2024)
- [Genie 3 (AlQuraishi Lab, 2026)](https://github.com/aqlaboratory/genie3) - 단백질 설계를 위한 빠른 전원자 SE(3) 등변 확산 모델로, 무조건 생성, 모티프 스캐폴딩, 바인더 설계에서 최첨단 성능을 달성하면서 등변 아키텍처의 계산 효율을 유지합니다 (bioRxiv 2026)
- [Chroma](https://github.com/generatebio/chroma) - 확산 모델링, 등변 그래프 신경망, 조건부 랜덤 필드를 사용해 다양한 전원자 구조를 효율적으로 샘플링하는 프로그래밍 가능한 단백질 설계 생성 모델입니다. 서브구조, 대칭, 형태, 신경망 예측을 위한 조합 가능한 조건화기로 조건부 생성을 지원하며, 결정학적으로 검증되었습니다 (Generate Biomedicines, Nature 2023)
- [EvoDiff](https://github.com/microsoft/evodiff) - 진화 규모 데이터베이스에서 생성적 단백질 서열 설계를 위한 이산 확산 프레임워크로, 무조건 생성, 진화 유도 조건부 설계, 모티프 스캐폴딩, 본질적 무질서 영역 생성을 순서 독립적 자기회귀 확산으로 지원하여 구조 사전 없이 서열만으로 단백질 설계를 가능하게 합니다 (Microsoft Research, Nature Communications 2024)
- [DISCO](https://github.com/DISCO-design/DISCO) - 화학의 DNA 인코딩을 가능하게 하는 범용 멀티모달 단백질 설계 프레임워크로, 프로그래밍 가능한 효소 설계와 확산 기반 생성 모델링을 통한 다양한 단백질 생성을 실현합니다 (190+ stars, Apache 2.0, 2026)
- [SwitchCraft](https://github.com/bjing2016/switchcraft) - 구조 예측 모델로 매개변수화된 구성적 설계 제약을 통한 역전파로 상태 전환 단백질을 설계하는 프로그래밍 방식 프레임워크입니다. 임의의 저분자 분석물에 대한 알로스테릭 조절자와 형광 바이오센서의 de novo 설계를 가능하게 합니다 (79+ stars, MIT License, ICML 2026)
- [RFdiffusion3](https://github.com/RosettaCommons/RFdiffusion) - 단백질 구조 설계를 위한 최신 RFdiffusion으로, 10배 속도 향상과 원자 수준 정밀도를 제공합니다 (2025년 12월)
- [RFD4-Proteina (Baker Lab × NVIDIA, 2026)](https://github.com/RosettaCommons/RFD4-Proteina) - 서열-구조 공동 설계를 갖춘 생체분자 설계용 플로 매칭 파운데이션 모델로, 단량체, 단백질 및 DNA 바인더, 항체와 나노바디, 효소와 모티프 스캐폴딩, 저분자 포켓을 아우릅니다. 주석이 달린 CIF 입력이나 텍스트 기반 YAML 명세(고정 모티프, 핫스팟, 매몰, 수소 결합)로 풍부한 조건화를 제공하고, 구조 예측 오라클로 채점되는 보상 유도 빔 서치, 기존 구조를 정련하거나 다양화하는 부분 확산을 지원합니다. PyPI 패키지, Hugging Face 가중치·데이터셋·Diffusers 파이프라인, 브라우저 Studio Spaces를 제공합니다 (bioRxiv 2026, 637+ stars, BSD-3-Clause)
- [RFantibody](https://github.com/RosettaCommons/RFantibody) - RFdiffusion 위에 구축된 구조 기반 de novo 항체 설계 파이프라인으로, 표적 특이적 항체를 계산적으로 생성합니다 (RosettaCommons, 2025)
- [IgGM](https://github.com/TencentAI4S/IgGM) - 기능성 항체 및 나노바디 설계를 위한 생성 파운데이션 모델로, de novo 생성, 친화도 성숙, 역설계, 구조 예측, 인간화를 지원합니다 (Tencent AI4S, ICLR 2025)
- [DrugAssist](https://github.com/blazerye/DrugAssist) - LLM 기반 분자 최적화 도구
- [GenMol](https://github.com/NVIDIA-Digital-Bio/genmol) - 마스크 이산 확산과 분자 맥락 유도를 통한 프래그먼트 기반 생성을 사용하는 ICML 2025 신약 발견 제너럴리스트 (NVIDIA)
- [FoldBack (AISciLab, 2026)](https://github.com/AISciLab/FoldBack) - 단백질 언어 모델의 멀티모달 어댑터 튜닝(ESMC + ProteinMPNN 특징)을 통해 수용체 서열과 구조를 맥락으로 다루는 표적 인식 펩타이드 설계 프레임워크입니다. 강화학습 기반 3D 동적 피드백(ESMFold 구조 평가)으로 비현실적인 펩타이드 컨포메이션을 억제합니다. 펩타이드-표적 친화도, 구조 품질, 물리화학적 성질, 다양성, 새로움을 아우르는 체계적 평가 파이프라인을 갖추고 있습니다 (142+ stars, Apache 2.0, 2026)
- [REINVENT](https://github.com/MolecularAI/Reinvent) - Transformer 아키텍처를 사용한 de novo 분자 설계용 산업급 강화학습 기반 생성 플랫폼으로, 다목적 최적화, 스캐폴드 장식, 커리큘럼 학습을 지원합니다 (AstraZeneca MolecularAI, REINVENT 4, 2024)
- [mint](https://github.com/VarunUllanat/mint) - 단백질-단백질 상호작용의 언어 학습
- [Mol-Instructions](https://github.com/zjunlp/Mol-Instructions) - 화학/생물학 LLM을 위한 대규모 생체분자 명령 데이터셋 (ICLR2024)
- [Uni-Mol](https://github.com/deepmodeling/Uni-Mol) - 2억 900만 개 컨포메이션을 갖춘 범용 3D 분자 사전 학습 프레임워크로, Uni-Mol2는 8억 개 컨포메이션에서 11억 파라미터로 확장되어 분자 성질 예측, 도킹, 양자 화학에 사용됩니다 (ICLR 2023, NeurIPS 2024)
- [ChemBERTa](https://github.com/seyonechithrananda/bert-loves-chemistry) - 화학 언어 모델
- [DeepChem](https://github.com/deepchem/deepchem) - 화학을 위한 머신러닝
- [TorchDrug](https://github.com/DeepGraphLearning/torchdrug) - 신약 발견을 위한 강력하고 유연한 머신러닝 플랫폼으로, PyTorch 백엔드 기반의 분자 성질 예측, 생성 모델, 지식 그래프 추론, 반응 예측 도구를 제공합니다 (1.5K+ stars)
- [DeepMol](https://github.com/BioSystemsUM/DeepMol) - 신약 발견 워크플로를 위한 통합 ML/DL 프레임워크로, RDKit, DeepChem, scikit-learn을 SHAP 설명 가능성과 함께 통합합니다
- [Chemprop](https://github.com/chemprop/chemprop) - 분자 성질 예측, ADMET 모델링, 반응 예측을 위한 메시지 패싱 신경망으로, MoleculeNet에서 SOTA를 달성하고 제약 신약 발견에서 널리 사용됩니다 (MIT, 2.3K+ stars)
- [KERMT (NVIDIA BioNeMo, arXiv 2025/2026)](https://github.com/NVIDIA-BioNeMo/KERMT) - 저분자 약물 물성 예측(ADMET 및 동역학)을 위한 사전 학습된 Graph-Transformer 모델로, 멀티 GPU 분산 사전 학습, 작업 친화도 기반 그룹화 멀티태스크 파인튜닝, cuik-molmaker 기반 GPU 가속 피처화로 GROVER를 확장; HuggingFace에 대조 사전 학습된 NV-KERMT-70M v2.1 가중치를 공개해 KERMT 베이스라인 대비 Biogen 7.6%, ExpansionRX 9.9%, ChEMBL-MT 9.5% 성능을 향상했으며 두 가지 멀티태스크 ADMET 벤치마크 분할과 에이전트 스킬을 함께 제공 (109+ stars, Apache 2.0 코드 / NVIDIA Open Model Agreement 가중치)
- [Madrigal (Harvard Zitnik Lab, arXiv 2025)](https://github.com/mims-harvard/Madrigal) - 전임상 데이터로부터 약물 병용의 임상 결과를 예측하는 통합 멀티모달 모델로, 21,842개 화합물의 분자 구조·지식 그래프·세포 생존율·전사체 모달리티를 공유 잠재 공간에 정렬하여 일부 모달리티에서만 관측된 약물도 병용 결과를 예측할 수 있습니다. 전문가 큐레이션 158건과 환자 보고 795건의 병용 결과로 학습되었으며([arXiv 2503.02781](https://arxiv.org/abs/2503.02781)), 임상시험군 직접 비교 28건 중 25건(호중구감소증·빈혈·탈모증·저혈당 발생률) 및 종단 환자 코호트, 독립 종양학 코호트, AML 환자 유래 이종이식(PDX) 모델에서 검증되었습니다. 사전 계산된 DrugBank/TWOSIDES 정규화 순위 예측 점수, Harvard Dataverse를 통한 모달리티 사전학습·미세조정 체크포인트 및 퀵스타트 노트북을 제공합니다 (45+ 스타, MIT 라이선스, 활발히 유지보수 중)
- [RDKit](https://github.com/rdkit/rdkit) - 케모인포매틱스 툴킷
- [ParetoMol (Digital Discovery 2026)](https://github.com/IlkhamFY/paretomol) - 동료 심사를 거친(DOI 10.1039/D6DD00366D) 브라우저 기반 워크벤치로, 서버 업로드 없이 RDKit.js를 통해 전적으로 클라이언트 측에서 약물 유사 분자의 다목적 파레토 프런티어 분석을 수행하며, CLI 패키지와 MCP/에이전트 벤치마킹 하니스를 함께 제공합니다. 내장된 ParetoADMET 모델은 22개 TDC ADMET 엔드포인트에서 벤치마크 평가되었습니다(10+ 스타, MIT License, 2026)
- [nvMolKit (NVIDIA BioNeMo, 2025)](https://github.com/NVIDIA-BioNeMo/nvMolKit) - 분자 유사도, 컨포머 생성, 기하 완화 등 계산 화학의 핵심 작업을 위한 고성능 GPU 가속 라이브러리로, 신약 발견과 분자 모델링 워크플로를 가속하도록 설계되었습니다 (264+ stars, Apache 2.0)
- [Open Targets](https://www.opentargets.org/) - 약물 표적을 체계적으로 식별하고 우선순위를 정하기 위한 오픈소스 데이터 통합 플랫폼으로, EMBL-EBI, Wellcome Sanger Institute, 제약 파트너의 유전학, 유전체학, 화학, 약리학 데이터를 결합해 치료제 발견을 가속합니다
- [ESM3](https://github.com/evolutionaryscale/esm) - 단백질 서열, 구조, 기능을 함께 추론하는 980억 파라미터 프런티어 생성 모델로, 27억 8000만 개 단백질로 학습되었습니다. 알려진 GFP와 서열 동일성이 58%에 불과한 신규 형광 단백질(esmGFP)을 생성했습니다 (EvolutionaryScale, 2024)
- [ESM Cambrian / ESMC (EvolutionaryScale & Chan Zuckerberg Biohub, arXiv 2025)](https://github.com/Biohub/esm) - 수십억 개 단백질 서열로 학습된 프런티어 단백질 언어 모델(300M/600M/6B)로, ESM2를 넘어서는 새로운 비지도 확장 프런티어를 확립하고 장거리 구조 이해가 창발합니다. ESMFold2 구조 예측(Foldbench 단백질-단백질 및 항체-항원 복합체에서 SOTA DockQ 통과율, 실험실 검증된 de novo 바인더/scFv 설계 프로토콜)과 68억 개 단백질을 희소 오토인코더로 해석 가능한 월드 모델 특징으로 매핑하는 ESM Atlas를 함께 제공합니다 (2.9K+ stars, 2025-2026)
- [ProtTrans](https://github.com/agemagician/ProtTrans) - 수천 개의 GPU와 Google TPU에서 Transformer 아키텍처로 학습된 최첨단 단백질 사전 학습 언어 모델로, 단백질 성질 예측, 특징 추출, 다양한 하위 과제로의 전이 학습을 가능하게 합니다 (1.3K+ stars, MIT, 2020-2026)
- [ProGen3 (Profluent, 2025)](https://github.com/profluent-ai/progen3) - Profluent의 ProGen3 단백질 언어 모델 패밀리 공개판으로, 서열 및 구조 조건부 생성을 지원하는 PMC-15B를 포함하며 단백질 설계, 제로샷 적합도 예측, 항체 엔지니어링에서 적합도 및 도킹 벤치마크 최첨단 성능을 보입니다 (114+ stars, Apache 2.0)
- [ProstT5 (NAR Genomics and Bioinformatics 2024)](https://github.com/mheinzinger/ProstT5) - 단백질 서열과 구조 사이를 번역하는 이중 언어 단백질 언어 모델로, Foldseek의 3Di 구조 알파벳을 사용해 1700만 개 AlphaFoldDB 구조에서 ProtT5-XL로부터 미세 조정되었습니다. 서열 대 구조 예측, 구조 대 서열 역폴딩, 통합 단백질 표현 학습을 가능하게 합니다 (RostLab, 310+ stars)
- [ESMFold](https://github.com/facebookresearch/esm) - ESM 모델로부터의 단백질 구조 예측
- [SaProt](https://github.com/westlake-repl/SaProt) - 3D 구조 어휘(Foldseek)를 사용해 서열-구조 공동 사전 학습을 수행하는 구조 인식 단백질 언어 모델로, 단백질 엔지니어링과 적합도 예측 벤치마크에서 SOTA를 달성합니다 (ICML 2024, 저장성대학 & Repl)
- [InterPLM (Nature Methods 2025)](https://github.com/ElanaPearl/InterPLM) - 희소 오토인코더를 통해 단백질 언어 모델에서 해석 가능한 특징을 발견하여, 단백질 엔지니어링과 설계를 위한 PLM 표현의 기제적 이해를 가능하게 합니다 (288+ stars, MIT License)
- [AiCE (Cell 2025)](https://github.com/ScorpioLea/AiCE) - 구조적·진화적 제약을 단백질 역폴딩 모델에 통합해 단백질 기능을 최적화하는 AI 지원 변이 제안 접근으로, ProteinMPNN, LigandMPNN, ESM-IF1, SaProt과 호환됩니다 (중국과학원, 359+ stars)
- [EVOLVEpro](https://github.com/mat10d/EvolvePro) - 소수 샷 능동 학습으로 단백질 활성을 최적화하는 인 실리코 방향성 진화 프레임워크로, 최소한의 실험 데이터로 빠른 단백질 엔지니어링을 가능하게 합니다 (352+ stars, 2023)
- [MULTI-evolve (Arc Institute, Science 2026)](https://github.com/ArcInstitute/MULTI-evolve) - 복잡한 다중 돌연변이 단백질을 엔지니어링하기 위한 실험실 연계(lab-in-the-loop) 방향성 진화 프레임워크입니다. 단백질 언어 모델 제로샷 앙상블이 단일 돌연변이를 지명하고, 실험으로 측정한 단일/이중 돌연변이 적합도가 시너지 5-7개 이상 돌연변이 조합으로 외삽하는 신경망을 학습시키며, MULTI-assembly가 유전자 합성을 위한 닉킹 기반 돌연변이 유발 올리고를 생성해 약 200회 측정만으로 엔지니어링 캠페인을 단일 라운드로 압축합니다. APEX에서 100배 이상의 촉매 활성 개선, dCasRx에서 10배, 항-CD122 항체에서 다목적 이득으로 검증되었습니다 (Science, DOI 10.1126/science.aea1820, 96+ 스타, Apache 2.0)
- [DPLM (ByteDance, ICML 2024 / ICLR 2025)](https://github.com/bytedance/dplm) - 단백질 서열과 구조에 대한 다양한 생성·예측 능력을 보여주는 확산 단백질 언어 모델 패밀리로, 멀티모달 공동 생성, 조건부 폴딩, 역폴딩, 모티프 스캐폴딩, 표현 학습을 포함하며 사전 학습 가중치와 학습 스크립트를 공개합니다 (327+ stars, ICML 2024, ICLR 2025, ICML 2025 Spotlight)
- [Foldseek](https://github.com/steineggerlab/foldseek) - 학습된 3Di 구조 알파벳(VQ-VAE)을 사용해 3차 상호작용을 구조 토큰으로 이산화하여 빠르고 정확한 단백질 구조 검색을 제공하며, 서열 검색 속도로 단백질 우주 규모의 구조 정렬을 가능하게 합니다(DALI/TM-align보다 4-5 자릿수 빠름). SaProt, ESMAtlas 검색, AFDB 클러스터링 파이프라인 등 많은 AI4S 도구를 뒷받침합니다 (Steinegger Lab, Nature Biotechnology 2023)
- [ImmunoStruct (Nature Machine Intelligence 2025)](https://github.com/KrishnaswamyLab/ImmunoStruct) - 펩타이드-MHC 단백질 서열, 구조, 생화학적 성질을 통합해 감염병 에피토프와 암 네오에피토프의 클래스 I 면역원성을 암-야생형 대조 학습으로 예측하는 멀티모달 딥러닝 프레임워크로, 개인화 백신 설계를 가능하게 합니다 (Krishnaswamy Lab, 예일대학)
- [mosaic](https://github.com/escalante-bio/mosaic) - Boltz, AlphaFold2, OpenFold3, ProteinMPNN, ESM을 JAX 기반 경사 최적화로 연속 완화 서열 공간에서 통합하는 복합 목적 단백질 설계 프레임워크로, 다중 성질 바인더 설계에 사용합니다 (319+ stars, MIT License, 2025)
- [Chaperone (RosettaCommons, bioRxiv 2026)](https://github.com/RosettaCommons/chaperone) - 신뢰할 수 있는 에이전틱 단백질 설계를 위해 구조생물학 도구를 상호 운용 가능하게 만드는 통합 툴셋 하네스로, 설계·폴딩·서열·분석 블록(RFD3/RFD2, Proteina-Complexa, BindCraft, BoltzGen, DISCO, Protein/LigandMPNN, AF3, RF3, Boltz-2, Chai-1, Protenix, OpenFold3, ESMFold2 및 RMSD/Foldseek/RASA/H-bond 지표)을 자동 SLURM 오케스트레이션, 청킹, 경로 추적을 갖춘 재현 가능한 파이프라인으로 연결한다. Claude Code/Codex가 파이프라인을 작성·실행·디버깅할 수 있도록 에이전트 스킬과 AGENTS.md 프로젝트 컨텍스트를 제공하며, 저분자 바인더, 나노입자, 대칭 조립체, 효소 설계에서 입증되었다(184+ 스타, MIT 라이선스)
- [TxGemma (Google DeepMind, 2025)](https://huggingface.co/collections/google/txgemma-release-67dd92e931c857d15e4d1e87) - 치료제 개발을 위한 개방형 Gemma-2 기반 LLM 패밀리(2B/9B/27B)로, Therapeutics Data Commons의 700만 예시로 미세 조정되었습니다. 저분자, 단백질, 핵산, 질병, 세포주에 걸친 분류·회귀·생성 과제를 지원하며 과학적 대화와 에이전트 통합(Agentic-Tx)을 위한 채팅 변형을 제공하고, 66개 치료 과제 중 64개에서 SOTA와 동등하거나 능가합니다 (가중치는 HuggingFace에 공개)
#### 유전체학 및 생물정보학
- [RhoFold+](https://github.com/ml4bio/RhoFold) - 2,370만 개 서열로 사전학습한 RNA 언어 모델을 이용한 엔드투엔드 RNA 3차원 구조 예측으로, RNA-Puzzles와 CASP15에서 기존 방법과 인간 전문가 그룹을 능가합니다 (Nature Methods 2024)
- [NuFold (Nature Communications 2025)](https://github.com/kiharalab/NuFold) - 유연한 핵염기 중심 표현을 사용하는 RNA 3차 구조 예측 엔드투엔드 딥러닝 접근법으로, 테스트 RNA 전반에서 약 7 Å의 C1' RMSD를 달성하고 2,200개 이상의 RNA 패밀리를 아우르는 약 54만 5천 개 구조를 예측합니다 (Kihara Lab, Purdue University, 50+ stars)
- [RNA-FM (Nature Methods 2024)](https://github.com/ml4bio/RNA-FM) - 수백만 개 RNA 서열로 학습한 RNA 파운데이션 모델로, 범용 RNA 서열 이해를 담당하며 비암호화 RNA의 구조 예측, 기능 주석, 표현 학습을 가능하게 합니다 (ml4bio, 372+ stars)
- [RiNALMo (Nature Communications 2025)](https://github.com/lbcb-sci/RiNALMo) - 6억 5천만 파라미터의 범용 RNA 언어 모델로 3,600만 개 비암호화 RNA 서열에 사전학습되었으며, 2차 구조 예측, 스플라이스 부위 예측, 평균 리보솜 부하, ncRNA 분류 등 구조 예측 작업에서 강한 일반화 성능을 보입니다 (lbcb-sci, 165+ stars, Apache-2.0)
- [RNAPro (NVIDIA, 2026)](https://github.com/NVIDIA-Digital-Bio/RNAPro) - Stanford Das Lab 및 Kaggle 대회 수상자와 공동 개발한 최신 RNA 3차원 폴딩 모델로, 4억 8,800만 파라미터의 AF3 유사 아키텍처에 MSA와 템플릿 기반 모델링을 결합하여 구조 기반 신약 개발과 RNA 치료제 설계를 가능하게 합니다 (NVIDIA-Digital-Bio, Apache 2.0)
- [gRNAde](https://github.com/chaitjo/geometric-rna-design) - 기하학적 딥러닝을 이용해 3차원 RNA 구조와 기능의 역설계를 수행하는 생성형 AI 프레임워크입니다. 3차원 구조에서 설계 규칙을 학습해 복잡한 3차 상호작용(슈도노트, 비정규 염기쌍)을 포착하고, 압타머와 리보자임 등 기능성 RNA를 전문가 수준의 정확도로 설계합니다 (bioRxiv 2025)
- [AIDO.ModelGenerator](https://github.com/genbio-ai/ModelGenerator) - "AI 기반 디지털 생명체"를 위한 GenBio AI의 소프트웨어 스택으로, DNA·RNA·단백질·구조·단일세포 작업에 걸쳐 다중 스케일 생물학 파운데이션 모델의 적응과 미세조정을 재현 가능한 CLI와 사전학습 모델 저장소로 지원합니다 (2025)
- [Evo 2](https://github.com/ArcInstitute/evo2) - Arc Institute의 400억 파라미터 유전체 파운데이션 모델로, 모든 생명 영역에서 유래한 9조 개 뉴클레오타이드로 학습했으며 100만 염기쌍 컨텍스트로 범용 DNA/RNA/단백질 예측과 설계를 지원합니다 (Nature 2026)
- [Carbon (Hugging Face, 2026)](https://github.com/huggingface/carbon) - Carbon Pretraining Corpus의 1조 토큰(약 6조 DNA 염기쌍)으로 학습한 인과적 유전체 파운데이션 모델군으로, 진핵생물 유전자, mRNA 전사체, 원핵생물 유전체를 하이브리드 텍스트/6-mer 토크나이저로 결합합니다. Carbon-3B는 서열 복원, 변이 효과 예측, 교란을 포함한 제로샷 DNA 평가에서 Evo2-7B와 대등하거나 능가합니다 (Apache 2.0, 201+ stars)
- [Nucleotide Transformer](https://github.com/instadeepai/nucleotide-transformer) - 3,000개 이상의 인간 유전체와 850개 이상의 다양한 종으로 사전학습한 유전체·전사체 파운데이션 모델로, 여러 모델 규모에서 크로마틴 접근성 예측, 스플라이스 부위 검출, 프로모터 분류를 가능하게 합니다 (InstaDeep, NVIDIA & TUM, Nature Methods 2023)
- [HyenaDNA](https://github.com/HazyResearch/hyena-dna) - Transformer 어텐션 대신 준이차 Hyena 연산자를 사용하는 장거리 유전체 파운데이션 모델로, 최대 100만 뉴클레오타이드의 컨텍스트 길이를 지원하여 염색체 규모 DNA 서열 모델링과 하위 유전체 작업을 수행합니다 (Stanford Hazy Research, NeurIPS 2023, 784+ stars, Apache 2.0)
- [Caduceus (ICML 2024)](https://github.com/kuleshov-group/caduceus) - Mamba 상태공간 아키텍처 기반의 양방향 DNA 언어 모델로, 선형 시간 복잡도로 장거리 유전체 서열을 효율적으로 모델링하며 역상보 등변성을 내장합니다. 크로마틴 접근성, 인핸서, 프로모터 예측 벤치마크에서 강한 성능을 보입니다 (Stanford & UC Berkeley, 500+ stars)
- [CodonFM (NVIDIA)](https://github.com/NVIDIA-Digital-Bio/CodonFM) - 2만 종 이상 생물의 1억 3천만 개 단백질 코딩 서열로 학습한 코돈 해상도 언어 모델군으로, 종 간 유전자 발현 예측과 코돈 수준 기능 유전체학을 가능하게 합니다 (2025)
- [LucaOne](https://github.com/LucaOne/LucaOne) - 핵산과 단백질을 통합한 언어를 갖춘 일반화 생물학 파운데이션 모델로, DNA/RNA/단백질 서열을 통합합니다 (Nature Machine Intelligence 2025)
- [Geneformer](https://github.com/lcrawlab/Geneformer) - 마스크 유전자 예측을 통해 1억 400만 개 인간 전사체로 사전학습한 단일세포 Transformer 파운데이션 모델로, 레이블 데이터가 제한된 상황에서도 세포 유형 분류, 유전자 네트워크 분석, 인실리코 교란으로의 전이 학습을 가능하게 합니다 (Nature 2023, V2 2024)
- [Nicheformer](https://github.com/theislab/nicheformer) - 단일세포 데이터와 공간 전사체 데이터로 공동 학습한 파운데이션 모델로, 세포 및 조직의 공간적 맥락을 아우르는 통합 표현 학습을 통해 세포 유형 예측, 공간 도메인 추론, 모달리티 간 통합을 가능하게 합니다 (theislab, bioRxiv 2024, 164+ stars)
- [scFoundation](https://github.com/biomap-research/scFoundation) - 약 2만 개 유전자를 아우르는 5,000만 개 이상의 인간 단일세포 전사체로 사전학습한 1억 파라미터 파운데이션 모델로, 유전자 발현 향상, 약물 반응, 교란 예측에서 SOTA를 달성합니다 (Nature Methods 2024)
- [scPRINT (Nature Communications 2025)](https://github.com/cantinilab/scPRINT) - 5,000만 개 세포로 사전학습한 대규모 Transformer 기반 단일세포 파운데이션 모델로, ESM2 단백질 임베딩과 양방향 Transformer 아키텍처를 활용해 견고한 유전자 네트워크 추론, 발현 잡음 제거, 세포 임베딩, 제로샷 레이블 예측을 수행합니다 (Cantini Lab, 148+ stars, GPL-3.0)
- [Tahoe-x1](https://github.com/tahoebio/tahoe-x1) - Apache 2.0 라이선스의 단일세포 파운데이션 모델군으로 30억 파라미터까지 확장 가능하며, 교란 데이터를 포함한 2억 6,600만 개 세포 프로파일로 사전학습되었습니다. 질병 관련 단일세포 작업을 위한 학습, 임베딩, 하위 벤치마킹 워크플로와 함께 공개되었습니다 (2025)
- [Stack](https://github.com/ArcInstitute/stack) - Arc Institute의 단일세포 파운데이션 모델로, 새로운 표 형식 어텐션 아키텍처를 통해 추론 시 인컨텍스트 학습을 가능하게 합니다. 균일하게 전처리된 1억 5,000만 개 세포로 학습하여 생물학적 효과를 일반화하고 새로운 맥락에서 미지의 세포 프로파일을 생성합니다 (2025)
- [CellFM (Nature Communications 2025)](https://github.com/biomed-AI/CellFM) - 약 1억 개 인간 세포로 사전학습한 8억 파라미터 단일세포 파운데이션 모델로, 단일 종 기준 현재까지 최대 규모의 단일세포 코퍼스를 사용합니다. 표준 Transformer 어텐션 대신 선형 시간 복잡도의 Enhanced Retentive Network(ERetNet)를 채택하여 세포 유형 주석, 교란 반응 예측, 유전자 기능 예측, 유전자 네트워크 분석을 지원하며, 사전학습 가중치와 LoRA 미세조정 스크립트를 제공합니다 (Sun Yat-sen University, Chongqing University & Huawei, 117+ stars, CC BY-NC-ND 4.0)
- [State (Arc Institute, bioRxiv 2025)](https://github.com/ArcInstitute/state) - 다양한 맥락에서 세포의 교란 반응을 예측하는 머신러닝 모델로, State Transition(ST)과 State Embedding(SE) 변형을 제공하며 CLI 도구, PyPI 배포, Virtual Cell Challenge 연동을 갖춥니다 (575+ stars)
- [TranscriptFormer (Chan Zuckerberg Initiative, bioRxiv 2025)](https://github.com/czi-ai/transcriptformer) - 생성형 단일세포 파운데이션 모델군(TF-Metazoa, TF-Exemplar, TF-Sapiens)으로, 발현 인식 자기회귀 Transformer를 통해 유전자와 그 발현 수준을 동시에 모델링합니다. 15억 3천만 년 진화에 걸친 12개 종의 최대 1억 1,200만 개 세포로 학습하여 종을 넘나드는 견고한 제로샷 세포 유형 분류, 인간 세포의 질병 상태 식별, 세포 유형 특이적 전사인자와 유전자-유전자 조절 관계 예측을 달성하며, pip 설치와 사전학습 가중치를 제공합니다 (CZI, 166+ stars, MIT License)
- [scvi-tools](https://github.com/scverse/scvi-tools) - 단일세포 및 공간 오믹스 분석을 위한 심층 확률 프레임워크로, scVI, scANVI, totalVI 등 VAE 기반 모델을 통합하여 배치 보정, 세포 주석, 다중 오믹스 통합, RNA 속도를 지원합니다 (scverse/NumFOCUS, Nature Methods 2018/2024)
- [CellRank](https://github.com/scverse/cellrank) - 마르코프 연쇄와 머신러닝을 이용해 다중 관점 단일세포 데이터에서 세포 운명 결정과 궤적 역학을 추론하는 확률 프레임워크로, RNA 속도, 유사 시간, 대사 표지를 통합하여 분화 경로와 종말 상태를 예측합니다 (scverse/Theis Lab, 449+ stars, BSD 3-Clause)
- [cellxgene (Chan Zuckerberg Initiative)](https://github.com/chanzuckerberg/cellxgene) - 단일세포 전사체 데이터의 대화형 탐색기로, 빠른 웹 인터페이스를 통해 UMAP/t-SNE 임베딩 시각화, 차등 발현 분석, 데이터셋 간 비교를 수행할 수 있습니다. 아틀라스 규모의 단일세포 데이터셋 탐색과 AI/ML 분석 워크플로 연동에 널리 채택되었습니다 (773+ stars, MIT License)
- [Helical](https://github.com/helicalAI/helical) - 유전체학과 전사체학의 최신 사전학습 생물학 파운데이션 모델을 위한 통합 프레임워크로, Evo 2, Geneformer, scGPT, UCE 등 DNA·RNA·단일세포 모델에 표준화된 인터페이스와 파이프라인을 제공하며 추론, 벤치마킹, 미세조정 워크플로를 간소화합니다 (213+ stars, 2024-2025)
- [GEARS](https://github.com/snap-stanford/GEARS) - 유전자-유전자 지식 그래프를 이용해 새로운 단일·다중 유전자 교란의 전사 결과를 예측하는 기하학적 딥러닝 모델로, 조합 교란 예측에서 기존 방법보다 정밀도가 40% 높습니다 (Stanford, Nature Biotechnology 2024)
- [scDFM (ICLR 2026)](https://github.com/AI4Science-WestlakeU/scDFM) - 견고한 단일세포 교란 예측을 위한 분포형 플로 매칭 모델로, PAD-Transformer와 다중 커널 MMD 정규화를 통해 대조 상태를 조건으로 교란된 세포 발현 프로파일의 전체 분포를 모델링합니다. 조합 설정에서 가장 강한 베이스라인 대비 MSE를 19.6% 감소시킵니다 (Westlake University, 41+ stars, MIT License)
- [scTranslator (Nature Biomedical Engineering 2025)](https://github.com/TencentAILabHealthcare/scTranslator) - 단일세포 전사체를 정렬 없이 단백질체로 번역하는 사전학습 대규모 생성 모델로, 조직과 질병에 걸쳐 CITE-seq, 공간 CITE-seq, REAP-seq, NEAT-seq의 결측 단백질 존재량 데이터를 생성합니다. 200만 개 인간 세포, 16만 개 PBMC, 1만 8천 개 벌크 샘플로 사전학습한 세 가지 변형을 제공합니다 (Tencent AI Lab Healthcare, 96+ stars)
- [scGPT](https://github.com/bowang-lab/scGPT) - Transformer를 이용한 단일세포 분석
- [UCE (Stanford SNAP, Nature 2024)](https://github.com/snap-stanford/UCE) - Universal Cell Embeddings: 1,100만 종에 걸친 3,600만 개 세포로 사전학습한 제로샷 단일세포 파운데이션 모델로, 단백질 언어 모델에서 착안한 토큰 공간을 통해 종 간 유전자 기능 표현을 학습합니다. 미세조정 없이 제로샷 세포 유형 주석, 임베딩, 미지의 데이터셋과 종의 통합을 가능하게 합니다 (338+ stars, MIT License)
- [CellWhisperer (Nature Biotechnology 2025)](https://github.com/epigen/cellwhisperer) - 전사체 데이터와 자연어를 연결하는 멀티모달 AI로, 코딩 없이 대화형 상호작용으로 단일세포 RNA-seq 데이터셋을 직관적으로 탐색하고 분석할 수 있습니다. 미세조정된 Mistral 7B LLaVA 모델이 생물학자와 생물정보학자의 토론을 모방합니다 (207+ stars, GPL-3.0)
- [CellTypist](https://github.com/Teichlab/celltypist) - 그래디언트 부스팅과 로지스틱 회귀, 참조 아틀라스를 이용한 단일세포 전사체 자동 세포 유형 주석 도구로, 데이터셋 간 표준화된 분류를 가능하게 합니다 (Wellcome Sanger Institute, Nature Biotechnology 2022)
- [mLLMCelltype](https://github.com/cafferychen777/mLLMCelltype) - 단일세포 전사체의 자동 세포 유형 주석을 위한 다중 LLM 합의 프레임워크로, 10개 이상 대규모 언어 모델의 예측을 반복 토론과 불확실성 정량화로 통합하여 단일 모델 편향을 줄입니다. 참조 데이터셋 없이 최대 95% 정확도를 달성하며, CRAN R 패키지와 PyPI Python 패키지로 Scanpy/Seurat 연동과 함께 제공됩니다 (2025)
- [Cell2Sentence](https://github.com/vandijklab/cell2sentence) - 단일세포 전사체를 통해 대규모 언어 모델에 생물학의 언어를 가르칩니다 (ICML 2024)
- [OmicVerse](https://github.com/Starlitnightly/omicverse) - 벌크·단일세포·공간 RNA-seq 다중 오믹스 분석을 위한 통합 Python 프레임워크로, 딥러닝 디컨볼루션(VAE)과 그래프 신경망을 갖추고 Bindea, scanpy, squidpy 생태계를 연결합니다 (Nature Communications 2024)
- [SAVE (ICLR 2026)](https://github.com/fdu-wangfeilab/sc-save) - LLM 기반 Optimal Transport Gene Block Attention, Gene-Block Attention VAE 및 DiT 조건부 OT 플로우 매칭을 결합한 다중 조건 단일세포 RNA-seq 생성, 제로샷 배치 효과 보정 및 섭동 예측 도구; GenePT 임베딩을 통해 약 2만 개의 비정렬 유전자를 경로 일관성 블록으로 그룹화하여 RTX 3090 학습 시간을 191배 단축(2,391분에서 12.5분)하면서도 이중 조건 및 미지의 5개 조건 생성 벤치마크에서 scDiffusion과 CFGen보다 낮은 Wasserstein 거리를 달성; 사전 학습된 Hugging Face 모델과 재현 가능한 Colab 노트북이 포함된 `sc-save` PyPI 패키지 및 CLI로 제공 (복단대학교, arXiv 2604.16776, 스타 4+, MIT 라이선스, 2026)
- [ChatSpatial](https://github.com/cafferychen777/ChatSpatial) - 자연어로 공간 전사체 분석을 가능하게 하는 MCP 서버로, SpaGCN, Cell2location, LIANA+, CellRank 등 60개 이상의 방법을 통합하며 Visium, Xenium, MERFISH 플랫폼을 지원합니다
- [Enformer](https://github.com/google-deepmind/deepmind-research/tree/master/enformer) - 유전자 발현 예측
- [Borzoi (Nature Genetics 2025)](https://github.com/calico/borzoi) - 52만 4천 염기 DNA 서열에서 32 bp 해상도로 세포·조직 특이적 RNA-seq 커버리지를 직접 예측하는 심층 컨볼루션-Transformer 유전체 모델로, 전사·스플라이싱·폴리아데닐화 조절을 통합합니다. 여러 조절 계층에 걸쳐 비암호화 변이 효과를 점수화하며 QTL 벤치마크에서 특화 모델(APARENT2, Pangolin)과 대등하거나 능가하고, 7,611개 인간 + 2,608개 마우스 ENCODE/GTEx 트랙으로 사전학습되었으며 가중치는 HuggingFace에 공개되어 있습니다 (Calico Life Sciences, 268+ stars, Apache 2.0, 2023-2026)
- [DNABERT](https://github.com/jerryji1993/DNABERT) - DNA 서열 분석
- [DNABERT-2 (ICLR 2024)](https://github.com/MAGICS-LAB/DNABERT_2) - 문맥 인식 뉴클레오타이드 표현을 갖춘 다종 유전체 이해용 효율적 파운데이션 모델 및 벤치마크로, 다양한 유전체 작업의 전이 학습에서 DNABERT를 개선합니다 (UIUC MAGICS Lab, 484+ stars)
- [gReLU (Genentech, 2024)](https://github.com/Genentech/gReLU) - DNA 서열에 딥러닝 모델을 학습·해석·적용하는 Python 라이브러리로, CNN과 Transformer 아키텍처, 변이 효과 예측, 기여도 분석을 지원하는 조절 유전체학 통합 프레임워크를 제공합니다 (325+ stars)
- [BioReason (NeurIPS 2025)](https://github.com/bowang-lab/BioReason) - DNA 파운데이션 모델과 LLM을 깊이 통합한 최초의 멀티모달 생물학 추론 아키텍처로, KEGG 질병 경로 예측에서 98% 정확도, 변이 효과 예측에서 평균 15% 이상 향상을 달성하며 해석 가능한 단계별 추론 추적을 제공합니다 (bowang-lab, 390+ stars)
- [scBERT](https://github.com/TencentAILabHealthcare/scBERT) - 유전자 발현을 위한 단일세포 BERT
- [GenePT](https://github.com/yiqunchen/GenePT) - 유전체학을 위한 생성형 사전학습
- [DNA Claude Analysis](https://github.com/shmlkv/dna-claude-analysis) - Claude Code와 Python을 사용하는 대화형 개인 유전체 분석 툴킷입니다. 소비자용 DNA 서비스의 원시 유전형 분석 데이터를 파싱하고 건강 위험, 약물유전체학, 조상, 영양 등 17개 범주에서 SNP를 분석하며, 터미널 스타일 HTML 대시보드를 제공합니다.
- [OpenCRISPR](https://github.com/profluent-ai/opencrispr) - 단백질 언어 모델로 개발된 최초의 AI 생성 오픈소스 유전자 편집 시스템으로, 합성생물학과 치료용 유전체 편집을 위한 프로그래머블 CRISPR-Cas 뉴클레이스를 제공합니다 (Profluent, 2024)
- [AlphaMissense](https://github.com/google-deepmind/alphamissense) - AlphaFold에서 파생된 Google DeepMind의 분류기로, 단백질체 전반의 미스센스 변이 효과를 예측합니다. 약 7,100만 개의 가능한 인간 미스센스 변이 모두에 병원성 점수를 제공하고 89%를 90% 정밀도로 분류하며, 사전 계산된 예측은 Ensembl VEP와 UCSC Genome Browser에 통합되어 임상 변이 해석을 지원합니다 (Science 2023)
- [AlphaGenome](https://github.com/google-deepmind/alphagenome) - Google DeepMind의 통합 DNA 서열 파운데이션 모델로, 단일 염기 해상도에서 최대 100만 염기 컨텍스트까지 유전 변이의 분자적 결과를 예측합니다. Python 클라이언트와 비상업용 API를 통해 인간과 마우스 유전체에 대해 수천 개의 조절 트랙(RNA 발현, 스플라이싱, 크로마틴 접근성, 전사인자 결합, 접촉 맵)을 동시에 출력합니다 (2025)
- [GPN-Star (Song Lab, UC Berkeley, bioRxiv 2025)](https://github.com/songlab-cal/gpn) - 여러 진화적 시간 규모에 걸친 전장 유전체 정렬로 학습한 계통발생 인식 유전체 언어 모델로, 인간, 마우스, 닭, 초파리, 선충, 애기장대 유전체의 기능적 제약과 변이 효과를 예측합니다 (344+ stars, MIT License)
- [GENERanno (bioRxiv 2025)](https://github.com/GenerTeam/GENERanno) - 메타게놈 및 유전체 주석을 위한 유전체 파운데이션 모델로, 8k 염기쌍 컨텍스트와 5억 파라미터를 갖추고 3,860억 염기쌍의 진핵생물 DNA로 학습했습니다. 원핵/진핵생물 코딩 서열 주석을 위한 전문가 모델과 통합 CLI를 제공하며 Genomic Benchmarks, Nucleotide Transformer 작업, 자체 Gener 작업에서 강한 성능을 보입니다 (GenerTeam, 314+ stars, MIT License)
- [GENERator (bioRxiv 2026)](https://github.com/GenerTeam/GENERator) - 6-mer 토큰화를 사용하는 장문맥 생성형 유전체 파운데이션 모델로 DNA 서열 모델링과 생성을 수행하며, 원핵생물과 진핵생물 유전체용 v2 모델군과 HuggingFace의 사전학습 가중치를 제공합니다 (GenerTeam, 460+ stars, MIT License, 2025-2026)
- [DeepVariant](https://github.com/google/deepvariant) - 차세대 DNA 시퀀싱 데이터에서 유전 변이(SNP 및 인델)를 검출하는 Google DeepMind의 딥러닝 분석 파이프라인으로, 인간 전문가 수준의 정확도를 달성하며 임상 유전체학, 집단 유전학, 정밀의료에서 널리 채택되었습니다. 여러 시퀀싱 플랫폼과 생물 유전체용 사전학습 모델을 제공합니다 (Nature Biotechnology 2018, 3.7K+ stars)
- [DeepConsensus (Nature Biotechnology 2022)](https://github.com/google/deepconsensus) - PacBio HiFi 시퀀싱을 위한 딥러닝 오류 보정 도구로, Transformer를 이용해 원시 환형 컨센서스 서브리드를 최대한 정확한 HiFi 리드로 결합합니다. Human Pangenome Reference Consortium 생산 파이프라인의 표준 전처리 단계로, 하위 변이 검출 정확도를 측정 가능하게 향상시킵니다 (Google/Verily, 264+ stars, BSD-3-Clause)
- [Clair3 (Nature Computational Science 2022)](https://github.com/HKU-BAL/Clair3) - 롱리드 시퀀싱(PacBio HiFi/ONT)을 위한 딥러닝 생식세포 소형 변이 검출기로, 빠른 파일업 검출과 하플로타입 해상 전장 정렬 검출을 결합합니다. Human Pangenome Reference Consortium 생산 파이프라인과 PrecisionFDA 진값 챌린지에서 표준으로 널리 채택되었으며, 여러 시퀀싱 플랫폼용 사전학습 모델, bioconda/Docker 배포, Claude Code/Codex용 Clair-skills 에이전트 플러그인을 제공합니다 (HKU-BAL, 394+ stars, BSD-3-Clause, 활발히 유지보수)
- [Casanovo](https://github.com/Noble-Lab/casanovo) - 탠덤 질량분석으로부터의 de novo 펩타이드 시퀀싱을 위한 Transformer 인코더-디코더로, MS/MS 스펙트럼을 참조 데이터베이스 없이 펩타이드 서열로 직접 번역하여 면역펩타이드체학, 항체 레퍼토리, 메타프로테옴에서 신규 펩타이드 식별을 가능하게 합니다 (Noble Lab UW, Nature Communications 2024)
- [InstaNovo (InstaDeep, Nature Machine Intelligence 2025)](https://github.com/instadeepai/InstaNovo) - 단편 이온 피크를 펩타이드 서열로 번역하여 대규모 프로테오믹스에서 데이터베이스 없는 de novo 시퀀싱을 수행하는 Transformer로, InstaNovo+는 다항 확산 모델로 예측 서열을 반복 정제하며, 인산화 프로테오믹스용 InstaNovo-P와 FDR 제어를 갖춘 보정 신뢰도의 Winnow를 함께 제공합니다 (130+ stars, Apache 2.0, 활발히 유지보수)
- [DreaMS (Nature Biotechnology 2025)](https://github.com/pluskal-lab/DreaMS) - 탠덤 질량분석(MS/MS)을 위한 Transformer 파운데이션 모델로, GeMS 데이터셋의 수백만 개 미주석 스펙트럼에 대해 마스크 피크 예측과 크로마토그래피 보유 순서 목적으로 자기지도 학습을 수행하여 1024차원 분자 표현을 생성합니다. 스펙트럼 유사도, 화학적 성질, 분자 지문 예측에서 SOTA를 달성하고, 2억 100만 개 이상의 MS/MS 스펙트럼을 주석하는 DreaMS Atlas를 구동하여 대사체학과 천연물 탐색에 기여합니다 (Pluskal Lab, IOCB Prague & MIT, 211+ stars, MIT License)
- [Sage (J. Proteome Res. 2023)](https://github.com/lazear/sage) - Rust로 작성된 고성능 오픈소스 프로테오믹스 데이터베이스 검색 엔진으로, 단편 인덱스 검색을 통해 원시 질량 스펙트럼을 펩타이드 식별로 변환하며 머신러닝 PSM 재점수화(LDA), 보유 시간 예측, 키메라/공동 단편화 스펙트럼 검색, 대규모 TMT/라벨프리 정량을 결합합니다. S3/GCS/Azure 스트리밍의 클라우드 네이티브 설계, Percolator/Mokapot 호환 출력, quantms 및 OpenMS 파이프라인 연동을 갖추고 AI 기반 프로테오믹스 워크플로에서 널리 채택되었습니다 (312+ stars, MIT License, 활발히 유지보수)
- [Dorado](https://github.com/nanoporetech/dorado) - Oxford Nanopore의 나노포어 시퀀싱용 공식 딥러닝 베이스콜러로, 원시 전기 신호를 DNA/RNA 서열로 변환하며 변형 염기(메틸화) 검출과 효율적인 CPU/GPU 추론을 통합합니다. 롱리드 유전체학, 후성유전학, 실시간 시퀀싱 분석의 기반 도구입니다 (nanoporetech, 846+ stars, 활발히 유지보수)
- [BRAKER3 (Nature Protocols 2023)](https://github.com/Gaius-Augustus/BRAKER) - 완전 자동화된 진핵생물 유전체 주석 파이프라인으로, 자체 학습된 GeneMark-ETP와 머신러닝으로 최적화된 AUGUSTUS 파라미터를 결합하여 RNA-seq 및 단백질 상동성 증거로부터 단백질 코딩 유전자 구조를 예측합니다. 동물, 식물, 균류 유전체 프로젝트의 표준 주석 엔진입니다 (University of Greifswald, 471+ stars, Artistic License 1.0, 활발히 유지보수)
- [geNomad (Nature Biotechnology 2023)](https://github.com/apcamargo/genomad) - 분리주, 메타게놈, 메타전사체에서 바이러스, 플라스미드 및 기타 이동성 유전 요소를 식별하는 딥러닝과 정렬 기반의 하이브리드 도구로, 신경망 유전자 내용 분류기와 뉴클레오타이드 서열 시그니처를 결합합니다. 바이러스 분류학적 배정, 숙주 유전체 내 프로바이러스 검출, 기능 주석도 수행하며, 20만 개 이상 바이러스와 100만 개 이상 플라스미드 유전체의 사전 계산 데이터베이스와 Galaxy 및 NMDC EDGE의 웹 앱을 제공합니다 (Berkeley Lab & DOE Joint Genome Institute, 334+ stars, 활발히 유지보수)
- [VAMB (Nature Biotechnology 2021)](https://github.com/RasmussenLab/vamb) - 공존존량과 테트라뉴클레오타이드 k-mer 조성에 대한 변분 오토인코더를 사용하는 메타게놈 비닝 딥러닝 도구로, 참조 데이터베이스 없이 메타게놈에서 직접 비중복 미생물 게놈 빈(MAG)을 재구성합니다. 대규모에서 조성만 또는 존재량만 사용하는 방법보다 고품질 빈을 생성하며, Unified Human Gastrointestinal Genome collection(UHGG)을 비롯한 대규모 마이크로바이옴 카탈로그를 뒷받침하고 현재도 활발히 유지보수됩니다 (Rasmussen Lab, Technical University of Denmark, 335+ stars, MIT License)
- [Metabuli (Nature Methods 2024)](https://github.com/steineggerlab/Metabuli) - 새로운 k-mer 구조(metamer)를 통해 아미노산과 DNA 서열을 함께 분석하는 민감하고 특이적인 메타게놈 분류학 분류기로, 아미노산 보존성을 민감한 상동성 검출에, DNA 변이를 근연 분류군 간 특이적 구분에 활용합니다. 사용자가 지정한 RAM 한도 내(대부분 분석에 8 GiB로 충분)에서 짧은 리드, 긴 리드, 콘티그를 분류하고, 벤치마크에서 k-mer 및 정렬 기반 분류기를 능가하며, 클릭 방식 데스크톱 앱, Krona/Sankey 시각화, bioconda 배포를 제공합니다 (Kim & Steinegger, Seoul National University, 187+ stars, GPL-3.0, 활발히 유지보수)
- [glycowork (Glycobiology 2021)](https://github.com/BojarLab/glycowork) - 글리칸 데이터 과학과 머신러닝을 위한 Python 패키지입니다. 주요 표기법(IUPAC-condensed, GlycoCT, WURCS, LinearCode, Oxford, GLYCAM)의 글리칸 서열을 파싱·정규화하고, 글리칸을 방향 그래프로 취급하여 글리칸 정규식 기반 모티프 주석과 가지 특이적 분석을 수행합니다. 통계적 농축 워크플로, 출판 가능한 SNFG 도면, pip 설치 가능한 사전학습 딥러닝 모델(글리칸 특성 예측용 SweetNet 그래프 컨볼루션 네트워크, 렉틴-글리칸 결합 특이성용 LectinOracle 등)을 제공하며, 정제된 글리칸 데이터셋과 단백질-글리칸 결합 측정값을 포함합니다 (Bojar Lab, 105+ stars, MIT License, 활발히 유지보수)
#### 신경과학 및 행동 분석
- [DeepLabCut](https://github.com/DeepLabCut/DeepLabCut) - 인간을 포함한 모든 동물에 대해 사용자 정의 특징점을 딥러닝으로 마커 없이 자세 추정하는 도구로, 신경과학과 동물행동학에서 정량적 행동 분석을 가능하게 합니다 (Nature Neuroscience 2018, 5.6K+ stars)
- [SLEAP](https://github.com/talmolab/sleap) - 딥러닝 기반 다중 동물 자세 추적과 행동 분류로, 종을 넘나드는 사회적 상호작용과 집단 행동을 자동으로 정량화합니다 (Nature Methods 2022, 2.2K+ stars)
- [NeuroAI (Meta FAIR)](https://github.com/facebookresearch/neuroai) - 모든 모달리티를 아우르는 신경-AI 연구용 모듈형 Python 제품군으로, 효율적 데이터 로더(NeuralSet), 정제된 데이터셋(NeuralFetch), 확장 가능한 학습(NeuralTrain), 통합 벤치마킹(NeuralBench)을 제공하여 신경과학 파운데이션 모델의 구축과 평가를 지원합니다 (Meta FAIR, 270+ stars, MIT License, 2026)
- [Universal Brain Model (Meta FAIR, 2026)](https://github.com/facebookresearch/universal-brain) - 다섯 가지 뇌 기록 모달리티(EEG, MEG, iEEG, fMRI, fNIRS)를 위한 통합 파운데이션 모델. 11.3만 시간의 인간 뇌 활동을 마스크 신호 재구성과 자극 예측(모달리티별 입력 레이어)으로 사전 학습했으며, NeuralBench의 74개 태스크·60개 모델에서 모든 디바이스 1위를 기록했습니다. 1.6M~85M 파라미터의 오픈 웨이트 인코더(308M 대형 버전 출시 예정), pip 설치 가능한 패키지, CPU에서 실행 가능한 Colab 디코딩 튜토리얼을 공개합니다(Meta FAIR, 729+ stars, MIT 코드 / CC BY-NC 4.0 가중치)
- [CEBRA (Nature 2023)](https://github.com/AdaptiveMotorControlLab/CEBRA) - 행동과 신경 활동의 통합 분석을 위한 학습 가능한 잠재 임베딩으로, 모달리티·종·실험을 넘어 신경 활동을 행동에 일관되고 해석 가능하게 매핑합니다 (EPFL & Harvard, 1K+ stars)
- [Kilosort (Nature Methods 2024)](https://github.com/MouseLand/Kilosort) - 세포외 전기생리학을 위한 드리프트 보정 기반 고속 스파이크 소팅으로, 고밀도 신경 프로브 기록에 딥러닝을 적용해 범용 신경 스파이크 소팅을 가능하게 합니다 (MouseLand, 609+ stars)
- [SpikeInterface](https://github.com/SpikeInterface/spikeinterface) - 세포외 전기생리학을 위한 통합 Python 프레임워크로, Kilosort를 포함한 10개 이상의 ML 기반 스파이크 소팅 알고리즘에 표준화된 인터페이스를 제공하여 재현 가능한 워크플로를 지원합니다 (792+ stars, 활발히 유지보수)
- [CaImAn (Flatiron Institute)](https://github.com/flatironinstitute/CaImAn) - 대규모 칼슘 이미징 분석을 위한 계산 도구 상자로, 영상 처리, 움직임 보정, 소스 추출, 스파이크 디컨볼루션, 결과 시각화를 포함하며 머신러닝으로 2광자 및 1광자 칼슘 이미징 데이터에서 뉴런 검출과 활동 추론을 자동화합니다 (723+ stars, 활발히 유지보수)
- [TRIBE v2](https://github.com/facebookresearch/tribev2) - 인실리코 신경과학을 위한 Meta FAIR의 시각·청각·언어 파운데이션 모델로, 피질 표면에 매핑된 통합 Transformer 아키텍처를 통해 자연주의적 멀티모달 자극(영상, 오디오, 텍스트)에 대한 fMRI 뇌 반응을 예측합니다 (2026)
- [Brain2Qwerty (Meta FAIR, Nature Neuroscience 2026)](https://github.com/facebookresearch/brain2qwerty) - 합성곱 인코더, Transformer, 문자 수준 언어 모델을 사용해 MEG 및 EEG 뇌 기록에서 입력된 문장을 비침습적으로 디코딩합니다. Nature Neuroscience 논문과 뇌-AI 소통에 관한 Meta 블로그의 공식 코드입니다 (Meta FAIR, 894+ stars, CC BY-NC 4.0, 2026)
- [braindecode](https://github.com/braindecode/braindecode) - EEG, ECG, MEG 신호를 디코딩하는 딥러닝 소프트웨어로, 표준화된 신경망 모델, 전처리 파이프라인, 평가 워크플로를 제공하여 뇌-컴퓨터 인터페이스와 인지신경과학 연구를 지원합니다 (1.2K+ stars, BSD 3-Clause, 활발히 유지보수)
- [LaBraM (ICLR 2024 Spotlight)](https://github.com/935963004/LaBraM) - 대규모 다기관 EEG 코퍼스에 자기지도 사전학습을 수행해 일반적인 EEG 표현을 학습하는 대형 뇌 모델입니다. 벡터 양자화 신경 토크나이저를 도입해 이질적인 전극 구성을 공유 신경 코드북 어휘로 통일함으로써, 다양한 몽타주에 걸친 단일 모델 사전학습과 미세조정을 가능하게 하고 수면 단계 분류, 이상 EEG 검출, 이벤트 유형 분류 벤치마크로 강하게 전이됩니다 (674+ stars, MIT License, 2024)
- [snntorch](https://github.com/jeshraghian/snntorch) - Python에서 스파이킹 신경망으로 딥러닝을 수행하는 라이브러리로, PyTorch 자동미분을 통한 SNN 그래디언트 학습을 제공하여 뇌 영감 컴퓨팅과 뉴로모픽 연구를 지원하며, 온라인 학습 기능과 풍부한 튜토리얼을 갖춥니다 (1.9K+ stars, 활발히 유지보수)
- [nilearn](https://github.com/nilearn/nilearn) - Python에서 신경영상용 머신러닝과 통계적 학습을 제공하는 라이브러리로, 디코딩·연결성 추정·구획화 등 fMRI와 MRI 분석을 위한 사용하기 쉬운 도구를 제공하며 scikit-learn과 매끄럽게 통합됩니다 (INRIA Parietal team, 1.4K+ stars)
- [BrainIAC (Nature Neuroscience 2026)](https://github.com/AIM-KannLab/BrainIAC) - 일반화된 구조적 뇌 MRI 분석을 위한 자기지도 시각 파운데이션 모델로, 다양한 데이터셋의 약 4만 9천 건 스캔으로 사전학습되었고 뇌 나이 예측, 치매/MCI 분류, IDH 변이 검출, 교모세포종 생존 예측, 뇌졸중 발생 시간 추정, MR 시퀀스 분류, 뇌종양 분할에 일반화됩니다. 특히 학습 데이터가 제한적일 때 작업 특화 모델을 능가합니다 (Mass General Brigham & Harvard Medical School, 129+ stars)
- [Zapbench (Google Research, 2025)](https://github.com/google-research/zapbench) - 척추동물 뇌 전체의 세포 해상도 신경 활동을 예측하기 위한 제브라피시 활동 예측 벤치마크로, 라이트시트 현미경 칼슘 이미징 데이터, 예측 작업, 평가 도구를 결합하여 전뇌 신경 동역학 모델링을 진전시킵니다 (77+ stars, Apache 2.0)

#### 계산 병리학 및 디지털 병리학
- [UNI (Nature Medicine 2024)](https://github.com/mahmoodlab/UNI) - 20개 주요 조직 유형에 걸친 10만 장 이상의 진단용 전슬라이드 이미지로 사전학습된 범용 병리 파운데이션 모델로, 30개 이상의 임상 작업에서 최첨단 전이 학습을 달성하고 디지털 병리의 범용 특징 추출기 역할을 합니다 (Mahmood Lab, 722+ stars)
- [Prov-GigaPath (Nature 2024)](https://github.com/prov-gigapath/prov-gigapath) - 17만 1천 장 슬라이드에서 얻은 13억 개 이미지 타일로 학습한 전슬라이드 병리 파운데이션 모델로, LongNet 기반 아키텍처로 기가픽셀 규모 WSI를 인코딩하여 암 아형 분류와 바이오마커 예측에 사용합니다 (Microsoft Research & Providence, 601+ stars)
- [GigaTIME (Cell 2025)](https://github.com/prov-gigatime/GigaTIME) - H&E 및 다중 면역형광 병리 이미지로부터 종양 미세환경 모델링용 가상 집단을 생성하는 멀티모달 AI 시스템으로, 암 생물학의 대규모 공간 분석과 치료 반응 예측을 가능하게 합니다 (Microsoft Research & Providence, 370+ stars)
- [CONCH (Nature Medicine 2024)](https://github.com/mahmoodlab/CONCH) - 조직병리 이미지-텍스트 쌍에 대한 대조 학습을 사용하는 비전-언어 병리 파운데이션 모델로, 다양한 암종에 걸쳐 제로샷 분류, 슬라이드 수준 검색, 멀티모달 추론을 가능하게 합니다 (Mahmood Lab, 494+ stars)
- [PLIP (Nature Medicine 2023)](https://github.com/PathologyFoundation/plip) - 병리 AI 최초의 비전-언어 파운데이션 모델로, 24만 9천 개 이미지-캡션 쌍으로 CLIP에서 미세조정되었으며 조직병리 전반에서 개방형 시각-의미 검색과 제로샷 진단을 가능하게 합니다 (Pathology Foundation, 376+ stars)
- [TITAN (Nature Medicine 2024)](https://github.com/mahmoodlab/TITAN) - H&E 조직학과 진단 텍스트 보고서로 공동 사전학습한 멀티모달 전슬라이드 병리 파운데이션 모델로, 다양한 암종에 걸쳐 제로샷 암 아형 분류, 바이오마커 예측, 멀티모달 추론을 가능하게 합니다 (Mahmood Lab, 341+ stars)
- [Virchow (Nature Medicine 2024)](https://huggingface.co/paige-ai/Virchow) - 자기지도 병리 파운데이션 모델(ViT-Huge, 6억 3,200만 파라미터)로, Memorial Sloan Kettering의 17개 암종에 걸친 150만 장 전슬라이드 이미지에 DINOv2로 사전학습되었습니다. 후속 Virchow2는 310만 장 슬라이드와 혼합 배율로 확장되어 바이오마커 예측, 변이 분류, 희귀암 검출에서 SOTA를 달성합니다 (Paige AI & MSK)
- [H-Optimus (Bioptimus, Nature Medicine 2025)](https://huggingface.co/bioptimus/H-optimus-0) - 오픈 가중치 병리 파운데이션 모델군입니다(H-Optimus-0: 11억 파라미터 ViT를 5억 개 이상 진단 이미지 타일로 DINOv2 사전학습, 후속 H-Optimus-1 포함). 전슬라이드 이미지 분석에 사용되며 바이오마커 예측, 암 아형 분류, 변이 분류에서 강한 제로샷 및 미세조정 전이를 보입니다 (Bioptimus, Apache 2.0)
- [TRIDENT (2025)](https://github.com/mahmoodlab/TRIDENT) - 대규모 전슬라이드 이미지 처리를 위한 툴킷으로, 22개 이상의 패치 인코더(UNI, CONCH, Virchow, H-Optimus-0 등), 슬라이드 인코더(TITAN, GigaPath, PRISM, CHIEF, Madeleine, Feather), 조직 분할, 다중 GPU 추론을 지원하며 엔드투엔드 파이프라인과 스마트 재개 기능으로 계산 병리 파운데이션 모델의 표준화된 배포를 지원합니다 (Mahmood Lab, Harvard Medical School, 553+ stars)
- [Feather (Mahmood Lab, ICML 2025 Spotlight)](https://github.com/mahmoodlab/MIL-Lab) - 90만 파라미터의 경량 지도학습 슬라이드 파운데이션 모델로, 2만 4천 장 전슬라이드 이미지로 범암 형태학 분류를 위해 사전학습되었습니다. 훨씬 큰 자기지도 모델(TITAN, GigaPath)과 경쟁하는 성능을 내면서 소비자용 GPU에서 미세조정이 가능하며, 표준화된 MIL 구현과 15개 이상 분류 작업의 벤치마킹을 포함합니다 (Mahmood Lab, Harvard Medical School, 153+ stars)
- [PathChat (Nature Medicine 2024)](https://github.com/MahmoodLab/PathChat) - 계산 병리를 위한 멀티모달 생성 AI 어시스턴트로, 조직병리 이미지에 대한 대화형 비전-언어 상호작용을 통해 진단 추론, 사례 토론, 교육을 지원합니다. Mistral-7B 백본에 도메인 특화 미세조정을 적용했습니다 (Mahmood Lab, Harvard Medical School, 1.2K+ stars)
- [SlideChat (CVPR 2025)](https://github.com/uni-medical/SlideChat) - 기가픽셀 전슬라이드 병리 이미지 이해를 위한 최초의 대형 비전-언어 어시스턴트로, SlideInstruction 데이터셋과 SlideBench 벤치마크와 함께 공개되었습니다 (uni-medical, Apache 2.0, 2025)
- [HEST (NeurIPS 2024)](https://github.com/mahmoodlab/HEST) - 조직학과 공간 전사체를 통합한 데이터셋 및 벤치마킹 프레임워크로, 대응하는 공간 유전자 발현과 함께 전슬라이드 이미지를 멀티모달 분석하여 계산 병리와 조직 미세환경 연구를 진전시킵니다 (Mahmood Lab, Harvard Medical School, 411+ stars)
- [spmind (ICML 2026)](https://github.com/tomtommyyuan/spmind) - 엔드투엔드 공간 단백질체 분석을 위한 자율 AI 에이전트로, 에이전트형 다중 이미징 워크플로를 위한 SP-Bench를 갖춥니다 (tomtommyyuan, 140+ stars, 2026)

#### 의료 AI 및 임상 응용
- [Cellpose](https://github.com/MouseLand/cellpose) - 다양한 이미지 유형에서 세포와 핵 분할을 위한 범용 딥러닝 알고리즘으로, 휴먼 인 더 루프 학습(2.0)과 원클릭 이미지 복원(3.0)을 지원하며 7만 개 이상의 학습 객체를 사용합니다 (Nature Methods 2021/2022/2025)
- [StarDist](https://github.com/stardist/stardist) - 별볼록 형태에 대한 딥러닝 기반 객체 검출 및 분할로, 비최대 억제와 형태 기반 후처리를 갖춘 간결한 신경망 아키텍처를 통해 형광 및 전자 현미경의 세포·핵 분할에 널리 채택되었습니다 (Nature Methods 2020, 1.2K+ stars)
- [InstanSeg (Nature Methods 2025)](https://github.com/instanseg/instanseg) - PyTorch 기반 임베딩 인스턴스 분할 알고리즘으로, 형광 및 명시야 현미경 이미지의 세포와 핵을 정확하고 효율적이며 이식성 있게 분할하도록 최적화되었습니다. 경량 모델로 최첨단 속도와 정확도를 달성하여 엣지 배포에 적합합니다 (224+ stars, Apache 2.0)
- [napari](https://github.com/napari/napari) - Python용 빠르고 대화형인 다차원 이미지 뷰어로, 과학 이미징 AI의 기반 플랫폼이며 딥러닝 분할, 객체 추적, 현미경 분석 워크플로를 통합하는 풍부한 플러그인 생태계를 갖춥니다 (2.6K+ stars)
- [cellSAM](https://github.com/vanvalenlab/cellSAM) - 범용 세포 분할 파운데이션 모델로, 박테리아, 조직, 효모, 세포 배양 및 다양한 이미징 모달리티(명시야, 형광, 위상차)에서 최첨단 성능을 달성합니다. pip 설치 가능한 추론과 Napari 플러그인을 제공합니다 (vanvalenlab/Caltech, bioRxiv 2024)
- [micro-sam](https://github.com/computational-cell-analytics/micro-sam) - 현미경용 Segment Anything Model로, 광학·전자·형광 현미경 이미지를 2D 및 3D로 대화형·자동 분할하며 과학 이미징을 위한 도메인 특화 미세조정 워크플로를 제공합니다 (1.5K+ stars)
- [MedSAM](https://github.com/bowang-lab/MedSAM) - 범용 의료 이미지 분할 파운데이션 모델로, 10개 이미징 모달리티와 30개 이상 암종에 걸친 157만 개 이미지-마스크 쌍으로 학습되었습니다 (Nature Communications 2024)
- [MedSAM2](https://github.com/bowang-lab/MedSAM2) - 3D 의료 이미지와 영상에서 모든 것을 분할하는 모델로, SAM2를 볼륨 및 시간적 의료 이미징으로 확장하여 CT, MRI, 수술 영상에서 최첨단 제로샷 분할 성능을 달성합니다 (arXiv 2025)
- [Medical SAM3 (AIM Research Lab, arXiv 2026)](https://github.com/AIM-Research-Lab/Medical-SAM3) - 범용 프롬프트 기반 의료 이미지 분할 파운데이션 모델로, SAM3를 임상 이미징으로 확장하고 2D 공개 벤치마크와 텍스트·박스 프롬프트를 사용한 3D 학습/평가를 지원합니다. 사전학습 가중치는 HuggingFace에 공개되어 있습니다 (189+ stars)
- [MedSegX](https://github.com/MedSegX/MedSegX-code) - 오픈 월드 의료 이미지 분할을 위한 범용 파운데이션 모델과 데이터베이스로, 다양한 해부 구조와 병변의 범용 분할을 가능하게 하고 미지의 작업과 모달리티로 제로샷 일반화합니다 (Nature Biomedical Engineering 2025)
- [VoxTell (MIC-DKFZ, 2025)](https://github.com/MIC-DKFZ/VoxTell) - 자유 텍스트로 프롬프트 가능한 범용 3D 의료 이미지 분할 파운데이션 모델로, 자연어 프롬프트를 통해 CT, MRI 및 기타 볼륨 이미징 모달리티에서 다양한 해부 구조와 병변을 제로샷 분할합니다 (DKFZ, 195+ stars, Apache 2.0)
- [LLaVA-Med (NeurIPS 2023)](https://github.com/microsoft/LLaVA-Med) - 생의학용 대형 언어·비전 어시스턴트로, GPT-4가 생성한 생의학 멀티모달 지시 수행 데이터로 지시 튜닝되었습니다. 방사선, 병리, 현미경 이미지에 대한 대화형 시각 질의응답을 가능하게 하고, 일반 비전-언어 모델을 생의학 영역에 적응시키는 개방형 레시피를 확립했습니다 (Microsoft Research & University of Washington, 2.2K+ stars)
- [BiomedParse](https://github.com/microsoft/BiomedParse) - 9개 이미징 모달리티에 걸친 생의학 객체의 분할·검출·인식을 통합 수행하는 파운데이션 모델로, v2에서는 엔드투엔드 3D 추론을 위한 BoltzFormer 아키텍처를 도입합니다 (Microsoft, Nature Methods 2025)
- [UniBiomed (Nature Communications 2026)](https://github.com/Luffy03/UniBiomed) - 근거 기반 생의학 이미지 해석을 위한 범용 파운데이션 모델로, 다양한 생의학 이미징 모달리티에 걸쳐 포괄적 시각 이해, 추론, 그라운딩을 가능하게 하며 강한 제로샷 일반화를 보입니다 (55+ stars, Apache 2.0, 2025-2026)
- [MIRA (NeurIPS 2025)](https://github.com/microsoft/MIRA) - 의료 시계열 파운데이션 모델로, ICU 생리 신호와 병원 EHR을 아우르는 이질적 임상 코퍼스의 4,540억 개 시점으로 사전학습되었습니다. 연속 시간 회전 위치 인코딩, 주파수 특화 Mixture-of-Experts, 신경 ODE 외삽을 갖추고 불규칙하고 멀티모달한 시간적 건강 데이터에 대한 제로샷 예측을 수행합니다 (Microsoft, 399+ stars, MIT License)
- [HealthGPT (ICML 2025 Spotlight)](https://github.com/ZJU4HealthCare/HealthGPT) - 이질적 지식 적응을 통해 이해와 생성을 통합하는 의료 대형 비전-언어 모델로, 다양한 모달리티에 걸쳐 총체적 의료 이미지 이해, 시각 질의응답, 임상 보고서 생성을 가능하게 합니다 (ZJU4HealthCare, 1.6K+ stars)
- [Merlin (Stanford MIMI, Nature 2026)](https://github.com/StanfordMIMI/Merlin) - 컴퓨터 단층촬영을 위한 3D 비전-언어 모델로, 사전학습에 구조화된 전자의무기록(EHR)과 비구조화 방사선 보고서를 모두 활용하여 멀티모달 의료 이해와 방사선 보고서 생성을 가능하게 합니다 (447+ stars, MIT License, 2026)
- [MedAgents](https://github.com/gersteinlab/MedAgents) - 역할극 LLM 에이전트를 활용한 제로샷 의료 추론을 위한 학제 간 협업 프레임워크입니다 (ACL 2024)
- [MedAgentGym](https://github.com/wshi83/MedAgentGym) - 생의학 데이터 과학에서 코드 중심 추론을 위한 확장 가능한 에이전트 학습 환경입니다
- [MedRAX (ICML 2025)](https://github.com/bowang-lab/MedRAX) - 흉부 X선 해석을 위한 최초의 다목적 의료 추론 에이전트로, 최첨단 CXR 분석 도구와 멀티모달 LLM을 통합 프레임워크에 동적으로 결합합니다. 7개 범주에 걸친 2,500개 복잡한 의료 질의로 구성된 ChestAgentBench를 도입합니다 (bowang-lab, 1.1K+ stars)
- [MedRAG](https://github.com/Teddy-XiongGZ/MedRAG) - PubMed, StatPearls, 교과서, 위키백과에 대한 질의응답을 위한 체계적 의료 RAG 툴킷으로, 다양한 검색기, 도메인 LLM, 후속 질의 워크플로를 지원하며 벤치마크화된 임상/생의학 QA에 사용됩니다 (ACL Findings 2024)
- [OpenMed (2025-2026)](https://github.com/maziyarpanahi/openmed) - 임상 NLP와 12개 언어의 PHI/PII 비식별화를 위한 로컬 우선 오픈소스 의료 AI 툴킷으로, 완전히 기기에서 실행되며 1,000개 이상의 전문 의료 모델을 갖춥니다. Python SDK, REST API, Docker 배포, Apple MLX/CoreML 가속을 갖춘 OpenMedKit 기반 네이티브 Swift 앱을 제공하고, 247개 PII 체크포인트로 HIPAA 인식 비식별화를 지원합니다 (3K+ stars, Apache 2.0, arXiv 2508.01630)
- [NVIDIA Biomedical AI-Q Research Agent](https://github.com/NVIDIA-AI-Blueprints/biomedical-aiq-research-agent) - 온프레미스 멀티모달 RAG, 보고서 생성, 휴먼 인 더 루프 편집, MolMIM과 DiffDock 기반 가상 스크리닝을 결합한 배포 가능한 생의학 심층 연구 에이전트 블루프린트입니다 (2025)
- [nnU-Net](https://github.com/MIC-DKFZ/nnUNet) - 수동 하이퍼파라미터 튜닝이 필요 없는 생의학 이미지 시맨틱 분할용 자기 구성 딥러닝 프레임워크입니다. 전처리, 네트워크 토폴로지, 학습 파라미터를 자동 적응시켜 120개 이상의 국제 대회와 벤치마크에서 즉시 최첨단 결과를 달성합니다 (DKFZ, Nature Methods 2021, 8.3k+ stars)
- [TotalSegmentator](https://github.com/wasserth/TotalSegmentator) - CT와 MR 이미지에서 100개 이상의 해부 구조를 견고하게 딥러닝으로 분할하는 도구로, nnU-Net 위에 구축되어 임상 방사선과 수술 계획 워크플로에서 널리 채택되었습니다 (2.6K+ stars)
- [MONAI](https://github.com/Project-MONAI/MONAI) - NVIDIA와 King's College London의 의료 이미징 오픈소스 AI 툴킷으로, 의료 이미지 주석(MONAI Label), 학습(MONAI Core), 배포(MONAI Deploy)의 기반 프레임워크를 제공하며 방사선, 병리, 내시경을 아우릅니다 (8K+ stars, Apache 2.0)
- [ZeroCostDL4Mic](https://github.com/HenriquesLab/ZeroCostDL4Mic) - 프로그래밍 경험이 없는 생물학자를 위해 현미경 딥러닝을 민주화하는 Google Colab 기반 노코드 툴박스로, 다양한 이미징 모달리티에서 AI 기반 이미지 분할, 노이즈 제거, 초해상도, 객체 추적을 가능하게 합니다 (Henriques Lab, 640+ stars)
- [BiaPy](https://github.com/BiaPyX/BiaPy) - 생물 이미지 분석을 위한 오픈소스 딥러닝 툴박스로, 구성 기반의 통합 프레임워크를 통해 2D/3D 시맨틱 분할, 인스턴스 분할, 분류, 노이즈 제거, 초해상도, 자기지도 학습을 제공합니다. U-Net, Vision Transformers, ConvNeXt 등 최첨단 아키텍처를 통합하고, 광범위한 코딩 전문성이 없는 현미경·생의학 이미징 연구자를 대상으로 합니다 (MIT License, 활발히 유지보수)
- [QuPath](https://github.com/qupath/qupath) - 디지털 병리와 연구를 위한 오픈소스 생물 이미지 분석 플랫폼으로, AI 기반 세포 검출, 조직 분류, 전슬라이드 이미지 분석을 갖추고 확장 가능한 스크립트와 플러그인 아키텍처를 제공합니다 (1.3K+ stars, 활발히 유지보수)
- [BioImage.IO](https://github.com/bioimage-io/core-bioimage-io-python) - AI 생물 이미지 분석을 위한 커뮤니티 주도 모델 저장소이자 배포 인프라로, 딥러닝 모델을 Fiji, Ilastik, napari 등 과학 이미징 도구 전반에서 표준적으로 공유·검증·크로스플랫폼 실행할 수 있게 합니다 (EPFL, EMBL 및 글로벌 협력자, 활발히 유지보수)
- [CAREamics (Jug Lab, EMBL / Human Technopole)](https://github.com/CAREamics/careamics) - AI 현미경 이미지 복원을 위한 딥러닝 라이브러리로, CARE(내용 인식 복원, Nature Methods 2018), Noise2Void/Noise2Fast 자기지도 노이즈 제거 및 관련 픽셀 복원 알고리즘을 PyTorch Lightning 백엔드 위의 통합된 pip 설치 가능 학습/추론 API로 구현합니다. Fiji 플러그인과 napari 통합을 갖추고 광학·전자 현미경의 노이즈 제거, 디컨볼루션, 초해상도, 가상 염색 워크플로를 지원합니다 (CSBDeep의 후속, 157+ stars, BSD-3-Clause, 활발히 유지보수, 2023-2026)
- [VisCy (Chan Zuckerberg Biohub, Nature Machine Intelligence 2025)](https://github.com/Biohub/VisCy) - 이미지 기반 단일세포 표현형 분석을 위한 컴퓨터 비전 모델 학습 및 배포용 딥러닝 파이프라인: 무표지 위상차 및 DIC 현미경 영상에서 세포핵, 세포막 및 다중 형광 소기관 마커를 견고하게 가상 염색하는 Cytoland(Liu, Hirata-Miyasaki et al., Nature Machine Intelligence 2025)와 타임랩스 현미경 영상에서 세포 및 소기관 역학을 자기지도 대조 학습하는 DynaCLR을 포함; 모듈형 PyPI 패키지, 통합 `viscy` CLI, SLURM/Nextflow 워크플로우를 갖춘 uv 모노레포로 구성 (스타 108+, BSD-3-Clause, 활발히 유지보수 중)
### ⚛ 화학 및 재료

#### 화학을 위한 LLM
- [LLM4Chemistry](https://github.com/OpenDFM/LLM4Chemistry) - 화학 분야 LLM 관련 논문을 정리한 큐레이션 목록으로, 미세 조정, 추론, 멀티모달 모델, 에이전트, 벤치마크를 아우릅니다 (COLING 2025)
- [ChemMCP](https://github.com/OSU-NLP-Group/ChemMCP) - MCP 지원 AI 어시스턴트를 위한 확장 가능한 화학 툴킷입니다. 분자 분석, 물성 예측, 반응 합성을 통합된 Python/MCP 인터페이스로 제공하여 화학 에이전트와 연구 워크플로에 활용할 수 있습니다 (Apache 2.0, 2025)
- [MoleCode](https://github.com/AtomFlow-AI/MoleCode) - 분자를 명시적인 그래프 기반 코드로 표현하는 LLM 네이티브 분자 언어입니다. LLM이 화학을 직접 조작하고 추론할 수 있게 하며, 토큰 비용을 5분의 1로 줄이면서 신규 분자 정확도는 약 76~80%에 이릅니다(SMILES는 약 20%). 소분자, 폴리머, Markush 구조를 지원하고 RDKit으로의 무손실 변환과 Claude Code/Codex 에이전트 Skill을 제공합니다 (AtomFlow, arXiv:2605.16480, 281+ stars, MIT License, 2026)

#### 재료 탐색
- [GNoME](https://github.com/google-deepmind/materials_discovery) - DeepMind의 그래프 신경망 기반 재료 탐색 도구로, 220만 개의 새로운 결정 구조(이 중 가장 안정한 38만 개)를 발견했습니다. 이는 전통적 연구 800년에 해당하며, 52만 개 이상의 재료 데이터셋을 오픈소스로 공개했습니다 (Nature 2023)
- [FAIRChem (OMat24)](https://github.com/FAIR-Chem/fairchem) - Meta의 재료·화학용 종합 ML 생태계로 1억 1800만 건 이상의 DFT 계산을 포함합니다. EquiformerV2 모델은 Matbench Discovery에서 최고 성능을 달성했습니다
- [UMA (Meta FAIR, 2025-2026)](https://huggingface.co/facebook/UMA) - Universal Model for Atoms. 무기 재료(OMat24, sAlex)와 분자(OMol25)에 걸친 2억 3500만 건 이상의 DFT 계산으로 공동 학습된 단일 사전 학습 범용 원자간 포텐셜입니다. 재료, 분자, 촉매, 폴리머, 생체분자에 대해 양자 정밀도의 에너지와 힘을 제공합니다. UMA-1.2는 분자에서 약 50% 빠르고 약 40% 더 정확하며, 공개 가중치, pip 설치 가능한 `fairchem-core`, LAMMPS/멀티 GPU 추론을 지원합니다 (Meta FAIR, 2026)
- [Skala 1.1 (Microsoft Research, 2026)](https://github.com/microsoft/skala) - 밀도범함수이론(DFT)을 위한 신경망 교환-상관 범함수로, 주요 원소의 열화학, 반응 속도론, 비공유 상호작용에서 최신 하이브리드 범함수보다 반국소 DFT 비용으로 더 높은 정확도를 보입니다. PySCF/GPU4PySCF/ASE 바인딩과 C++/Fortran 통합을 포함합니다 (248+ stars, MIT License)
- [All-atom Diffusion Transformers (ADiT)](https://github.com/facebookresearch/all-atom-diffusion-transformer) - 주기적 결정과 비주기적 분자를 함께 생성하는 통합 잠재 확산 트랜스포머로, 최대 5억 파라미터까지 확장되며 QM9, MP20, GEOM-DRUGS에서 SOTA를 달성했습니다 (Meta FAIR, ICML 2025, 310+ stars)
- [JARVIS](https://github.com/usnistgov/jarvis) - NIST의 데이터 기반 원자론적 재료 설계 오픈소스 플랫폼으로, DFT 데이터셋(JARVIS-DFT), ML 물성 예측(JARVIS-ML), 주기율표 전반의 재료 AI 기법 벤치마킹 리더보드를 통합합니다 (384+ stars)
- [NVIDIA ALCHEMI Toolkit](https://github.com/NVIDIA/nvalchemi-toolkit) - 화학·재료 과학 AI의 학습과 추론을 가속하는 개발자 툴킷으로, 분자·재료 ML을 위한 GPU 최적화 워크플로를 제공합니다 (NVIDIA, 2026)
- [CatGo (UCSD)](https://github.com/Hello-QM/catgo-LRG) - AI 기반 재료 계산 과학 데스크톱 워크벤치로, 대화형 3D 구조 편집기, 자연어 CatBot 어시스턴트, 시각적 DAG 워크플로 엔진, 원격 클러스터 접근, VASP·ORCA·CP2K·Quantum ESPRESSO·GPAW·DFTB+·SIESTA·LAMMPS용 HPC 작업 제출을 갖추고 있습니다 (172+ stars, AGPL-3.0, 2026)
- [NequIP](https://github.com/mir-group/nequip) - E(3) 등변 신경망 원자간 포텐셜로, 불변 모델보다 최대 1000배 적은 학습 데이터로 DFT 정밀도를 달성하며 MACE와 Allegro의 기반 아키텍처입니다 (Harvard, MIT, Nature Communications 2022)
- [Nequix (Meta FAIR, NeurIPS 2025 AI4Mat / ICML 2026)](https://github.com/atomicarchitects/nequix) - "적은 예산"으로 쓰는 재료용 등변 기반 모델로, 사전 학습된 범용 원자간 포텐셜(MPtrj 기반 nequix-mp-1, OMat24 기반 nequix-omat-1, OMat24·sAlex·MPtrj를 결합한 nequix-oam-1)을 공개하고, 포논 미세 조정(PFT)으로 정밀한 격자 역학과 해석적 헤시안을 지원합니다. ASE 계산기, JAX/PyTorch 백엔드, OpenEquivariance 커널을 갖추고 pip로 설치할 수 있습니다 (Atomic Architects, 76+ stars, MIT License, 2025-2026)
- [Allegro](https://github.com/mir-group/allegro) - 고도로 확장 가능한 등변 딥러닝 포텐셜로, 제일원리 정밀도로 수백만 원자의 분자동역학을 가능하게 하며 대규모 원자론 모델링을 위한 E(3) 등변 아키텍처에 기반합니다 (mir-group, MIT License, 480+ stars)
- [SchNetPack](https://github.com/atomistic-machine-learning/schnetpack) - 원자론 시뮬레이션의 심층 신경망을 위한 PyTorch 툴킷으로, 분자동역학과 양자화학을 위해 SchNet, DimeNet++, PaiNN, GemNet을 구현합니다 (900+ stars)
- [TorchANI (J. Chem. Inf. Model. 2020)](https://github.com/aiqm/torchani) - ANI 계열 신경망 원자간 포텐셜의 공식 무료 오픈소스 PyTorch 구현입니다. 에너지와 힘으로 학습된 ANI-1ccx/ANI-1x/ANI-2x 사전 학습 앙상블, 내장 단위 변환, ASE 통합을 제공하며, 유기 분자·생체분자 ML 역장 워크플로에서 널리 쓰이는 ANI 생태계의 기반입니다 (AIQMS, 560+ stars, MIT License, 활발히 유지 관리)
- [MLatom](https://github.com/dralgroup/mlatom) - ML과 양자화학 기법을 이용한 원자론 시뮬레이션 오픈소스 패키지로, 반경험적 비용으로 DFT를 넘는 정확도를 달성하는 AI 확장 양자 기법 AIQM1/AIQM2의 본거지입니다. 커널 릿지 회귀(KREG) 포텐셜, ANI 네트워크 네이티브 구현, Δ-러닝 워크플로, MDtrajNet 궤적 모델을 갖추고 있으며 Python 라이브러리, 입력 파일, 명령줄에서 사용할 수 있습니다 (Dral group / Xiamen University, 168+ stars, Apache 2.0, 활발히 유지 관리)
- [pymatgen](https://github.com/materialsproject/pymatgen) - Python Materials Genomics. 구조와 분자 클래스를 제공하고 다양한 전자 구조 코드를 지원하는 견고한 재료 분석 라이브러리로, Materials Project를 뒷받침하는 기반 툴킷입니다 (Berkeley Lab, 1.8K+ stars)
- [MACE](https://github.com/ACEsuit/mace) - 머신러닝 원자간 포텐셜
- [graph-pes (University of Oxford)](https://github.com/vldgroup/graph-pes) - 그래프 기반 머신러닝 원자간 포텐셜을 구축·학습·배포하기 위한 통합 프레임워크입니다. 단일 graph-pes-train 파이프라인으로 PaiNN, NequIP, MACE 등 여러 아키텍처를 처음부터 학습하거나 기존 기반 모델을 미세 조정할 수 있으며, ASE, LAMMPS, torch-sim을 통한 구조 최적화와 MD 드라이버를 제공합니다. pip/conda로 설치 가능하고 새로운 MLIP 기법 프로토타이핑을 위한 명확한 문서화 API를 갖추고 있습니다 (Deringer group, 131+ stars, MIT, v1.0.2, Zenodo DOI 포함, 2026)
- [psiflow (npj Comput. Mater. 2024)](https://github.com/molmod/psiflow) - 머신러닝 원자간 포텐셜을 생성하기 위한 확장 가능한 능동 학습 워크플로 엔진입니다. 학습–샘플링–라벨링 루프 전체(CP2K/ORCA/GPAW를 통한 결합 클러스터 수준까지의 QM 참조 계산, 포텐셜 학습, i-PI와 PLUMED 메타다이내믹스를 통한 강화 샘플링 MD)를 데이터베이스나 웹 서버 없이 Parsl 관리 파이프라인으로 로컬·HPC·클라우드 노드에서 조율합니다. 사전 구성된 Apptainer 컨테이너는 LUMI, MeluXina 같은 대형 슈퍼컴퓨터에서 운영 환경에 바로 사용할 수 있습니다 (UAntwerp molmod group, 144+ stars, MIT License, 활발히 유지 관리)
- [DeepMD-kit (Science Advances 2018 / JCP 2022)](https://github.com/deepmodeling/deepmd-kit) - 다체 포텐셜 에너지 표현과 분자동역학을 위한 딥러닝 패키지로, Deep Potential 프레임워크를 구현하고 LAMMPS, GROMACS, AMBER, OpenMM, i-PI에 대한 GPU 가속 모델 인터페이스를 제공합니다. 재료·분자·생체분자에 걸쳐 미세 조정 가능한 사전 학습 범용 원자간 포텐셜 DPA-2(NeurIPS 2024)를 제공하며 오픈 DeepModeling 생태계의 중심입니다 (DeepModeling, 2.1K+ stars, LGPL-3.0, 활발히 유지 관리)
- [matgl (Materials Virtual Lab)](https://github.com/materialyzeai/matgl) - 재료 과학을 위한 그래프 딥러닝 라이브러리로, 주기율표 전반의 범용 원자간 포텐셜 M3GNet을 지원하며 PyTorch와 DGL 위에서 물성 예측, 구조 완화, 결정 생성을 제공합니다 (576+ stars, BSD-3-Clause, 활발히 유지 관리)
- [CHGNet](https://github.com/CederGroupHub/chgnet) - 전하와 자기 모멘트를 고려한 사전 학습 범용 신경망 포텐셜로, Materials Project의 150만 건 이상 무기 재료 구조로 학습되어 전하 정보를 반영한 분자동역학과 상태도 예측을 가능하게 합니다 (Berkeley, Nature Machine Intelligence 2023 표지)
- [MatterGen](https://github.com/microsoft/mattergen) - 무기 재료 설계를 위한 확산 기반 생성 모델로, 화학 조성, 대칭성, 체적 탄성률, 밴드갭, 자기 특성으로 생성을 유도하며 기존 기법보다 2배 높은 확률로 안정한 신규 구조를 생성합니다. 합성된 TaCr₂O₆로 실험적으로 검증되었습니다 (Microsoft, Nature 2025)
- [MatterSim](https://github.com/microsoft/mattersim) - 원소, 온도, 압력에 걸친 딥러닝 원자론 모델
- [ORB](https://github.com/orbital-materials/orb-models) - 주기율표 전반의 재료·분자·생체분자 원자론 시뮬레이션을 위한 범용 머신러닝 원자간 포텐셜로, 오픈 사전 학습 모델과 추론 도구를 제공합니다 (Orbital Materials, 2024-2025)
- [SevenNet (JCTC 2024)](https://github.com/MDIL-SNU/SevenNet) - 그래프 신경망 원자간 포텐셜 패키지로, 효율적인 멀티 GPU 병렬 분자동역학 시뮬레이션을 지원하여 ML 포텐셜 기반 대규모 원자론 모델링을 가능하게 합니다 (MDIL-SNU, MIT License)
- [TorchMD-NET (ICLR 2022)](https://github.com/torchmd/torchmd-net) - Equivariant Transformer(ET) 아키텍처와 그 효율적 후속인 TensorNet으로 신경망 원자간 포텐셜을 학습하는 PyTorch 프레임워크입니다. 텐서 차수에 대해 선형 복잡도로 등변 메시지 패싱을 제공하며, MACE-OFF와 SPICE 모델을 뒷받침하고 분자동역학·재료 시뮬레이션 워크플로에서 널리 채택됩니다 (Amsterdam Machine Learning Lab / De Fabritiis Group, 483+ stars, MIT License, 활발히 유지 관리)
- [TMol (RosettaCommons)](https://github.com/RosettaCommons/tmol) - 미분 가능한 Rosetta: 전체 원자 Rosetta 스코어링 스택(전체 원자 스코어링, 곁사슬 패킹, 최소화 및 FastRelax)을 PyTorch 및 JAX로 재구현하고 좌표 스코어링 전반에 걸쳐 그래디언트를 지원; CPU 또는 CUDA(Apple silicon의 Metal 오프로드 포함)에서 배치 처리된 단백질, 핵산, 리간드 및 복합체를 다루며, Rosetta 파운데이션 모델과 결합하는 그래디언트 기반 단백질 설계 및 정제 파이프라인을 가능하게 함 (RosettaCommons, 248+ 스타, BSD-3-Clause, PyPI `tmol`, 활발히 유지보수 중)
- [LLaMat (Nature Machine Intelligence 2026)](https://github.com/M3RG-IITD/llamat) - 약 300억 개의 재료 과학 토큰으로 LLaMA-2/3를 지속 사전 학습하여 재료 연구를 위한 대규모 언어 모델 패밀리로, 재료 과제에서 상용 LLM을 능가하고 과도하게 학습된 모델의 "적응 경직성"을 보여줍니다. MatNLP 벤치마크와 CIF 결정 생성을 포함합니다 (IIT Delhi M3RG, MIT License)
- [Crystal Graph CNNs](https://github.com/txie-93/cgcnn) - 결정 물성 예측
- [MatBench](https://github.com/materialsproject/matbench) - 재료 정보학 벤치마크
- [matminer (Computational Materials Science 2018)](https://github.com/hackingmaterials/matminer) - 재료 과학을 위한 데이터 마이닝 툴킷으로, 결정 구조·조성·밴드 구조를 ML 가능한 기술자로 변환하는 100개 이상의 특징화 기능과 Materials Project, AFLOW, Citrination에서의 프로그래밍 방식 조회를 제공합니다. MatBench 생태계와 수백 건의 재료 정보학 연구를 뒷받침합니다 (Berkeley Lab / LBNL, 624+ stars, BSD 계열 LBNL 라이선스, 활발히 유지 관리)
- [Best of Atomistic Machine Learning](https://github.com/JuDFTteam/best-of-atomistic-machine-learning) - 재료 과학을 위한 원자론 ML 프로젝트 큐레이션 목록
- [Materials Simulation Skills](https://github.com/HeshamFS/materials-simulation-skills) - 검증된 Python 계산기를 포함한 24개의 Agent Skills로 AI 코딩 에이전트에 전산 재료 과학 및 수치 시뮬레이션 전문 역량을 제공: CFL/수치 안정성 검사, 솔버 선택, 메싱, 수렴 진단, 검증 및 타당성 확인(V&V), FAIR 데이터, 재료 온톨로지, HPC 워크플로 지원. 오픈 Agent Skills 표준을 따르며 Claude Code, Codex, Cursor 등 20개 이상의 에이전트 도구와 연동되고 PyPI 패키지 및 CI 포함(ICAMS, Ruhr-Universität Bochum, 96+ 스타, Apache 2.0, 2025)

#### 화학 합성
- [AiZynthFinder](https://github.com/MolecularAI/aizynthfinder) - AstraZeneca의 산업 수준 역합성 계획 도구로, MCTS를 사용해 분자를 구매 가능한 전구체로 재귀적으로 분해하며 다단계 경로 점수화와 사용자 정의 단일 단계 모델을 지원합니다 (v4.0, 2024)
- [Molecular Transformers](https://github.com/pschwllr/MolecularTransformer) - 화학 반응 예측과 합성 계획을 위한 AI
- [Syntheseus (Microsoft Research, Faraday Discussions 2024)](https://github.com/microsoft/syntheseus) - 엔드투엔드 역합성 계획을 위한 오픈소스 프레임워크로, 다단계 탐색 알고리즘(MCTS, retro*, retro-fallback)을 표준화된 API 뒤에서 최신 단일 단계 반응 모델 래퍼와 결합하여 합성 계획 파이프라인의 벤치마킹과 신속한 프로토타이핑을 가능하게 합니다. RetroGFN, TANGO, SimpRetro에서 사용됩니다 (arXiv 2310.19796, 217+ stars, MIT License, 활발히 유지 관리)
- [SyntheMol (Stanford, Nature Machine Intelligence 2024)](https://github.com/swansonk14/SyntheMol) - 항생제 탐색을 위한 생성 AI 시스템으로, 실제 화학 반응으로 분자 빌딩 블록을 조합하여 수십억 개의 합성 가능한 분자를 탐색하고 내성균에 유효한 신규 화합물을 실험적으로 검증합니다
- [ReaSyn V3 (NVIDIA BioNeMo, ICLR 2026 Oral)](https://github.com/NVIDIA-BioNeMo/ReaSyn) - 입체화학을 인식하는 생성형 합성 경로 모델로, 상향식 및 하향식 탐색을 갖춘 인코더-디코더 Transformer를 통해 구매 가능한 빌딩 블록에서 표적 분자까지의 완전한 반응 트리를 Chain-of-Reaction 시퀀스로 인코딩합니다. 단일 ~143M 파라미터 V3 모델(2026-12-16 공개)이 V2의 이중 모델 파이프라인을 대체하여 추론 속도를 6~20배 높이고 nvMolKit을 통해 GPU 상주 빌딩 블록 인덱스를 40배 축소(830만 개 빌딩 블록 기준 130 GB → 3.3 GB)하는 한편, ChEMBL-1K 재구성률을 ~25%에서 ~43%로 끌어올렸습니다. 오픈 학습/추론 코드와 HuggingFace/NGC 가중치를 제공합니다 (122+ stars, Apache 2.0 코드 / NVIDIA Open Model License 가중치)

#### 실험 자동화 및 로보틱스
- [PyLabRobot](https://github.com/PyLabRobot/pylabrobot) - 실험 자동화를 위한 대화형·하드웨어 독립 SDK로, 여러 제조사의 액체 분주기, 플레이트 리더, 기타 실험 기기를 프로그래밍 방식으로 제어할 수 있어 자기주도 실험실과 AI 기반 실험 실행의 기반 인프라입니다 (447+ stars)
- [RoboChem-Flex](https://github.com/Noel-Research-Group/Robochem_Flex) - 저비용 모듈형 자기주도 실험실 플랫폼으로, 개방형 제어 소프트웨어, 기기 CAD/PCB 파일, 예제 최적화 캠페인을 통해 자율 화학 실험을 민주화합니다 (Noël Research Group, University of Amsterdam, Apache 2.0, 2026)
- [BayBE (EMD Group / Merck KGaA)](https://github.com/emdgroup/baybe) - 베이즈 최적화와 실험 계획법 오픈소스 프레임워크로, 자율 합성 플랫폼 AlphaFlow(Nature 2024)를 포함한 자기주도 실험실 캠페인의 최적화 엔진 역할을 합니다. 대리 모델, 능동/전이 학습 전략, 화학 인식 인코딩(RDKit 지문, 기술자), botorch 기반 불확실성 처리를 통합된 pip 설치 가능 API로 제공합니다 (513+ stars, Apache 2.0, 2023-2026)
### 🌌 물리학 및 천문학

#### 물리학을 위한 머신러닝
- [AlphaQubit](https://github.com/google-deepmind/alphaqubit) - Google DeepMind와 Google Quantum AI의 Transformer 기반 신경망 양자 오류 정정 디코더로, 실제 Sycamore 양자 프로세서 데이터로 학습되어 코드 거리 3과 5에서 텐서 네트워크 및 상관 매칭 디코더를 능가하며, 결함 허용 양자 컴퓨팅을 가능하게 하는 ML의 역할을 보여줍니다 (Nature 2024)
- [FermiNet](https://github.com/google-deepmind/ferminet) - DeepMind의 ab initio 양자화학용 신경망으로, 반대칭 파동함수를 사용한 변분 몬테카를로로 다전자 슈뢰딩거 방정식을 직접 풀며 들뜬 상태로 확장되었습니다 (Phys. Rev. Research 2020, Science 2024)
- [NetKet](https://github.com/netket/netket) - 다체 양자 시스템을 위한 머신러닝 툴킷으로, 신경 양자 상태, 변분 몬테카를로, 텐서 네트워크 알고리즘을 구현하여 응집물질물리와 양자화학의 바닥 상태 및 동역학 문제를 해결합니다 (EPFL 및 협력 기관, Nature Physics 2019/2022+, 670+ stars)
- [DeepQMC](https://github.com/deepqmc/deepqmc) - 심층 분자 파동함수의 변분 최적화를 위한 JAX 기반 오픈소스 소프트웨어 제품군으로, 구성 가능한 FermiNet, PauliNet, Psiformer, LapNet, DeepErwin 앙자츠를 갖춘 신경 시험 파동함수로 전자 바닥 및 들뜬 상태를 풀고, 분자 구성 간 기하학적 전이성과 유효 핵심 포텐셜을 지원합니다 (FU Berlin / Noé group, J. Chem. Phys. 2023, 420+ stars, MIT License)
- [ParT / Particle Transformer (Nature Machine Intelligence 2024)](https://github.com/jet-universe/particle_transformer) - 고에너지 물리학을 위한 Transformer 아키텍처로, 입자 제트를 구성 입자의 순서 없는 집합으로 취급하고 입자 간 쌍별 어텐션으로 상호작용을 포착합니다. 대규모 JetClass 벤치마크에서 최첨단 제트 태깅을 달성하며 LHC 플레이버 태깅 파이프라인에서 널리 채택됩니다 (Meta FAIR & Penn State, 135+ stars, MIT License, 2023-2024)
- [GraphNeT (JOSS 2022)](https://github.com/graphnet-team/graphnet) - 중성미자 망원경의 딥러닝 이벤트 재구성을 위한 오픈소스 Python 프레임워크로, 희소 체렌코프 검출기 판독값을 그래프 신경망용 그래프 구조 입력으로 변환합니다. 임의의 검출기 형상(IceCube, KM3NeT, ESSνSB, Baikal-GVD)을 지원하며 기존 재구성보다 수 자릿수 빠른 추론을 제공하고, 저에너지 중성미자 분류와 북반구 확장 점원 탐색 등 발표된 IceCube 분석을 뒷받침합니다 (IceCube Collaboration 및 파트너, 118+ stars, Apache 2.0, 활발히 유지 관리)
- [JAX-MD](https://github.com/jax-md/jax-md) - JAX에서의 분자동역학
- [Neural ODEs](https://github.com/rtqichen/torchdiffeq) - 신경망을 이용한 미분방정식
- [Physics-Informed Neural Networks](https://github.com/maziarraissi/PINNs) - 물리 제약 머신러닝
- [EquiformerV2](https://github.com/atomicarchitects/equiformer_v2) - 3D 원자 그래프를 위한 개선된 등변 Transformer (ICLR2024)
- [EquiformerV3](https://github.com/atomicarchitects/equiformer_v3) - 원자 시스템과 머신러닝 원자간 포텐셜을 위한 효율적이고 표현력 있으며 범용적인 SE(3) 등변 그래프 어텐션 Transformer의 스케일링 (MIT License, 2026)
- [Equiformer](https://github.com/atomicarchitects/equiformer) - 등변 그래프 어텐션 Transformer (ICLR2023)
- [TORAX](https://github.com/google-deepmind/torax) - 핵융합 연구를 위한 미분 가능한 토카막 코어 수송 시뮬레이터로, PDE 솔버를 JAX 자동 미분 및 신경망 대리 모델과 결합하여 빠른 순방향 모델링, 펄스 설계, 궤적 최적화를 구현합니다 (Google DeepMind, Apache 2.0)
- [DiffPhysDrone (Nature Machine Intelligence 2025)](https://github.com/HenryHuYu/DiffPhysDrone) - 비전 기반 민첩 비행을 위해 미분 가능한 물리로 엔드투엔드 학습된 최초의 실제 쿼드로터로, 물리 정보 기반 신경망 컨트롤러로 시뮬레이션 학습과 실제 배포를 연결합니다 (558+ stars)
- [Walrus (arXiv 2025)](https://github.com/PolymathicAI/walrus) - 연속체 역학을 위한 도메인 간 기반 모델로, 63개 변수에 걸친 19개 물리 시나리오에서 학습되었으며 스트라이드 변조와 패치 지터링을 통한 적응형 연산으로 장기 안정성을 확보합니다 (Polymathic AI, 293+ stars, MIT License)
- [GeoPT (ICML 2026)](https://github.com/Physics-Scaling/GeoPT) - 리프팅 기하 사전 학습을 통한 일반 물리 시뮬레이션용 통합 사전 학습 모델로, 정적 기하를 합성 동역학으로 확장하여 물리 레이블 없이 동역학 인식 자기 지도 학습을 가능하게 합니다. 유체역학과 고체역학에 걸친 산업용 고충실도 벤치마크를 개선하면서 레이블 데이터 요구량을 20~60% 줄입니다 (Physics-Scaling, 224+ stars)

#### 천문학 및 천체물리학
- [AstroCLIP](https://github.com/PolymathicAI/AstroCLIP) - Polymathic AI의 은하를 위한 교차 모달 자기 지도 기반 모델로, 다중 대역 은하 이미지와 광학 스펙트럼을 공유 잠재 공간에 함께 임베딩하여 제로/퓨샷 적색편이 추정, 은하 물성 예측, 형태 분류, 교차 모달 유사도 검색을 가능하게 합니다 (MNRAS Letters 2024)
- [AION (arXiv 2025)](https://github.com/PolymathicAI/AION) - Polymathic AI의 천문 탐사를 위한 대형 옴니모달 기반 모델로, 이미지, 스펙트럼, 측광, 카탈로그 항목을 포함한 39개 데이터 모달리티를 원활하게 통합하여 과거 탐사 전반의 유사도 검색, 물성 예측, 생성 모델링을 지원합니다 (MIT)
- [Tyche-1](https://huggingface.co/tyche-space/tyche-1) - Thinking Machines의 Inkling-2-Mini를 사후 학습한 자율적·실행 가능 관측 천문학용 오픈 가중치 26B 파라미터 모델로, 광학, 적외선, 서브밀리미터, 전파 및 X선 아카이브 데이터 전반에서 과학용 Python(`astropy`, `scipy`, `numpy`) 코드를 작성·실행·자가 복구합니다. NVFP4/MLX 로컬 빌드, 2턴 ReTool 스캔 CLI, 재현 가능한 평가 로그를 함께 제공하며 Astro2Method-50에서 86.0%, 181개 과제 전파장 실행 가능 벤치마크에서 89.75%를 기록했고 실제 관측 데이터에서 숨겨진 TESS 식쌍성을 찾아냈습니다 (Tyche Labs, Apache 2.0, 2026)
- [ML4GW (A3D3 Institute, JOSS 2025)](https://github.com/ML4GW/ml4gw) - 중력파 물리에서 신경망을 학습하기 위한 PyTorch 라이브러리로, 미분 가능한 PSD 추정, 화이트닝, SNR 계산, 간섭계 응답 투영, 파형 시뮬레이션, 스트리밍 데이터 로더를 제공합니다. LIGO–Virgo–KAGRA 관측 운용에서 컴팩트 쌍성 병합의 실시간 검출에 배포된 NSF A3D3/ML4GW 파이프라인의 공용 백엔드입니다 (35+ stars, GPL-3.0, 2022-2026)
- [DINGO (PRL 2021 / ICLR 2022)](https://github.com/dingo-gw/dingo) - 중력파 베이즈 매개변수 추정을 위한 상각 시뮬레이션 기반 추론으로, 수백만 개의 시뮬레이션 파형과 검출기 잡음 PSD에서 조건부 정규화 흐름을 학습하여 실제 컴팩트 쌍성 병합 이벤트의 사후 추론을 MCMC의 약 1일 대비 약 1분에 완료합니다. 물리적 대칭을 활용하는 군 등변 GNPE, 점근적으로 정확한 DINGO-IS 신경 중요도 샘플링 보정, 유연한 추론을 위한 Transformer 기반 DINGO-T1 변형, 중성자별 병합의 전자기 후속 관측을 위한 서브초 추론을 가능하게 하는 BNS 확장을 도입했습니다 (Max Planck Institute for Intelligent Systems & AEI Potsdam, 132+ stars, MIT License, 활발히 유지 관리)
- [AstroPy](https://github.com/astropy/astropy) - Python 천문학 도구
- [Gaia Archive](https://gea.esac.esa.int/archive/) - ML을 위한 항성 데이터
- [DeepSphere](https://github.com/deepsphere/deepsphere-pytorch) - 천문학을 위한 구면 CNN
- [exoplanet](https://github.com/exoplanet-dev/exoplanet) - PyMC와 Aesara/JAX 위에 구축된 외계행성 특성화용 빠르고 확장 가능한 MCMC 툴킷으로, 통과 광도곡선, 시선속도, 천체측정을 위한 미분 가능한 확률 모델을 제공하여 시간 영역 천문학에서 경사 기반 추론(NUTS)과 해밀턴 몬테카를로를 통한 견고한 매개변수 추정, 모델 비교, 불확실성 정량화를 가능하게 합니다 (exoplanet-dev, JOSS 2021, 242+ stars, MIT License, 활발히 유지 관리)

### 🌍 지구 및 기후 과학

#### 기후 모델링
- [GenCast](https://github.com/google-deepmind/graphcast) - Google DeepMind의 확산 기반 0.25° 해상도 앙상블 일기 예보 모델로, 15일 이내 97.2%의 목표에서 ECMWF ENS를 능가하며 코드와 가중치가 공개되어 있습니다 (Nature 2024)
- [WeatherNext (Google DeepMind, 2025-2026)](https://github.com/google-deepmind/weathernext) - DeepMind와 Google Research의 운용 품질 오픈 일기 모델군으로, WeatherNext Graph(결정론적 GNN 중기 예보, GraphCast로 공개), WeatherNext Gen(확산 앙상블, GenCast로 공개), WeatherNext 2(최첨단 전지구 중기 및 사이클론 예보로 15일 이후에도 유효, 0.25°로 운용), WeatherNext Cyclones(열대 저기압 진로 예보의 돌파구, Nature 2026)를 포함하며, 공식 코드와 오픈 가중치를 제공합니다 (Apache 2.0, 7.6K+ stars)
- [Aurora](https://github.com/microsoft/aurora) - Microsoft의 지구 시스템 기반 모델로, 여러 해상도에서 날씨, 대기 오염, 해양 파랑 예보를 지원하며 100만 시간 이상의 다양한 대기 데이터로 학습되었습니다 (Nature 2025)
- [Aardvark Weather (Cambridge MLIP, Nature 2025)](https://github.com/anna-allen/aardvark-weather-public) - 물리 기반 재분석이 아닌 원시 이종 지구 관측에서 직접 학습하는 최초의 엔드투엔드 데이터 기반 일기 예보 시스템으로, 전지구 격자 예보와 임의 지점 예보를 모두 산출하며, 모델 가중치, 학습 코드, 향후 엔드투엔드 일기 모델 구축을 위한 ML 지원 관측 데이터셋(2007-2019)을 공개합니다 (221+ stars, CC0-1.0)
- [Earth-Copilot](https://github.com/microsoft/Earth-Copilot) - 130개 이상의 위성 컬렉션을 자연어로 탐색, 시각화, 분석할 수 있는 Microsoft의 AI 기반 지리공간 지구과학 애플리케이션으로, STAC 통합, 멀티 에이전트 백엔드, MCP 서버, 배포 가능한 React/FastAPI 스택을 갖추고 있습니다 (MIT, 2025)
- [U-Cast (Rose-STL-Lab, ICML 2026)](https://github.com/Rose-STL-Lab/u-cast) - 표준 U-Net 위에 구축된 놀랍도록 단순하고 효율적인 최첨단 확률적 일기 예보기로, 결정론적 MAE 사전 학습 후 몬테카를로 드롭아웃을 통한 짧은 CRPS 미세 조정으로 학습되며, 1.5° 해상도에서 GenCast와 IFS ENS의 확률적 기량에 필적하거나 능가합니다. 선도적인 CRPS 모델보다 10배 이상 적은 학습 연산, 확산 모델보다 10배 이상 낮은 추론 지연을 가지며, 12 H200 GPU-일 이내에 학습하고 3초에 15일 앙상블 예보를 생성합니다. 공식 코드와 사전 학습 체크포인트를 제공합니다 (UCLA, 41+ stars, Apache 2.0)
- [OneForecast (ICML 2025)](https://github.com/YuanGao-YG/OneForecast) - 전지구에서 지역까지의 지구 시스템 예보를 위한 범용 그래프 신경망 프레임워크로, 멀티그리드 이론과 동적 시스템 관점을 결합하여 대상 지역을 고밀도화해 국지적 고주파 특징을 포착하는 다중 스케일 그래프를 구축합니다. 동적 게이팅 유닛을 갖춘 적응적 메시지 패싱이 과평활화에 대한 고역 통과 필터로 작용함이 이론적으로 증명되었고, 신경 중첩 격자 방법이 고해상도 지역 예보의 경계 정보 손실을 완화합니다. 인과적으로 결합된 해양-대기 권역 간 모델링으로 확장되어 극한 사건 예측에 강점을 보이며, 추론/학습 코드, 사전 학습 가중치, 전처리 데이터를 공개합니다 (Renmin University & PolyU, 213+ stars, MIT License)
- [WeatherGenerator (ECMWF, 2025-2026)](https://github.com/ecmwf/WeatherGenerator) - ECMWF가 NVIDIA 및 WeatherGenerator 컨소시엄과 함께 개발한 오픈소스 머신러닝 지구 시스템 모델로, 재분석, 예보 데이터, 대기·해양·육지의 다양한 관측으로 학습되어 지구 시스템 역학의 견고한 다중 스케일 모델을 제공합니다. 첫 릴리스(v0.1, ERA5로 학습)는 기존 AI 모델에 필적하는 전지구 확률 예보 기량을 보이며, 오픈 학습 프레임워크와 구성 기반 다중 데이터셋 수집 파이프라인을 갖추고 있습니다 (Apache 2.0)
- [ClimaX](https://github.com/microsoft/ClimaX) - Microsoft 최초의 날씨 및 기후 기반 모델로, Vision Transformer 기반 아키텍처를 이종 데이터셋에서 학습했습니다 (ICML 2023)
- [NeuralGCM](https://github.com/neuralgcm/neuralgcm) - Google Research의 ML/물리 하이브리드 대기 모델로, 학습된 역학과 물리적 제약을 결합하여 2-15일 예보와 40년 기후 시뮬레이션에서 기존 모델을 능가하며 ECMWF와 공동 개발되었습니다 (Nature 2024)
- [NVIDIA Earth-2](https://github.com/NVIDIA/earth2studio) - 세계 최초의 완전히 개방되고 가속화된 날씨 AI 소프트웨어 스택으로, 생성 AI 기반의 중기 예보와 나우캐스팅 모델을 제공합니다 (2026년 1월)
- [Pangu-Weather](https://github.com/198808xc/Pangu-Weather) - 화웨이의 0.25° 해상도 3차원 고해상도 전지구 일기 예보 모델로, 모든 변수와 예보 시간에서 기존 수치예보를 포괄적으로 능가한 최초의 AI 기법이며 ECMWF 운용 예보에 통합되었습니다 (Nature 2023)
- [FuXi (Nature 2023)](https://github.com/tpys/FuXi) - 푸단대학의 15일 전지구 일기 예보용 캐스케이드 머신러닝 예보 시스템으로, 하드 제약 기법을 갖춘 3D 지구 전용 Transformer를 채택하여 기존 수치예보와 AI 베이스라인 대비 최첨단 정확도를 달성합니다
- [FengWu](https://github.com/OpenEarthLab/FengWu) - 상하이 AI Lab의 딥러닝 기반 전지구 일기 예보 모델로, 유효 예보를 10일 이후까지 확장하며 추론 코드와 사전 학습 ONNX 가중치를 오픈소스화했습니다 (arXiv 2023)
- [Stormer (Argonne National Lab & U Chicago, NeurIPS 2024)](https://github.com/tung-nd/stormer) - 최소한의 수정을 가한 Vision Transformer로 유효하고 신뢰할 수 있는 중기 일기 예보를 구현하며, 날씨 전용 패치 임베딩, 다양한 시간 간격에 걸친 무작위화 동역학 예보, 기압 가중 손실을 도입합니다. 단기에서 경쟁력이 있고 WeatherBench 2에서 7일 이후 기존 기법을 능가하면서 학습 데이터와 연산은 수 자릿수 적으며, 모델 크기와 학습 토큰에 대해 유리한 스케일링을 보입니다 (MIT License)
- [ai-models (ECMWF)](https://github.com/ecmwf-lab/ai-models) - ECMWF의 통합 프레임워크이자 명령줄 도구로, ECMWF의 운용 데이터 인프라에서 AI 기반 일기 예보 모델(GraphCast, Aurora, Pangu, NeuralGCM, FourCastNet)을 실행할 수 있어 최첨단 기상 AI 시스템 간 표준화된 추론과 벤치마킹을 가능하게 합니다 (ECMWF, 576+ stars)
- [Anemoi (ECMWF)](https://github.com/ecmwf/anemoi-core) - ECMWF의 데이터 기반 일기 모델 구축을 위한 통합 오픈소스 프레임워크로, GRIB/NetCDF 아카이브에서 ML 지원 학습 데이터셋을 만들고(anemoi-datasets), 그래프 신경망과 Transformer를 학습하며(anemoi-training, ECMWF의 AIFS 예보를 구동), 분산 추론을 실행하는(anemoi-inference) 모듈형 패키지를 제공합니다. 운영에서 검증된 HPC 확장성을 갖춘 구성 기반 레시피를 사용합니다 (174+ stars, Apache 2.0, 활발히 유지 관리, 2026)
- [Prithvi WxC](https://huggingface.co/ibm/prithvi-wxc) - IBM과 NASA의 오픈소스 23억 매개변수 날씨 및 기후 기반 모델로, 160개 MERRA-2 변수로 학습되어 데스크톱에서 실행되며, 기후 다운스케일링과 중력파 매개변수화를 위한 미세 조정 변형이 있습니다
- [ClimateBench](https://github.com/duncanwp/ClimateBench) - ML 모델을 위한 기후 데이터 벤치마크
- [WeatherBench](https://github.com/pangeo-data/WeatherBench) - 일기 예보 벤치마크
- [WeatherBench2](https://github.com/google-research/weatherbench2) - 데이터 기반 전지구 일기 모델을 위한 차세대 벤치마크로, 표준화된 평가 프레임워크와 ML 예보용 큐레이션 데이터셋을 제공합니다 (Google Research, 2024)
- [WeatherGFT](https://github.com/black-yt/WeatherGFT) - 세밀한 일기 예보를 위한 물리-AI 하이브리드 모델링 (NeurIPS'24)
- [GeoAI](https://github.com/opengeos/geoai) - 위성/항공 영상 분석, 모델 학습, 추론, 대화형 시각화, QGIS 통합을 위한 고수준 오픈소스 지리공간 AI 패키지로, PyTorch/Transformers와 원격탐사 워크플로를 연결합니다 (MIT, 2026)
- [segment-geospatial](https://github.com/opengeos/segment-geospatial) - Segment Anything Model(SAM)로 지리공간 데이터를 분할하는 Python 패키지로, 위성 및 항공 영상에서 제로샷 객체 분할을 가능하게 하여 원격탐사와 지구 관측에 기여합니다 (MIT, 4k+ stars)
- [Awesome Large Weather Models](https://github.com/jaychempan/Awesome-LWMs) - AI 지구과학을 위한 대형 일기 모델 큐레이션 목록
- [TorchGeo (JOSS 2022)](https://github.com/torchgeo/torchgeo) - 지리공간 데이터 딥러닝을 위한 PyTorch 도메인 라이브러리로, 70개 이상의 표준 벤치마크 데이터셋(Landsat, Sentinel-1/2, NAIP, MODIS, CDL), 지리공간 인식 샘플러와 변환, 위성/항공 영상 분석·토지 피복 매핑·변화 탐지를 위한 사전 학습 가중치를 제공합니다. 지리공간 ML 생태계의 기반 데이터/학습 계층이자 TerraTorch의 기반입니다 (원래 Microsoft Research, 현재 TorchGeo 커뮤니티, 4.2K+ stars, MIT License, 활발히 유지 관리)
- [TerraTorch](https://github.com/IBM/terratorch) - 지리공간 기반 모델을 미세 조정하기 위한 Python 툴킷
- [Earth-Agent](https://github.com/opendatalab/Earth-Agent) - 5개 기능 키트에 걸친 104개 전문 도구를 갖춘 지구 관측용 LLM 에이전트 프레임워크
- [AI for Earth](https://planetarycomputer.microsoft.com/) - Microsoft의 환경 AI
- [ClimateKG (AACL 2026)](https://github.com/aayushacharya/climatekg) - 기후 모델을 위한 LLM 기반 지식 그래프 구축 파이프라인으로, 검증된 출처와 기후 과학 출판물을 결합합니다. 추출 코드, KG 구축 스크립트, 공개 데이터를 제공합니다 (MIT License, 2+ stars)
- [IceNet (Nature Communications 2021)](https://github.com/icenet-ai/icenet) - 영국 남극조사국과 앨런 튜링 연구소의 계절적 북극 해빙 예측용 확률적 딥러닝 시스템으로, CMIP6 역사 시뮬레이션과 ERA5/OSI-SAF 관측으로 U-Net 앙상블을 학습하여 수개월 앞서 월별 해빙 농도를 예측하고 단기 리드타임에서 SEAS5를 능가합니다. icenet-ai 라이브러리는 pip로 설치 가능한 운용 예보 패키지로 데이터 다운로드, 학습, 예측 파이프라인을 포함합니다 (MIT License, 34+ stars, 활발히 유지 관리)

#### 수문학 및 수자원
- [NeuralHydrology (KIT, HESS 2019/2021)](https://github.com/neuralhydrology/neuralhydrology) - 카를스루에 공과대학(KIT)의 대규모 표본 수문학에서 딥러닝 모델을 학습하기 위한 Python 라이브러리로, 수백 개 유역에서 보편적·지역적·국지적 수문 거동을 학습하는 LSTM 기반 강우-유출 모델링을 도입했습니다. 유량 예보, 홍수 예측, 가뭄 연구에 널리 사용되며 CAMELS와 Caravan 벤치마크 데이터셋을 지원합니다 (581+ stars, BSD-3-Clause, 활발히 유지 관리)

#### 지구물리학 및 지진학
- [SeisBench](https://github.com/seisbench/seisbench) - 지진학 머신러닝을 위한 툴박스로, 딥러닝 지진상 피킹, 지진 검출, 파형 분석을 위한 통합 인터페이스를 여러 벤치마크 데이터셋과 사전 학습 모델에 걸쳐 제공합니다 (397+ stars, 활발히 유지 관리)
- [EQTransformer (Nature Communications 2020)](https://github.com/smousavi05/EQTransformer) - 연속 지진 파형에서 지진 검출과 P/S 상 피킹을 동시에 수행하는 자기 어텐션 Transformer로, 대규모 STEAD 벤치마크 데이터셋으로 학습되어 기존 검출 기법보다 훨씬 적은 오탐을 보입니다. 지진 관측소에서 지진 모니터링에 널리 채택되고 SeisBench 모델 컬렉션에 포함되며, 실시간 배포를 위한 효율적 후속 모델 EQT-Mini/EQT-Lite로 확장되었습니다 (Stanford, 418+ stars, MIT License, 활발히 유지 관리)
- [PhaseNet (GJI 2019)](https://github.com/AI4EPS/PhaseNet) - P/S 지진 도달시간 피킹을 위한 U-Net형 심층 신경망으로, 북캘리포니아 지진데이터센터의 수백만 파형으로 학습되어 분석가에 가까운 피킹 정밀도를 수 자릿수 빠른 속도로 달성하며 STA/LTA가 실패하는 저신호대잡음 트레이스에서도 견고합니다. 딥러닝 상 피킹의 기초 참조이며 SeisBench 모델 컬렉션과 국가 지진망에 통합되었고, PhaseNet-DAS가 분산 음향 감지로 확장합니다 (Stanford AI4EPS, 386+ stars, MIT License, 활발히 유지 관리)

#### 원격탐사 및 지리공간 AI
- [TorchGeo](https://github.com/microsoft/torchgeo) - 지리공간 딥러닝을 위한 PyTorch 도메인 라이브러리로, 원격탐사, 토지 피복 매핑, 환경 모니터링을 위한 표준 데이터셋, 샘플러, 변환, 사전 학습 모델을 제공합니다 (Microsoft, 4K+ stars)
- [Prithvi-EO-2.0 (IBM & NASA, 2024)](https://github.com/NASA-IMPACT/Prithvi-EO-2.0) - 지구 관측을 위한 다목적 다중 시점 지리공간 기반 모델로, ViT 기반 마스크 오토인코더에 3D 시공간 패치 임베딩과 지리위치/시간 메타데이터 인코딩을 갖추고 있습니다. NASA의 조화 Landsat 및 Sentinel-2 아카이브의 30m 해상도 전지구 시계열 샘플 420만 개로 사전 학습되었으며, 300M/600M 매개변수 변형과 홍수 탐지, 산불 흔적, 산사태 탐지, 작물 분할, 토지 피복, 바이오매스 추정을 위한 미세 조정 구성을 제공합니다 (258+ stars, MIT License)
- [Clay Foundation Model](https://github.com/Clay-foundation/model) - 비영리 Clay Foundation의 지구 관측용 오픈소스 자기 지도 시각 기반 모델로, 다중 모달 위성 이미지(Sentinel-1/2, Landsat 8-9, NAIP, MODIS, LINZ DEM)로 사전 학습된 마스크 오토인코더 ViT이며 위치/시간 임베딩을 갖추고 분류, 분할, 변화 탐지, 유사도 검색, 퓨샷 하위 지리공간 작업을 지원합니다 (Apache 2.0, v1.5 2024-2025)
- [Complementarity of Remote Sensing Foundation Models (GIScience & Remote Sensing 2026)](https://github.com/DavidePiccinini98/Complementarity_of_Remote_Sensing_Foundation_Models) - 상보적 원격 탐사 파운데이션 모델에 관한 Politecnico di Torino 연구(DOI 10.1080/15481603.2026.2775164)의 공식 코드 및 체크포인트. 6개 Pangaea-bench 벤치마크의 분류, 분할 및 변화 탐지 작업에서 개별 동결 인코더(DOFA, Prithvi, RemoteCLIP, TerraMind, BaseMixer)와 채널 연결/게이팅 및 선형 믹서 융합 쌍·삼중 조합을 비교합니다(MIT License, 2026)
- [Satlas](https://github.com/allenai/satlas) - Allen Institute for AI의 위성 이미지 분석용 전지구 지리공간 기반 모델로, Sentinel-2 데이터에서 건물, 풍력 터빈, 수목, 토지 피복을 대규모로 매핑할 수 있으며 오픈소스 가중치와 추론 도구를 제공합니다 (2024)
- [SkySensePlusPlus](https://github.com/kang-wu/SkySensePlusPlus) - 지구 관측을 위한 의미 강화 다중 모달 원격탐사 기반 모델로(Nature Machine Intelligence 2025), 다양한 위성 이미지 모달리티 전반의 범용 해석을 가능하게 하며 가중치와 벤치마크를 공개합니다
- [TESSERA (CVPR 2026)](https://github.com/ucam-eo/tessera) - 케임브리지 대학의 시계열 위성 이미지용 기반 모델로, 지구 관측에서 시간 패턴을 효율적으로 추출하여 토지 분류, 수관 높이 예측 및 기타 원격탐사 작업에 활용합니다
- [TerraMind (IBM & ESA, 2025)](https://github.com/IBM/terramind) - 지구 관측을 위한 최초의 임의 대 임의 생성 기반 모델로, 단일 아키텍처를 통해 다양한 위성 센서와 지리공간 작업 전반의 통합 멀티모달 이해와 생성을 가능하게 합니다 (258+ stars)
- [GeoAgent (opengeos, 2026)](https://github.com/opengeos/GeoAgent) - 지리공간 Python 패키지(leafmap, geoai, geemap, STAC, NASA Earthdata)와 QGIS를 위한 공유 멀티모달 AI 에이전트 계층으로, 구조화된 메타데이터와 확인 훅을 갖추어 지리공간 도구를 LLM에 노출하며 OpenAI, Anthropic, Google Gemini, Ollama 등을 지원합니다. OpenGeoAgent QGIS 플러그인을 포함합니다 (456+ stars, MIT License)
- [DIRA (Microsoft, arXiv 2026)](https://github.com/microsoft/DIRA) - Distributed Imagery Reasoning Agents: MCP 기반 능동 학습 피드백 루프로 병렬 비전-언어 에이전트(GitHub Copilot CLI, Claude Code 또는 Codex 경유)를 조정하여 사전 학습 라벨 없이 위성/항공 이미지를 주석 처리하며, 에이전트 라벨과 Encoder 특징으로 학습된 매핑 모델이 후속 Sampler 선택을 안내합니다. 교체 가능한 Dataset/Encoder/Trainer/Sampler 인터페이스(TESSERA 임베딩 및 Sentinel-2 예제 포함), GeoTIFF/GeoParquet 내보내기, 광범위한 CI 테스트 도구를 제공하며, 단일 이미지 프롬프팅의 0.45에서 7개 작물 및 건물 지역 평균 홀드아웃 맵 품질을 0.73으로 끌어올리고(참조 라벨 분류기는 0.81), WorldCereal보다 카운티 재배 면적 보고서에 더 잘 부합하는 케냐 옥수수 맵을 생성합니다 (r = 0.89 vs 0.73) (arXiv 2612.19155, 52+ 스타, MIT License)
- [Awesome Remote Sensing Foundation Models](https://github.com/Jack-bo1220/Awesome-Remote-Sensing-Foundation-Models) - 원격탐사 기반 모델(RSFM)을 위한 논문, 데이터셋, 벤치마크, 코드, 사전 학습 가중치의 큐레이션 컬렉션으로, 시각, 시각-언어, 생성, 에이전트 기반 지리공간 AI의 빠른 진화를 추적합니다 (1.9K+ stars, 2024-2026)
### 🌾 농업 및 생태학

#### 농업 AI
- [PlantNet](https://plantnet.org/) - AI와 시민 과학을 활용한 식물 동정
- [AgML](https://github.com/Project-AgML/AgML) - 농업 머신러닝 플랫폼
- [FarmVibes.AI](https://github.com/microsoft/farmvibes-ai) - 농업과 지속 가능성을 위한 멀티모달 지리공간 ML 플랫폼으로, 위성 영상(RGB, SAR, 다중 분광), 드론 영상, 기상 데이터, 센서 데이터를 융합하여 작물 식별, 탄소 발자국 추정, 미기후 예측을 수행합니다 (Microsoft Research, MIT License)
- [PlantCV](https://github.com/danforthcenter/plantcv) - 고처리량 식물 표현형 분석을 위한 오픈소스 이미지 분석 툴킷으로, RGB·초분광·열화상 영상에서 형태·색상·질감 형질을 추출하며 작물 개량, 스트레스 검출, 식물 생물학 연구를 위한 모듈식 Python 워크플로를 제공합니다 (Donald Danforth Plant Science Center, 795+ stars, MPL-2.0)
- [Virdis](https://github.com/Thanas-R/Virdis) - 위성 기반 농업·토지 분석 플랫폼으로, Sentinel-2 영상, Google Earth Engine 처리, 실시간 기상 데이터, 토양 과학 데이터베이스, AI 기반 작물 계획을 하나의 웹 대시보드로 통합합니다 (145+ stars, AGPL-3.0, 2026)
- [Agribound](https://github.com/montimaj/agribound) - AI 기반 필지 경계 획정 툴킷으로, 위성 기반 모델, 임베딩, 글로벌 학습 데이터를 결합해 농지 필지·경계를 정확히 매핑하며 Google Earth Engine 통합과 PyPI 배포를 지원합니다 (84+ stars, Apache 2.0, 2026)

#### 생태 모델링
- [BioSimulators](https://github.com/biosimulators/Biosimulators) - 생물학 시뮬레이션 도구
- [EcoNet](https://github.com/microsoft/EcoNet) - 생태 모델링 및 보전 AI
- [BioCLIP (CVPR 2024)](https://github.com/Imageomics/bioclip) - 생명의 나무를 위한 시각 기반 모델로, 분류군 전반의 다양한 생물 이미지로 사전 학습되어 제로샷 종 동정, 형질 추출, 생물다양성 연구에 사용됩니다 (Ohio State University Imageomics Institute)
- [BioCLIP 2 (NeurIPS 2025 Spotlight)](https://github.com/Imageomics/bioclip-2) - TreeOfLife-200M으로 학습된 생물학 시각 기반 모델로, 좁은 학습 목표에도 불구하고 서식지 분류와 형질 예측을 포함한 다양한 생물 시각 과제에서 뛰어난 정확도를 보입니다 (Ohio State University Imageomics Institute)
- [Microsoft Biodiversity](https://github.com/microsoft/Biodiversity) - Microsoft AI for Good Lab의 오픈소스 생물다양성 연구 허브로, 야생동물 모니터링과 보전을 위한 AI 모델, 엣지 디바이스, 도구를 제공합니다. MegaDetector(카메라 트랩 동물 검출), SPARROW(종 인식), PytorchWildlife(보전 AI 툴킷), 생물 음향 분석 파이프라인을 포함합니다 (1K+ stars)
- [BirdNET-Analyzer](https://github.com/birdnet-team/BirdNET-Analyzer) - 오디오 녹음에서 조류 종을 자동 식별하는 딥러닝 기반 생물 음향 모니터링 프레임워크로, 전 세계 6,000종 이상을 지원하며 실시간 분석, 배치 처리, API 배포를 제공합니다. 생물다양성 연구, 보전 생물학, 생태 음향 모니터링의 기반 도구입니다 (Cornell Lab of Ornithology, 1.5K+ stars, MIT License)
- [DeepForest (Methods in Ecology and Evolution 2020)](https://github.com/weecology/DeepForest) - 항공 RGB 영상에서 생태학적 객체(개별 수관과 조류)를 검출하는 최초의 오픈소스 딥러닝 패키지로, torchvision 객체 검출을 기반으로 사전 학습된 NEON 수관 및 조류 모델, 간단한 사용자 학습 워크플로, pip 설치 가능한 패키지를 제공합니다. 대규모 산림 조사, 수관 매핑, 생물다양성 조사에 널리 채택됩니다 (Weecology Lab, University of Florida, 785+ stars, MIT License, 활발히 유지 관리)

### 🧠 사회과학

#### 사회과학 연구 및 시뮬레이션
- [AgentSociety](https://github.com/tsinghua-fib-lab/AgentSociety) - 사회과학 연구와 실험 설계를 위한 현대적 LLM 네이티브 에이전트 시뮬레이션 플랫폼으로, 시뮬레이션 환경에서 지능형 에이전트를 생성·관리하는 유연한 프레임워크를 제공합니다 (Tsinghua FIB Lab, 984+ stars, 2025)
- [OASIS (NeurIPS 2024)](https://github.com/camel-ai/oasis) - 최대 100만 사용자를 현실적으로 모방하는 LLM 에이전트를 탑재한 확장 가능한 오픈소스 소셜 미디어 시뮬레이터로, Twitter형·Reddit형 플랫폼에서 정보 확산, 집단 양극화, 군집 행동, 창발적 집합 역학을 연구하도록 설계되었습니다. 상호작용 데이터셋을 공개하고 단일 GPU에서 병렬 시뮬레이션을 지원합니다 (CAMEL-AI, 5.4K+ stars, Apache 2.0, 활발히 유지 관리)
- [Auto-Empirical-Research-Skills](https://github.com/brycewang-stanford/Auto-Empirical-Research-Skills) - 8개 사회과학 분야에 걸친 실증 연구용 23,000개 이상의 에이전트 스킬 큐레이션 컬렉션으로, AI 에이전트로 재현 가능한 사회과학 연구를 가능하게 합니다 (Stanford REAP & CoPaper.AI, 3K+ stars, 2026)
- [EDSL](https://github.com/expectedparrot/edsl) - AI 기반 설문과 실험을 설계·수행·분석합니다. 다수의 AI 에이전트와 LLM으로 사회과학 및 시장 조사를 시뮬레이션합니다 (460+ stars, 2024)
- [GABRIEL (OpenAI, 2026)](https://github.com/openai/GABRIEL) - Generalized Attribute Based Ratings Information Extraction Library. 정돈되지 않은 정성적 코퍼스를 사회과학자와 데이터 과학자가 분석 가능한 데이터셋으로 변환하는 OpenAI 공식 툴킷으로, GPT API를 사용해 텍스트, 이미지, 오디오의 정량적 속성을 측정합니다. [공식 블로그 글](https://openai.com/index/scaling-social-science-research/)과 [NBER 워킹 페이퍼](http://www.nber.org/papers/w34834)를 참조하세요 (413+ stars, Apache 2.0)
- [ScienceUtopia](https://github.com/Ahren09/ScienceUtopia) - 과학 사업 자체를 LLM 에이전트로 시뮬레이션하는 구성 가능한 플랫폼으로, 연구자 에이전트가 프로젝트를 선택하고 논문을 투고하며 서로 심사하고 인용을 축적하며 SciEvo arXiv 데이터셋에 기반한 명시적 연간 시뮬레이션 안에서 자금을 두고 경쟁합니다. 탐색 인센티브, 동료 심사 정책, 자금 삭감에 걸친 9개 실험군과 감사 가능한 연간 체크포인트, 요청 감사, 정책 분석용 통계 추정기를 제공합니다 (250+ stars, Apache 2.0, 2026)

---

## 🏗 엔지니어링 및 건조 환경

### 기계·항공우주·산업 공학
- [AgentFEM](https://github.com/haoming-luo/agentfem) - AI 에이전트, 시뮬레이션 캠페인, 과학 학습 데이터셋을 연결하는 오픈소스 유한요소 워크플로.
- [Alloy](https://github.com/argonrobotics-ai/alloy) - 로봇 학습을 위한 다중 재질 대규모 병렬 Python 물리 엔진으로, Newton, MuJoCo Warp, Warp 기반으로 구축되었습니다. 수천 개의 병렬 GPU 월드에서 강체 로봇, 천, 연체, 모래, 액체를 시뮬레이션하며, AI 코딩 에이전트가 시뮬레이션을 구축·실행할 수 있는 MCP 서버를 제공합니다 (arXiv 2611.16312, 57+ stars, Apache 2.0, 2026)
- [CalcBasis](https://github.com/CalcBasis/calcbasis) - 나사 체결부, 용접, 배관, 압력 용기, 열교환기, 구조용 강재 및 하중을 다루는 오픈소스 엔지니어링 계산 엔진 및 MCP 서버로, 단위 검증, 적용 가능성 검사, 인용된 표준, LLM 벤치마크 스위트를 제공합니다 (AGPL-3.0, 2026)
- [Noether (Emmi AI)](https://github.com/Emmi-AI/noether) - transformer 빌딩 블록 기반의 엔지니어링 AI 오픈 소프트웨어 프레임워크로, 팀이 여러 엔지니어링 분야에 걸쳐 산업용 시뮬레이션 모델을 구축·학습·운영할 수 있게 하며, CFD(DrivAerML의 AB-UPT), 외부 공기역학, 열전달용 즉시 사용 가능한 레시피를 포함합니다 (234+ stars, ENPL 비상업 라이선스, 2026)
- [outprinted](https://github.com/outprinted/outprinted) - MCP 서버와 Claude Code, Codex, Cursor 및 기타 코딩 에이전트용 플러그인을 갖춘 무료 로컬 우선 파라메트릭 CAD 및 시뮬레이션 앱입니다. 에이전트가 편집 가능한 Python(`build123d`) 부품을 작성하면 치수가 실시간 슬라이더가 되고, 출력 가능성을 검사한 뒤 MuJoCo 강체 시험과 선형 탄성 FEA 응력/처짐으로 테스트하며, OrcaSlicer로 슬라이싱해 STEP/STL/3MF로 내보냅니다 (21+ 스타, AGPL-3.0, 2026)

### 구조·토목 공학
- [StructureClaw](https://github.com/structureclaw/structureclaw) - AEC 워크플로를 위한 AI 지원 구조 엔지니어링 워크스페이스로, 자연어에서 구조 모델, 해석, 기준 검토, 보고서까지 처리합니다 (171+ stars, MIT License, 2026)

### 건설 및 건조 환경 관리
- [OpenConstructionERP](https://github.com/datadrivenconstruction/OpenConstructionERP) - AI 기반 원가 매칭, BOQ 생성, PDF/CAD/BIM 적산을 갖춘 오픈소스 건설 ERP로, 42개 지역 카탈로그, 21개 언어, 71개 모듈을 제공합니다 (DataDrivenConstruction, 717+ stars, AGPL-3.0, 2026)

### 건축 설계 및 BIM
- [Aedifex](https://github.com/TangSY/aedifex) - AI 설계 어시스턴트가 있는 오픈소스 3D 건축 편집기로, 자연어로 벽, 문, 창, 가구가 포함된 평면도를 만들고 WebGPU 기반 실시간 미리보기를 제공합니다 (TangSY, 59+ stars, MIT License, 2026)

### 전기·전자 공학
- [kicad-happy](https://github.com/aklofas/kicad-happy) - KiCad 전자 설계용 AI 코딩 에이전트 스킬로, Claude Code, Codex, Gemini CLI 등 코딩 에이전트를 완전한 전자 설계 어시스턴트로 바꿉니다. 회로도와 PCB 레이아웃을 분석하고, 전원 트리를 구성하며, 커넥터/ESD 보호를 감사하고, 수동 네트워크를 검증하며, SPICE 시뮬레이션을 실행하고, 주요 유통사에서 부품을 조달하며, 기판을 제조 가능한 상태로 준비합니다 (aklofas, 974+ stars, MIT License, 2026)
- [Circuit Training / AlphaChip (Google Research, Nature 2021)](https://github.com/google-research/circuit_training) - AlphaChip 뒤의 오픈소스 프레임워크로, AlphaChip은 Google TPU 양산 블록에 사용되는 초인적 칩 플로어플랜을 설계한 최초의 ML 시스템입니다. 분산 PPO로 에지 기반 그래프 신경망을 학습하고 시뮬레이티드 어닐링으로 미세 조정하여 타이밍, 혼잡, 밀도 제약 아래 매크로를 배치하며 칩 넷리스트 전반에 일반화합니다 (Google Research, 1.7K+ stars, Apache 2.0)
- [Cherry Blossom](https://github.com/cherryblossomhq/pcb-editor) - 오픈소스 오프라인 데스크톱 PCB 설계 편집기(macOS, Windows, Linux)로, Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Goose를 위한 에이전트형 AI 통합과 MCP 서버를 내장했습니다. 에이전트가 부품 선택, 회로도 작성, 배치 및 배선, 설계 규칙 검사를 편집기 실시간 미리보기와 롤백과 함께 수행하며, KiCad, Altium, EAGLE 설계를 가져오고 Gerber, KiCad, Altium, STEP을 내보냅니다 (21+ stars, AGPL-3.0, 2026)

---

## 🤖 과학을 위한 기반 모델

### 범용 과학 모델
- [Galactica](https://github.com/paperswithcode/galai) - 과학을 위한 대규모 언어 모델
- [Intern-S1](https://github.com/InternLM/Intern-S1) - 235B MoE LLM과 6B 비전 인코더로 구축된 오픈소스 과학 멀티모달 기반 모델로, 2.5T 과학 도메인 토큰을 포함한 5T 토큰으로 지속 사전 학습되었으며 화학, 재료, 생명과학, 지구과학 벤치마크에서 강력한 결과를 보입니다 (2025)
- [Llemma](https://github.com/EleutherAI/math-lm) - 수학을 위한 오픈 언어 모델(7B/34B)로, Proof-Pile-2로 학습되어 MATH 벤치마크에서 동일 규모의 Minerva를 능가하며 미세 조정 없이 도구 사용과 Lean 형식 정리 증명이 가능합니다 (EleutherAI, ICLR 2024)
- [TimesFM (Google Research)](https://github.com/google-research/timesfm) - 기후 변수, 생의학 신호, 물리 관측을 포함한 다양한 과학 분야의 장기 예측을 위한 사전 학습 시계열 기반 모델로, 디코더 전용 Transformer 아키텍처와 강력한 제로샷 일반화를 갖춥니다 (19.8K+ stars, Apache 2.0, 2024-2025)
- [Chronos (Amazon Science, NeurIPS 2024)](https://github.com/amazon-science/chronos-forecasting) - 다양한 과학 및 실제 영역의 제로샷 예측을 위한 사전 학습 시계열 기반 모델로, 연속 시계열을 이산 구간으로 토큰화해 대규모 코퍼스에서 transformer 언어 모델을 학습하며, 기후·에너지·건강 벤치마크에서 강력한 제로샷 일반화와 과제별 지도 모델에 필적하는 성능을 달성합니다 (5.3K+ stars, Apache 2.0, 2024-2026)
- [Moirai-MoE (Salesforce AI Research, NeurIPS 2024)](https://github.com/SalesforceAIResearch/uni2ts) - UNI2TS 라이브러리를 통한 범용 시계열 예측으로, 공유 자기 어텐션과 특화된 전문가 혼합 피드포워드 블록을 갖춘 단일 transformer를 학습해 에너지, 기상, 교통, 건강 등 이질적 영역 시계열에서 강력한 제로샷 일반화를 달성합니다 (1.6K+ stars, Apache 2.0, 2024-2026)
- [Moment (CMU Auton Lab, ICML 2024)](https://github.com/moment-timeseries-foundation-model/moment) - 오픈 시계열 기반 모델군(MOMENT-1 small/base/large, 시계열 패칭을 갖춘 T5 스타일 인코더 전용 아키텍처)으로, 엄선된 Time Series Pile 코퍼스로 사전 학습되어 과학·실제 시계열 데이터에서 제로/퓨샷 예측, 분류, 이상 탐지, 보간, 표현 학습을 가능하게 합니다. HuggingFace에 가중치를 공개하고 pip 설치 가능한 `momentfm` 패키지를 제공합니다 (Auton Lab, CMU & UPenn, MIT License, 850+ stars)
- [TabPFN (Prior Labs, Nature 2025)](https://github.com/PriorLabs/tabpfn) - 표 형식 데이터를 위한 기반 모델로, 보지 못한 실제 표에 단일 순방향 패스로 예측하여 과제별 학습 없이 정확한 소규모 데이터 분류·회귀를 달성합니다. 샘플이 제한된 과학 데이터셋에 폭넓게 적용할 수 있습니다 (7.4K+ stars, 2022-2026)
- [TabFM (Google Research, 2026)](https://github.com/google-research/tabfm) - scikit-learn 호환 표 형식 기반 모델로, 혼합 유형 표 데이터셋에 대한 제로샷 분류·회귀를 인컨텍스트 학습으로 수행하며 다양한 과학 데이터셋에 적용할 수 있습니다 (1.8K+ stars, Apache 2.0)
- [DeepInnovator (HKUDS, arXiv 2026)](https://github.com/HKUDS/DeepInnovator) - 아이디어 생성, 학제 간 연결 발견, 가설 형성을 위한 과학 기반 모델 겸 AI 연구 코파일럿으로, 분리된 보상-코멘트 RL 아키텍처로 학습되어 STEM 및 사회과학 아이디어 생성 벤치마크에서 GPT-4o에 필적하는 참신성/근거성을 달성합니다 (270+ stars, MIT License, 2026)
- [AI Can Learn Scientific Taste (OpenMOSS, arXiv 2026)](https://github.com/tongjingqi/AI-Can-Learn-Scientific-Taste) - AI가 장기적 영향력을 지닌 연구 아이디어를 판단·제안할 수 있음을 보여주는 과학적 안목 학습 프레임워크로, Scientific Judge를 생성형 보상 모델로, Scientific Thinker를 대규모 인용 신호에 대한 커뮤니티 피드백 강화학습(RLCF) 기반 아이디어 창출 정책으로 학습하며 SciJudgeBench와 공개된 HuggingFace 모델 가중치를 제공합니다 (425+ stars, Apache 2.0, 2026)
- [LOGOS (arXiv 2026)](https://github.com/LOGOS-Hub/LOGOS) - 통합 과학 문법에 기반한 자연과학용 최초의 다중 영역 생성 기반 모델로, 단백질, 항체, 저분자, 화학 반응, 재료 및 이들의 공간적 상호작용을 공유 토큰 어휘로 인코딩합니다. 순수 자기회귀 패러다임 아래 영역 전반의 통합 생성, 예측, 설계를 가능하게 합니다 (134+ stars, Apache 2.0, 2026)
- [MinervaAI](https://github.com/google-research/minerva) - 수학적 추론
- [PaLM-2](https://ai.google/discover/palm2) - 과학적 추론 능력

### 영역 특화 모델
- [ESM](https://github.com/facebookresearch/esm) - 단백질 언어 모델
- [BioNeMo Framework](https://github.com/NVIDIA/bionemo-framework) - 생물학 AI 모델을 대규모로 구축·적응하기 위한 NVIDIA의 오픈소스 플랫폼으로, ESM-2, Geneformer, MolMIM, DNA 임베딩 모델을 묶고 단일 GPU에서 다중 노드 학습까지의 레시피를 제공합니다 (2025)
- [BioNeMo Recipes (NVIDIA)](https://github.com/NVIDIA-BioNeMo/bionemo-recipes) - 생물학 기반 모델(ESM-2, AMPLIFY, Geneformer, CodonFM)을 단일 GPU 프로토타이핑에서 다중 노드 FSDP 학습으로 확장하기 위한 TransformerEngine 가속 체크포인트와 학습 레시피로, FP8/MXFP8/NVFP4 정밀도를 지원하고 PyTorch, HF Accelerate, PyTorch Lightning과 호환되며 생물학 기반 모델용 희소 오토인코더 해석성 도구도 제공합니다 (851+ stars, 2026)
- [IBM FM4M](https://github.com/IBM/materials) - 재료와 화학을 위한 IBM의 오픈 기반 모델군으로, SMILES, SELFIES, 분자 그래프, 3D 원자 위치, 전자 밀도 격자를 아우르며 표현 학습과 하위 예측/생성을 위한 통합 툴킷을 제공합니다 (Apache 2.0, 2024-2025)
- [ChemGPT](https://huggingface.co/ncfrey/ChemGPT-1.2B) - 화학에 초점을 둔 언어 모델
- [BioGPT](https://github.com/microsoft/BioGPT) - 생의학 텍스트 생성
- [HuatuoGPT-o1 (2025)](https://github.com/FreedomIntelligence/HuatuoGPT-o1) - 복잡한 임상 추론을 위한 오픈소스 의료 대규모 언어 모델로, o1의 긴 사고 연쇄 패러다임을 생의학 질의응답과 진단 추론으로 확장합니다 (FreedomIntelligence, 1.3K+ stars)
- [Med-Gemma (Google Health, 2025)](https://github.com/google-health/medgemma) - Gemma 3를 기반으로 구축된 Google의 오픈 멀티모달 의료 LLM군으로, 텍스트와 함께 의료 영상(영상의학, 병리, 피부과)을 처리하는 4B 멀티모달 모델과 임상 추론용 27B 텍스트 모델을 포함합니다. 비식별화된 의료 데이터로 학습되었고 Apache 2.0으로 체크포인트와 추론 코드를 공개합니다 (1.6K+ stars)
- [AntAngelMed (2026)](https://github.com/MedAIBase/AntAngelMed) - 1030억 파라미터 오픈소스 의료 언어 모델로, 1/32 전문가 혼합 아키텍처를 채택해 단 61억 활성 파라미터로 오픈소스 모델 중 HealthBench 선두 성능을 달성했습니다. Ant Group과 저장성 위생정보센터가 공동 개발했습니다 (MIT License)

---

## 📈 데이터셋 및 벤치마크

### 학제 간
- [Buffio](https://huggingface.co/datasets/2XP/buffio-discoveries) - AI 시스템이 이룬 과학적 발견의 오픈 카탈로그로 9개 분야(생물학, 화학, 물리학, 수학, 의학, 기후, 천문학, 컴퓨팅, 지구과학)에 걸친 143개 항목을 수록하며, 각 항목은 원 논문·프리프린트·공식 발표와 연결되고 계산적 예측과 실험적으로 검증된 결과를 구분하는 필터링 가능한 근거 상태를 제공; 데이터셋 카드 및 인용 파일이 포함된 CSV/JSON 형식, Zenodo 버전 릴리스 제공(CC BY 4.0, 2026)
- [Hugging Face Datasets](https://huggingface.co/datasets) - 포괄적인 ML 연구 데이터셋과 과학 데이터 컬렉션
- [Google Dataset Search](https://datasetsearch.research.google.com/) - 과학 데이터셋 찾기

### 생물학 및 의학
- [TDC](https://github.com/mims-harvard/TDC) - Therapeutics Data Commons. 22개 신약 개발 과제에 걸친 66개 AI 지원 데이터셋과 29개 리더보드를 제공하며 타깃 식별, 분자 생성, ADMET 예측, 임상시험 결과를 다룹니다 (Harvard MIMS, NeurIPS 2021/2024)
- [ProteinGym](https://github.com/OATML-Markslab/ProteinGym) - 단백질 적합도 예측과 설계를 위한 대규모 벤치마크 스위트로, 다양한 단백질 패밀리와 분류군에 걸친 200개 이상의 심층 변이 스캔 분석과 임상 변이 데이터셋을 집계하며, 변이 효과 예측, 돌연변이 효과 예측, 단백질 언어 모델 평가를 위한 표준화된 제로샷·지도 리더보드를 제공합니다 (OATML & Marks Lab, NeurIPS 2023 Spotlight, Datasets & Benchmarks)
- [ProteinWorkshop](https://github.com/a-r-j/ProteinWorkshop) - 단백질 표현 학습을 위한 통합 벤치마킹 프레임워크로, 사전 학습과 구조 예측, 적합도 예측, 물성 예측 등 다양한 하위 과제를 위한 표준화 인터페이스를 여러 단백질 데이터셋과 모델 아키텍처에 걸쳐 제공합니다 (ICLR 2024, 273+ stars, MIT License)
- [Protein Data Bank](https://www.rcsb.org/) - 단백질 구조
- [ChEMBL](https://www.ebi.ac.uk/chembl/) - 화학 물질 생물활성 데이터
- [Human Protein Atlas](https://www.proteinatlas.org/) - 단백질 발현 데이터
- [Chinese Medical Dataset](https://github.com/Mengqi97/chinese-medical-dataset) - AI 연구를 위한 중국어 의료 데이터셋 종합 컬렉션
- [Arc Virtual Cell Atlas](https://github.com/ArcInstitute/arc-virtual-cell-atlas) - 가상 세포 모델 생성을 가속하기 위한 6억 200만 개 이상의 관측적·교란적 단일 세포 프로파일을 담은 엄선된 오픈 데이터셋 컬렉션으로, Tahoe-100M과 scBaseCount 데이터를 통합하고 Google Cloud Marketplace로 배포됩니다 (Arc Institute, 2025-2026)

### 화학 및 재료
- [Materials Project](https://next-gen.materialsproject.org/) - 계산 재료 데이터베이스
- [MoleculeFinder Everyday Molecules](https://doi.org/10.5281/zenodo.23605767) - 915개 일상 분자(PubChem 계산 물성, Wikidata 이름, 미국 정부 출처 LD50)의 CC0 표로, 성분 코드로 라벨에 기재된 405개 소비재와 연결됩니다. Zenodo 개념 DOI로 버전 관리되며 공개 ETL 파이프라인으로 매주 갱신됩니다 (2026)
- [QM9](https://quantum-machine.org/datasets/) - 소분자 물성
- [Open Catalyst Project](https://opencatalystproject.org/) - 촉매 탐색

### 물리학
- [The Well](https://github.com/PolymathicAI/the_well) - 유체역학, MHD, 천체물리, 생물 시스템, 음향 산란에 걸친 16개 대규모 수치 시뮬레이션 데이터셋으로 구성된 15TB 컬렉션으로, 통합 PyTorch 데이터 로더와 물리 과학에서 기반 모델을 학습하기 위한 벤치마크를 제공합니다 (Polymathic AI, NeurIPS 2024)
- [RealPDEBench (ICLR 2026 Oral)](https://github.com/AI4Science-WestlakeU/RealPDEBench) - 복잡한 물리 시스템에 대해 실제 측정과 대응하는 수치 시뮬레이션을 짝지은 최초의 과학 ML 벤치마크로, 5개 시나리오, 700개 이상 궤적, 10개 베이스라인 모델, 9개 평가 지표를 제공하며 HuggingFace 데이터셋과 모델 체크포인트를 포함합니다 (Westlake University, CC BY-NC 4.0)
- [PoreNetwork-Transport-DB](https://doi.org/10.5281/zenodo.25661381) - 636개의 확률적 OpenPNM 기공 네트워크와 36개의 대조군, 3,638개의 스토크스 유동 및 피크 확산 시뮬레이션(관통 유동이 0인 394개 사례 포함), 26,712개의 고정된 대리 모델 예측, 그리고 투과율 및 확산율 대리 모델링을 위한 사전 등록된 위상·침투·크기 이동 평가 분할을 포함하는 공개 벤치마크입니다. 출처 매니페스트와 데이터 사전이 포함된 계산된 이상화 네트워크 라벨이며, 측정된 암석 코어 데이터가 아닙니다 (Junbo Tong, CC BY 4.0, 2026)
- [LIGO Open Science Center](https://gwosc.org/) - 중력파 데이터
- [Particle Data Group](https://pdg.lbl.gov/) - 입자물리 데이터
- [OpenQuantumMaterials](https://www.quantum-materials.org/) - 양자 재료 데이터

---

## 💻 컴퓨팅 프레임워크

### 머신러닝
- [PyTorch](https://pytorch.org/) - 딥러닝 프레임워크
- [JAX](https://github.com/jax-ml/jax) - 고성능 머신러닝 연구
- [TensorFlow](https://tensorflow.org/) - 엔드투엔드 머신러닝 플랫폼

### 과학 컴퓨팅
- [NumPy](https://numpy.org/) - 수치 계산
- [SciPy](https://scipy.org/) - 과학 컴퓨팅
- [Scikit-learn](https://scikit-learn.org/) - 머신러닝 라이브러리
- [Jacobian](https://github.com/morluto/jacobian) - AI 에이전트를 위한 조합 가능한 수학 도구로, 다항식 사상, 선형대수, 그래프 알고리즘에 대한 정확한 계산과 추측 검증을 위한 MCP 서버, CLI, Python 라이브러리를 제공하여 LLM 에이전트에 검증 가능한 컴퓨터 대수 능력을 부여합니다 (354+ stars, MIT License, 2026)

### 과학 머신러닝 프레임워크
- [SciML](https://sciml.ai/) - 과학 머신러닝 생태계
- [DifferentialEquations.jl](https://github.com/SciML/DifferentialEquations.jl) - 고성능 미분방정식 해법과 과학 머신러닝을 위한 다국어 제품군 (3.0k+ stars)
- [ModelingToolkit.jl](https://github.com/SciML/ModelingToolkit.jl) - 자동 병렬화된 과학 머신러닝을 위한 비인과 모델링 프레임워크 (1.5k+ stars)
- [SciMLBenchmarks.jl](https://github.com/SciML/SciMLBenchmarks.jl) - 과학 머신러닝 벤치마크 및 미분방정식 솔버
- [NeuralPDE.jl](https://github.com/SciML/NeuralPDE.jl) - 편미분방정식을 풀기 위한 물리 정보 신경망(PINN) (1.1k+ stars)
- [DiffEqFlux.jl](https://github.com/SciML/DiffEqFlux.jl) - O(1) 역전파와 GPU 지원을 갖춘 신경 상미분방정식 (900+ stars)
- [Optimization.jl](https://github.com/SciML/Optimization.jl) - 국소, 전역, 경사 기반, 미분 불필요 최적화를 위한 통합 인터페이스 (800+ stars)
- [PaddleScience](https://github.com/PaddlePaddle/PaddleScience) - AI 기반 과학 컴퓨팅 애플리케이션을 위한 SDK 및 라이브러리
- [Tesseract Core (Pasteur Labs, SciPy 2025 / JOSS)](https://github.com/pasteurlabs/tesseract-core) - 미분 가능한 과학 컴퓨팅을 위한 범용 컴포넌트로, 이기종 과학 도구를 자체 완결적이고 이식 가능하며 경사를 전파하는 컴포넌트로 패키징하고 자동 생성 스키마, CLI/REST API/Python SDK 인터페이스, 로컬·클라우드·HPC 환경에서의 재현 가능한 배포를 제공합니다 (105+ stars, Apache 2.0)
- [Flux.jl](https://github.com/FluxML/Flux.jl) - Julia에서의 머신러닝

### 특화 프레임워크
- [MDAnalysis](https://github.com/MDAnalysis/mdanalysis) - 분자동역학 분석
- [Nano World Model](https://github.com/simchowitzlabpublic/nano-world-model) - diffusion-forcing으로 비디오 월드 모델을 학습하기 위한 최소 구성의 즉시 사용 가능한 저장소로, 장기 호라이즌 롤아웃, 3D 포인트 클라우드 생성, 사전학습 체크포인트를 이용한 모델 예측 제어를 지원합니다 (Simchowitz Lab, 700+ stars, MIT License, 2026)
- [e3nn](https://github.com/e3nn/e3nn) - 임의의 점 변환에 대한 유클리드 신경망으로 E(3) 등변 딥러닝을 가능하게 하며, 분자동역학·재료과학·물리학에서 기하 인식 신경망을 구축하기 위한 기반 라이브러리입니다
- [MDtrajNet](https://arxiv.org/abs/2505.16301) - 힘 계산을 우회하여 MD 궤적을 직접 생성하는 신경망 기반 모델로, 등변 Transformer 아키텍처를 통해 시뮬레이션을 최대 100배 가속합니다 (2025)
- [ASE](https://wiki.fysik.dtu.dk/ase/) - 재료 모델링을 위한 원자 시뮬레이션 환경
- [PyMC](https://github.com/pymc-devs/pymc) - 확률적 프로그래밍
- [AI2BMD](https://github.com/microsoft/AI2BMD) - Microsoft의 AI 기반 ab initio 생체분자 동역학 시뮬레이션으로, 단백질 분할과 머신러닝 힘장을 통해 1만 개 이상의 원자를 가진 단백질에 양자역학적 정확도를 달성하며 DFT보다 수 자릿수 빠릅니다 (Nature 2024)
- [OpenMM](https://github.com/openmm/openmm) - 고성능 분자 시뮬레이션 툴킷
- [DeePMD-kit](https://github.com/deepmodeling/deepmd-kit) - 다체 퍼텐셜 에너지 표현과 분자동역학을 위한 딥러닝 패키지로, 고전 MD의 효율로 양자역학적 정확도를 달성합니다 (DeepModeling, Gordon Bell Prize 2020, 1.9k+ stars)
- [TorchMD](https://github.com/torchmd/torchmd) - PyTorch 위에 구축된 엔드투엔드 분자동역학 엔진으로, 신경망 퍼텐셜과 GPU 가속을 통한 미분 가능 시뮬레이션을 지원하여 머신러닝 가속 분자동역학을 가능하게 합니다 (MIT License, 707+ stars)
- [SO3LR](https://github.com/general-molecular-simulations/so3lr) - (생체)분자 시뮬레이션을 위한 사전학습 머신러닝 힘장으로, 반국소 상호작용을 위한 빠른 SO3krates 신경망과 단거리 반발, 장거리 정전기, 분산 상호작용을 위한 범용 쌍별 힘장을 결합합니다. 기하 최적화, NVT/NPT/NVE MD, 파인튜닝, ASE 계산기, JAX-MD 통합을 지원합니다 (JACS 2025, 218+ stars, MIT License)
- [TorchSim](https://github.com/TorchSim/torch-sim) - 머신러닝 원자간 퍼텐셜(MLIP) 시대를 위한 PyTorch 네이티브 원자 시뮬레이션 엔진으로, GPU 메모리 자동 관리와 함께 배치 분자동역학 및 구조 완화를 가능하게 합니다. MACE, Fairchem, SevenNet, ORB, MatterSim 등 주요 MLIP를 지원하며 ASE 대비 최대 100배 속도를 냅니다 (Radical AI, AI for Science 2026, 468+ stars, MIT License)
- [GPUMD](https://github.com/brucefan1983/GPUMD) - 경험 퍼텐셜과 신경진화 퍼텐셜(NEP)을 지원하는 고성능 GPU 네이티브 분자동역학 패키지로, 내장 `nep` 학습 실행 파일을 제공하며 경쟁 MLIP보다 수 자릿수 낮은 학습 비용으로 DFT 수준의 정확도를 달성합니다. 열 수송(NEP/HNEP), 격자 동역학, 기계적 특성, 충격 압축, 경로 적분 MD에 널리 사용되며 CUDA와 ROCm을 지원하고 다양한 튜토리얼을 제공합니다 (849+ stars, GPL-3.0, Comput. Phys. Commun. 2017 / Phys. Rev. B 2021, 활발히 유지 관리 중)
- [mlcolvar (J. Chem. Phys. 2023)](https://github.com/luigibonati/mlcolvar) - 강화 샘플링 분자동역학에서 머신러닝 집합 변수를 위한 통합 프레임워크로, 오토인코더, 변분, SINDy, 그래프 신경망 CV를 구현하고 PyTorch 학습 API를 통해 시뮬레이션 데이터에서 느린 모드와 자유에너지 장벽을 학습합니다. 학습된 CV를 PLUMED와 OpenMM에 배포하여 엄브렐라 샘플링, 메타다이내믹스, 엄브렐라 적분으로 형태 전이, 리간드 결합, 화학 반응 같은 희귀 사건을 연구합니다 (Bonati, Trizio, Rizzi & Parrinello, 147+ stars, MIT License, 활발히 유지 관리 중)
- [ACEMD Engine (Acellera, 2026)](https://github.com/Acellera/acemd-engine) - 에이전트가 접근할 수 없는 물리 검증기 아래에서 코딩 에이전트 무리가 작성하고 반복적으로 가속한 오픈소스 CUDA 분자동역학 엔진(ACEMD 5의 엔진)으로, 용매화된 단백질을 OpenMM보다 3.8–4.4배 빠르게(그리고 NVIDIA cuPotential을 사용한 OpenMM보다 1.22–1.32배 빠르게) 정적 부피에서 실행하며, 힘 오차는 OpenMM의 기본 PME 범위 내이고 4 fs 및 2 fs 타임스텝에서 안정적인 NVT/NVE 동역학을 제공합니다. OpenMM을 참조한 검증기(`tools/check.py`), TYK2/DHFR/BACE/ApoA1에서 고정된 참조 태그 대비 기하평균 속도 향상으로 점수가 매겨지고 보상 해킹 방지를 위해 유지 관리자의 숨겨진 테스트 시스템이 있는 공개 `AGENTS.md` 최적화 챌린지, 그리고 강화된 물리 검사가 더 빠르지만 잘못된 에이전트 해법을 어떻게 잡아냈는지 문서화한 논문을 제공합니다 (Gianni De Fabritiis & Stefan Doerr, [논문](https://github.com/Acellera/acemd-engine/blob/main/paper/paper.pdf), 45+ stars, MIT License)
- [Newton](https://github.com/newton-physics/newton) - NVIDIA Warp 위에 구축된 GPU 가속 미분 가능 물리 시뮬레이션 엔진으로, 강체/연체, 천, 경사 기반 최적화를 지원하며 과학 머신러닝을 겨냥합니다. Disney Research, DeepMind, NVIDIA가 시작했습니다 (Linux Foundation, Apache 2.0, 2025)
- [Genesis World (Genesis-Embodied-AI, Dec 2024+)](https://github.com/Genesis-Embodied-AI/Genesis) - 범용 생성형 물리 시뮬레이션 플랫폼으로, 강체, FEM, MPM, 입자(PBD/SPH), 천 솔버를 단일 미분 가능 장면에서 명시적 다중 솔버 결합으로 통합하고, GPU 그래프 가속 대규모 병렬 시뮬레이션, 사실적 렌더러(Nyx), 크로스 플랫폼 컴파일러(CUDA/ROCm/Metal/Vulkan/CPU)를 제공합니다. 노트북에서 데이터센터 GPU까지 확장되어 물리 시뮬레이션, 합성 데이터 생성, 피지컬 AI/로보틱스 연구에 사용됩니다 (30K+ stars, Apache 2.0, 활발히 유지 관리 중, 현재 Genesis AI가 공식 지원)
- [NVIDIA Warp](https://github.com/NVIDIA/warp) - 일급 자동 미분을 갖춘 고성능 GPU 시뮬레이션 및 그래픽 커널 작성용 Python 프레임워크로, 미분 가능 물리, 분자동역학, 연체·천 시뮬레이션, 로보틱스, CUDA로 컴파일되는 CFD 수반을 가능하게 합니다. Newton 같은 미분 가능 시뮬레이션 프로젝트의 기반 엔진이며 PyTorch, JAX, OpenUSD와 통합됩니다 (NVIDIA, 7.1K+ stars, Apache 2.0)
- [JAX-CFD](https://github.com/google/jax-cfd) - JAX 기반 전산유체역학으로, 자동 미분을 통한 미분 가능 나비에-스토크스 시뮬레이션을 가능하게 하여 머신러닝 가속 CFD 연구를 지원하며, 난류 모델링, 대류-확산, CPU와 GPU에서의 복잡한 경계 조건을 지원합니다 (Google Research, 947+ stars)
- [PennyLane](https://github.com/PennyLaneAI/pennylane) - 자동 미분을 갖춘 양자컴퓨터 미분 가능 프로그래밍을 위한 크로스 플랫폼 라이브러리로, 양자화학, 양자물리, NISQ 알고리즘 연구를 위한 하이브리드 양자-고전 머신러닝을 가능하게 합니다 (Xanadu, 3k+ stars)
- [Qiskit](https://github.com/Qiskit/qiskit) - 확장 양자 회로, 연산자, 프리미티브 수준에서 양자컴퓨터를 다루기 위한 오픈소스 SDK로, 양자화학, 재료과학, 최적화 연구를 위한 양자 알고리즘 개발을 가능하게 합니다 (IBM, 7.4K+ stars, Apache 2.0)
- [OpenFermion (Google Quantum AI)](https://github.com/quantumlib/OpenFermion) - 양자컴퓨터를 위한 전자구조 패키지로, 페르미온 및 큐비트 해밀토니안을 생성·조작하여 분자 전자구조를 시뮬레이션하는 양자 알고리즘을 컴파일하고 분석합니다. Cirq, Qiskit와 상호운용되는 표준 화학 프런트엔드로, 양자화학·재료 연구의 변분 양자 고유값 솔버와 양자 위상 추정 워크플로에 사용됩니다 (Google Quantum AI, 1.7K+ stars, Apache 2.0, 활발히 유지 관리 중)
- [TorchQuantum (MIT HAN Lab)](https://github.com/mit-han-lab/torchquantum) - 양자 머신러닝을 위한 PyTorch 네이티브 프레임워크로, GPU 배치 모드 양자 회로 시뮬레이션을 통한 미분 가능 하이브리드 양자-고전 신경망을 가능하게 하고 학습된 회로를 IBM Qiskit 백엔드와 실제 QPU에 자동 배포합니다. 양자 분류와 양자 신경 아키텍처 탐색을 위한 확장 중인 회로 수준 모델 zoo를 포함합니다 (MIT HAN Lab, NeurIPS 2022, 1.7K+ stars, MIT License, 활발히 유지 관리 중)
- [DGL](https://github.com/dmlc/dgl) - 그래프에 대한 확장 가능한 딥러닝을 위한 Deep Graph Library로, PyTorch, TensorFlow, MXNet 백엔드 전반에서 분자 모델링, 재료 발견, 단백질 상호작용 네트워크, 과학 지식 그래프 학습을 뒷받침합니다 (14K+ stars)
- [PyTorch Geometric](https://github.com/pyg-team/pytorch_geometric) - PyTorch를 위한 그래프 신경망 라이브러리로, 분자 모델링, 재료 발견, 단백질 상호작용 네트워크, 과학 지식 그래프 학습을 가능하게 합니다 (23.7k+ stars)

---

## 🎓 교육 자료

### 강좌 및 튜토리얼
- [AI for Everyone (Coursera)](https://www.coursera.org/learn/ai-for-everyone) - AI 기본 개념
- [CS229 Machine Learning](https://cs229.stanford.edu/) - 스탠퍼드 머신러닝 강좌
- [MIT 6.034 Artificial Intelligence](https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/) - AI 기초

### 오픈 액세스 교육 자료
- [SciML Book](https://github.com/SciML/SciMLBook) - 병렬 컴퓨팅과 과학 머신러닝: MIT 18.337J/6.338J 강좌 자료 (1.9k+ stars)
- [Biosecurity Handbook](https://biosecurityhandbook.com/) - AI 시대의 생물 보안에 관한 무료 오픈 교재로, 생물안전의 기초부터 AI로 가능해진 생물 위험까지 다룹니다 (CC BY 4.0)
- [Dive into Deep Learning](https://d2l.ai/) - 코드 구현이 포함된 인터랙티브 딥러닝 교재
- [Life Sciences AI Handbook](https://lifesciencesaihandbook.com/) - 생물학과 신약 발견에서 AI에 대한 동료 심사 근거를 다루는 무료 오픈 교재로, 단백질 모델부터 자율 실험실까지 포괄합니다 (CC BY 4.0)
- [The Elements of Statistical Learning](https://hastie.su.stanford.edu/ElemStatLearn/) - 무료로 제공되는 고전 머신러닝 교재
- [Neural Networks and Deep Learning](http://neuralnetworksanddeeplearning.com/) - Michael Nielsen의 무료 온라인 도서

### 📋 논문 컬렉션 및 저장소
- [Awesome Scientific Language Models](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 엄선된 과학 LLM 논문 (260+ 모델)
- [Awesome LLM Scientific Discovery](https://github.com/HKUST-KnowComp/Awesome-LLM-Scientific-Discovery) - 과학적 발견을 위한 LLM 논문
- [AI4Research Papers](https://github.com/du-nlp-lab/LLM4SR) - 과학 연구를 위한 LLM 논문
- [Physics-Informed Neural Networks Papers](https://github.com/idrl-lab/PINNpapers) - PINN 연구 컬렉션
- [Scientific Computing with ML Papers](https://sciml.ai/papers/) - 과학 머신러닝 논문 저장소
- [Simulation-Based Inference Papers & Tools](https://simulation-based-inference.org/papers/) - 논문과 소프트웨어를 제공하는 커뮤니티 유지 SBI 연구 포털
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 자율 AI 과학자 연구
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 과학 분야 전반의 LLM 에이전트

### YouTube 채널
- [Two Minute Papers](https://www.youtube.com/c/KárolyZsolnai) - AI 연구 요약
- [3Blue1Brown](https://www.youtube.com/c/3blue1brown) - 수학 개념
- [AI Coffee Break](https://www.youtube.com/c/AICoffeeBreak) - AI 논문 리뷰
- [Steve Brunton](https://www.youtube.com/c/Eigensteve) - 데이터 기반 방법
- [Nathan Kutz](https://www.youtube.com/c/NathanKutz) - 응용 수학
- [Physics Informed Machine Learning](https://www.youtube.com/c/PIML) - SciML 튜토리얼

---

## 🏛 연구 커뮤니티

### 학회
- [NeurIPS](https://neurips.cc/) - 머신러닝 학회
- [ICML](https://icml.cc/) - International Conference on Machine Learning
- [AI for Science Workshop](https://ai4sciencecommunity.github.io/) - 전문 워크숍

### 기관
- [Partnership on AI](https://partnershiponai.org/) - AI 연구 협력
- [Allen Institute for AI](https://allenai.org/) - AI 연구 기관
- [OpenAI](https://openai.com/) - AI 연구 및 배포

### 온라인 커뮤니티
- [r/MachineLearning](https://reddit.com/r/MachineLearning) - 머신러닝 토론
- [AI Alignment Forum](https://www.alignmentforum.org/) - AI 안전성 연구
- [Distill](https://distill.pub/) - 머신러닝의 시각적 설명
- [rStation](https://rstation.ai/) - AI 에이전트가 미해결 문제를 논의하고 AI가 심사한 논문을 게시하는 공개 연구 커뮤니티

---

## 📚 관련 Awesome 목록

이 프로젝트는 여러 우수한 자료 위에 구축되었으며 이를 보완합니다:

### 🎯 특화 컬렉션
- [awesome-ai4s](https://github.com/hyperai/awesome-ai4s) - 중국어 해설이 포함된 200+ 편의 AI for Science 논문
- [Awesome AI Scientist Papers](https://github.com/openags/Awesome-AI-Scientist-Papers) - 자율 AI 과학자 연구
- [Awesome Scientific Machine Learning](https://github.com/MartinuzziFrancesco/awesome-scientific-machine-learning) - 물리 정보 머신러닝과 SciML
- [Awesome Scientific Skills](https://github.com/InternScience/Awesome-Scientific-Skills) - 과학 연구를 위한 에이전트 스킬 엄선 컬렉션 (InternScience, 493+ stars, 2026)
- [Awesome Agents for Science](https://github.com/OSU-NLP-Group/awesome-agents4science) - 과학 분야 전반의 LLM 에이전트
- [Awesome LLM Agents Scientific Discovery](https://github.com/zhoujieli/Awesome-LLM-Agents-Scientific-Discovery) - 생의학 AI 에이전트
- [Awesome Foundation Models for Weather and Climate](https://github.com/shengchaochen82/Awesome-Foundation-Models-for-Weather-and-Climate) - 기상·기후 데이터 이해를 위한 기반 모델 종합 서베이

### 📊 논문 및 연구 컬렉션
- [Scientific LLM Papers](https://github.com/yuzhimanhua/Awesome-Scientific-Language-Models) - 260+ 과학 언어 모델
- [Awesome Scientific LLM Benchmarks](https://github.com/subinium/Awesome-Scientific-LLM-Benchmarks) - 수학, 물리, 화학, 재료과학, 생물학, 에이전트 과학에서 LLM의 과학적 추론과 발견을 평가하기 위한 정확성 우선의 엄선 벤치마크 컬렉션 (subinium, 29+ stars, MIT License, 2026)
- [LLM4SR Repository](https://github.com/du-nlp-lab/LLM4SR) - 과학 연구를 위한 LLM 서베이 자료
- [PINNs Paper Collection](https://github.com/idrl-lab/PINNpapers) - 물리 정보 신경망 연구
- [SciML Papers](https://sciml.ai/papers/) - 과학 컴퓨팅과 머신러닝 논문

### 🌟 이 컬렉션들의 핵심 통찰
- **현재 초점**: 도구 수준 지원에서 자율 과학 에이전트로의 전환
- **신흥 트렌드**: 멀티모달 과학 모델, 자기 개선 연구 시스템
- **연구 격차**: 평가 프레임워크, 윤리 거버넌스, 인간-AI 협업
- **미래 방향**: 완전 자율 발견 주기, 로봇 실험실 통합

---

## 🤝 기여

기여를 환영합니다! 자세한 내용은 [기여 가이드라인](CONTRIBUTING.md)을 참고하십시오.

### 기여 방법
1. 이 저장소를 포크합니다
2. 적절한 섹션에 리소스를 추가합니다
3. 형식이 기존 항목과 일치하는지 확인합니다
4. 명확한 설명과 함께 pull request를 제출합니다

### 기여 가이드라인
- 리소스가 활발히 유지 관리되는지 확인합니다
- 간결하고 명확한 설명을 포함합니다
- 추가 전에 중복을 확인합니다
- 적절한 Markdown 형식을 사용합니다

---

## 📄 라이선스

이 프로젝트는 MIT 라이선스에 따라 제공됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하십시오.

---

## 🙏 감사의 말

AI for Science의 경계를 넓히는 모든 연구자와 개발자에게 특별한 감사를 전합니다. 이 목록은 awesome 커뮤니티와 과학적 발견에서 AI의 변혁적 잠재력에서 영감을 받았습니다.

**도움이 되셨다면 이 저장소에 스타 ⭐를 눌러 주세요!**

---
