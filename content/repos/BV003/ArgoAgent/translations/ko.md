# ArgoAgent

<div align="center">
  <img src="./pics/logo.png" alt="Logo" width="200">
  <h1 align="center">ArgoAgent</h1>
  <h2 align="center">나무가 아닌 발견으로 만든 배</h2>

</div>

<div align="center">
<!-- Keep these links. Translations will automatically update with the README. -->

[Deutsch](https://zdoc.app/de/BV003/ArgoAgent) | 
[English](https://zdoc.app/en/BV003/ArgoAgent) | 
[Español](https://zdoc.app/es/BV003/ArgoAgent) | 
[français](https://zdoc.app/fr/BV003/ArgoAgent) | 
[日本語](https://zdoc.app/ja/BV003/ArgoAgent) | 
[한국어](https://zdoc.app/ko/BV003/ArgoAgent) | 
[Português](https://zdoc.app/pt/BV003/ArgoAgent) | 
[Русский](https://zdoc.app/ru/BV003/ArgoAgent) | 
[中文](https://zdoc.app/zh/BV003/ArgoAgent)

</div>


### 🚀 소개
ArgoAgent는 무거운 프레임워크에 의존하지 않고 기본적인 지능형 에이전트를 구현하기 위해 설계되었습니다.
시스템을 가볍고 이해하기 쉽게 유지하면서 작업 수신, 도구 접근, 추론, 결과 생성이라는 에이전트의 핵심 기능을 보여주는 것이 목표입니다.


### ✨ 주요 기능
- 사용자 정의 도구 — 에이전트가 상호작용할 나만의 도구를 손쉽게 추가하거나 정의할 수 있습니다.
- RAG 강화 — 검색 증강 생성(RAG)을 통합해 외부 지식으로 에이전트의 추론 성능을 높입니다.
- 컨텍스트 로깅 — 디버깅 및 분석을 위해 에이전트 상호작용과 컨텍스트의 상세 로그를 기록합니다.
- 워크플로우 지원 — 다단계 작업을 정의하고 복잡한 워크플로우를 오케스트레이션합니다.
- 멀티 모델 호환성 — 다양한 언어 모델을 지원하여 여러 활용 사례에 유연하게 대응합니다.


### 📂 프로젝트 구조

```
.
├── LICENSE
├── README.md
├── examples
│   ├── comprehensive_demo.py
│   ├── test_log.py
│   ├── test_rag.py
│   ├── test_tool.py
│   └── test_workflow.py
├── logs
├── pics
│   └── logo.png
├── pyproject.toml
├── requirements.txt
├── src
│   ├── argoagent
│   │   ├── agent
│   │   │   └── agent.py
│   │   ├── context
│   │   │   └── log_context.py
│   │   ├── llm
│   │   │   ├── base_llm.py
│   │   │   ├── doubao_llm.py
│   │   │   └── openai_llm.py
│   │   ├── rag
│   │   │   ├── embedding_retriever.py
│   │   │   └── vector_store.py
│   │   ├── tools
│   │   │   ├── base.py
│   │   │   ├── calculator.py
│   │   │   ├── echo.py
│   │   │   ├── fetch.py
│   │   │   └── tool_registry.py
│   │   ├── utils
│   │   │   └── html_parser.py
│   │   └── workflows
│   │       ├── base.py
│   │       ├── human_in_loop.py
│   │       ├── loop.py
│   │       ├── parallel.py
│   │       ├── router.py
│   │       └── single_step.py
```

```mermaid
classDiagram
    class Workflow {
        agent
        run()
    }

    class Agent {
        name
        llm
        tool_registry
        log_context
        retrieved_context

        run_single_step()
        parse_llm_response()
        run_loop()
    }

    class BaseLLM {
        api_key
        generate()
    }

    class LogContext {
        history
        add_message()
        get_history()
        print_history()
        save_to_file()
    }


    class ToolRegistry {
        tools
        get()
        list_tools()
    }

    class Tool {
        name
        description
        parameters
        run()
    }

    class EmbeddingRetriever {
        model
        vector_store
        embed_document()
        embed_query()
        _embed()
        retrieve()
    }

    class VectorStore {
        vector_store
        add_embedding()
        search()
    }

    class VectorStoreRetriever {
        embedding
        document
    }

    Workflow --> Agent
    Agent --> BaseLLM
    Agent --> LogContext
    Agent --> ToolRegistry
    Agent --> EmbeddingRetriever
    ToolRegistry --> Tool
    EmbeddingRetriever --> VectorStore
    VectorStore --> VectorStoreRetriever
  ```

### ⚡ 빠른 시작
저장소 클론
```
git clone https://github.com/BV003/ArgoAgent.git
cd ArgoAgent
```
가상 환경 생성 및 활성화. 의존성 관리를 위해 conda 사용을 권장합니다.
```
conda create -n argo python=3.10 -y
conda activate argo
```
의존성 설치
```
pip install -r requirements.txt
pip install -e .
```
프로젝트 루트 디렉터리에 `.env` 파일을 생성하고 API 키(예: OpenAI 또는 기타 LLM 제공업체)를 추가하세요. `/llm` 아래에 해당 클래스를 구현하면 다른 모델도 사용할 수 있습니다.
```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```



### 🧪 데모
#### test_log
코드 실행
```
python examples/test_log.py
```
실행 결과
```
**打印对话历史**
 User: 你好
 Assistant: 你好，有什么可以帮你？
 User: 帮我写一个测试脚本
 Assistant: 好的，已经写好啦！
=====================
```
#### test_rag
코드 실행
```
python examples/test_rag.py
```
실행 결과
```
--- Query ---
Which city, known for its art and the Eiffel Tower, serves as the capital of France?

--- Retrieved Documents ---
1. Paris, located on the River Seine, is the largest city and cultural hub of France.
2. Python is widely used for web development, data analysis, and AI research.
```
#### test_tool
코드 실행
```
python examples/test_tool.py
```
실행 결과
```
Available tools: [{'name': 'echo', 'description': 'Echo input text', 'parameters': {'text': '需要输出的文本内容（必填，字符串类型）'}}, {'name': 'fetch', 'description': 'Fetch content from a URL', 'parameters': {'url': '需要抓取的网页地址（必填，字符串类型，必须包含http/https协议）', 'max_length': '返回内容的最大长度（可选，整数类型，默认值为1000，超出部分会被截断）'}}, {'name': 'calculator', 'description': '执行数学计算，支持加减乘除、幂运算、三角函数等表达式', 'parameters': {'expression': "字符串，需要计算的数学表达式，例如 '123*456'、'sin(30°)'、'sqrt(16)'"}}]
[Calculator] Result: 56088
[Calculator] Result: 0.5
[Calculator] Result: 18
[Echo] Result: EchoTool: Hello MCP
[Fetch] Result: <!DOCTYPE html>
<!--STATUS OK--><html> <head><meta http-equiv=content-type content=text/html;charset=utf-8><meta http-equiv=X-UA-Compatible content=IE=Edge><meta content=always name=referrer><link re ...

--- Context History ---

**打印对话历史**
=====================
```
#### test_workflow
코드 실행
```
python examples/test_workflow.py
```
실행 결과
```
Available tools: [{'name': 'echo', 'description': 'Echo input text', 'parameters': {'text': '需要输出的文本内容（必填，字符串类型）'}}, {'name': 'fetch', 'description': 'Fetch content from a URL', 'parameters': {'url': '需要抓取的网页地址（必填，字符串类型，必须包含http/https协议）', 'max_length': '返回内容的最大长度（可选，整数类型，默认值为1000，超出部分会被截断）'}}]

[LoopWorkflow] Result: 任务已完成，无需进一步操作。
当前结果：EchoTool: 123乘以456的结果是56088
是否继续？(y/n) y

[HumanInLoopWorkflow] Result: 任务已完成，无需进一步操作。

[ParallelWorkflow] Results: ['Result of task1', 'Result of task2']

[RouterWorkflow] say_hello: Hello MCP
[RouterWorkflow] say_bye: Bye MCP
```
#### comprehensive_demo
코드 실행
```
python examples/comprehensive_demo.py
```
실행 결과
```
Available tools: [{'name': 'echo', 'description': 'Echo input text', 'parameters': {'text': '需要输出的文本内容（必填，字符串类型）'}}, {'name': 'fetch', 'description': 'Fetch content from a URL', 'parameters': {'url': '需要抓取的网页地址（必填，字符串类型，必须包含http/https协议）', 'max_length': '返回内容的最大长度（可选，整数类型，默认值为1000，超出部分会被截断）'}}]

[示例 1] Agent result: EchoTool: 请用 echo 工具输出一句话

[示例 2] Agent result: <!DOCTYPE html>
<!--STATUS OK--><html> <head><meta http-equiv=content-type content=text/html;charset=utf-8><meta http-equiv=X-UA-Compatible content=IE=Edge><meta content=always name=referrer><link rel=stylesheet type=text/css href=https://ss1.bdstatic.com/5eN1bjq8AAUYm2zgoY3K/r/www/cache/bdorz/baidu.min.css><title>百度一下，你就知道</title></head> <body link=#0000cc> <div id=wrapper> <div id=head> <div class=head_wrapper> <div class=s_form> <div class=s_form_wrapper> <div id=lg> <img hidefocus=true src=//www.baidu.com/img/bd_logo1.png width=270 height=129> </div> <form id=form name=f action=//www.baidu.com/s class=fm> <input type=hidden name=bdorz_come value=1> <input type=hidden name=ie value=utf-8> <input type=hidden name=f value=8> <input type=hidden name=rsv_bp value=1> <input type=hidden name=rsv_idx value=1> <input type=hidden name=tn value=baidu><span class="bg s_ipt_wr"><input id=kw name=wd class=s_ipt value maxlength=255 autocomplete=off autofocus=autofocus></span><span class="bg s_bt...

[示例 3] Agent result: 任务已完成，无需进一步操作。

--- Context History ---
user: 请用 echo 工具输出一句话
llm: {"action": "call_tool", "name": "echo", "parameters": {"text": "请用 echo 工具输出一句话"}}
tool: 工具 echo 返回：EchoTool: 请用 echo 工具输出一句话
user: 帮我抓取 https://www.baidu.com 的内容
llm: {"action": "call_tool", "name": "fetch", "parameters": {"url": "https://www.baidu.com"}}
tool: 工具 fetch 返回：<!DOCTYPE html>
<!--STATUS OK--><html> <head><meta http-equiv=content-type content=text/html;charset=utf-8><meta http-equiv=X-UA-Compatible content=IE=Edge><meta content=always name=referrer><link rel=stylesheet type=text/css href=https://ss1.bdstatic.com/5eN1bjq8AAUYm2zgoY3K/r/www/cache/bdorz/baidu.min.css><title>百度一下，你就知道</title></head> <body link=#0000cc> <div id=wrapper> <div id=head> <div class=head_wrapper> <div class=s_form> <div class=s_form_wrapper> <div id=lg> <img hidefocus=true src=//www.baidu.com/img/bd_logo1.png width=270 height=129> </div> <form id=form name=f action=//www.baidu.com/s class=fm> <input type=hidden name=bdorz_come value=1> <input type=hidden name=ie value=utf-8> <input type=hidden name=f value=8> <input type=hidden name=rsv_bp value=1> <input type=hidden name=rsv_idx value=1> <input type=hidden name=tn value=baidu><span class="bg s_ipt_wr"><input id=kw name=wd class=s_ipt value maxlength=255 autocomplete=off autofocus=autofocus></span><span class="bg s_bt...
user: 请使用 echo 工具和 fetch 工具，最后用 echo 工具输出百度首页的标题关键词
llm: {"action": "call_tool", "name": "fetch", "parameters": {"url": "https://www.baidu.com"}}
tool: 工具 fetch 返回：<!DOCTYPE html>
<!--STATUS OK--><html> <head><meta http-equiv=content-type content=text/html;charset=utf-8><meta http-equiv=X-UA-Compatible content=IE=Edge><meta content=always name=referrer><link rel=stylesheet type=text/css href=https://ss1.bdstatic.com/5eN1bjq8AAUYm2zgoY3K/r/www/cache/bdorz/baidu.min.css><title>百度一下，你就知道</title></head> <body link=#0000cc> <div id=wrapper> <div id=head> <div class=head_wrapper> <div class=s_form> <div class=s_form_wrapper> <div id=lg> <img hidefocus=true src=//www.baidu.com/img/bd_logo1.png width=270 height=129> </div> <form id=form name=f action=//www.baidu.com/s class=fm> <input type=hidden name=bdorz_come value=1> <input type=hidden name=ie value=utf-8> <input type=hidden name=f value=8> <input type=hidden name=rsv_bp value=1> <input type=hidden name=rsv_idx value=1> <input type=hidden name=tn value=baidu><span class="bg s_ipt_wr"><input id=kw name=wd class=s_ipt value maxlength=255 autocomplete=off autofocus=autofocus></span><span class="bg s_bt...
user: 基于上一步结果，继续处理：<!DOCTYPE html>
<!--STATUS OK--><html> <head><meta http-equiv=content-type content=text/html;charset=utf-8><meta http-equiv=X-UA-Compatible content=IE=Edge><meta content=always name=referrer><link rel=stylesheet type=text/css href=https://ss1.bdstatic.com/5eN1bjq8AAUYm2zgoY3K/r/www/cache/bdorz/baidu.min.css><title>百度一下，你就知道</title></head> <body link=#0000cc> <div id=wrapper> <div id=head> <div class=head_wrapper> <div class=s_form> <div class=s_form_wrapper> <div id=lg> <img hidefocus=true src=//www.baidu.com/img/bd_logo1.png width=270 height=129> </div> <form id=form name=f action=//www.baidu.com/s class=fm> <input type=hidden name=bdorz_come value=1> <input type=hidden name=ie value=utf-8> <input type=hidden name=f value=8> <input type=hidden name=rsv_bp value=1> <input type=hidden name=rsv_idx value=1> <input type=hidden name=tn value=baidu><span class="bg s_ipt_wr"><input id=kw name=wd class=s_ipt value maxlength=255 autocomplete=off autofocus=autofocus></span><span class="bg s_bt...
llm: {"action": "call_tool", "name": "echo", "parameters": {"text": "百度一下，你就知道"}}
任务已完成，无需进一步操作。
tool: 工具 echo 返回：EchoTool: 百度一下,你就知道
user: 基于上一步结果，继续处理：EchoTool: 百度一下,你就知道
llm: 任务已完成，无需进一步操作。
llm: 任务已完成，无需进一步操作。
```

### 🤝 기여하기

기여를 환영합니다! 예:

- 버그 수정
- 새로운 기능
- 문서 개선
- 번역

안내:  
- 먼저 기존 이슈를 확인해 주세요  
- 큰 변경 사항은 이슈를 열어 논의해 주세요  
- 명확한 설명과 함께 PR을 제출해 주세요  



### 🔥 입문자를 위한 안내

**이 프로젝트는 학습과 실습을 위해 설계된 독립적인 교육용 프로젝트입니다.**

오픈소스가 처음이라도:
- 걱정하지 마세요! 이 프로젝트는 입문자가 쉽게 접근할 수 있도록 구성되어 있습니다 
- 작은 작업부터 시작할 수 있습니다(README 업데이트, 주석 추가, 작은 버그 수정 등) 
- 이 프로젝트를 기반으로 확장하거나 커스터마이징하고, 수업 과제나 개인 연습 프로젝트로도 활용할 수 있습니다.🤪


### 🎉 라이선스
이 프로젝트는 MIT 라이선스를 따릅니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참고하세요.

### 🙏 감사의 말
이 프로젝트는 다음 프로젝트들에서 영감을 받아 구축되었습니다:
- [mcp-agent](https://github.com/lastmile-ai/mcp-agent) 
- [OpenHands](https://github.com/All-Hands-AI/OpenHands) 
- [llm-mcp-rag](https://github.com/KelvinQiu802/llm-mcp-rag)
- [Building effective agents by Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- [A video about Prompt, Agent, MCP](https://www.bilibili.com/video/BV1aeLqzUE6L/?spm_id_from=333.788.recommend_more_video.0&vd_source=6710a28cdc7d2834e160d5fb90681095)
- [MCP SDK(python)](https://github.com/modelcontextprotocol/python-sdk?tab=readme-ov-file#fastmcp-properties)