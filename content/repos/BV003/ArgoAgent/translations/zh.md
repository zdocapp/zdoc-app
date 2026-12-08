# ArgoAgent

<div align="center">
  <img src="./pics/logo.png" alt="Logo" width="200">
  <h1 align="center">ArgoAgent</h1>
  <h2 align="center">一艘并非木造、而是驶向探索之船</h2>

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


### 🚀 简介
ArgoAgent 旨在不依赖任何重型框架的前提下，实现一个基础的智能 Agent。
其目标是展示 Agent 的核心能力——接收任务、调用工具、进行推理并生成输出——同时保持系统轻量且易于理解。


### ✨ 特性
- 自定义工具 — 轻松添加或定义你自己的工具，供 Agent 调用交互。
- RAG 增强 — 集成检索增强生成（RAG），借助外部知识提升 Agent 的推理能力。
- 上下文日志 — 详细记录 Agent 的交互过程与上下文，便于调试与分析。
- 工作流支持 — 定义多步骤任务并编排复杂的工作流。
- 多模型兼容 — 支持不同的大语言模型，使 Agent 能够灵活应对各类场景。


### 📂 项目结构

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

### ⚡ 快速开始
克隆仓库
```
git clone https://github.com/BV003/ArgoAgent.git
cd ArgoAgent
```
创建并激活虚拟环境。推荐使用 conda 管理依赖。
```
conda create -n argo python=3.10 -y
conda activate argo
```
安装依赖
```
pip install -r requirements.txt
pip install -e .
```
在项目根目录创建 `.env` 文件并填入你的 API Key（如 OpenAI 或其他 LLM 提供商）。只要在 `/llm` 下实现对应的类，也可以使用其他模型。
```
OPENAI_API_KEY=your_api_key_here  //openai
ARK_API_KEY=your_api_key_here //doubao
```



### 🧪 示例演示
#### test_log
运行代码
```
python examples/test_log.py
```
运行结果如下
```
**打印对话历史**
 User: 你好
 Assistant: 你好，有什么可以帮你？
 User: 帮我写一个测试脚本
 Assistant: 好的，已经写好啦！
=====================
```
#### test_rag
运行代码
```
python examples/test_rag.py
```
运行结果如下
```
--- Query ---
Which city, known for its art and the Eiffel Tower, serves as the capital of France?

--- Retrieved Documents ---
1. Paris, located on the River Seine, is the largest city and cultural hub of France.
2. Python is widely used for web development, data analysis, and AI research.
```
#### test_tool
运行代码
```
python examples/test_tool.py
```
运行结果如下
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
运行代码
```
python examples/test_workflow.py
```
运行结果如下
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
运行代码
```
python examples/comprehensive_demo.py
```
运行结果如下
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

### 🤝 参与贡献

欢迎任何形式的贡献！包括但不限于：

- Bug 修复
- 新功能开发
- 文档完善
- 多语言翻译

请遵循以下步骤：  
- 先查看现有 Issues  
- 重大改动请先开 Issue 讨论  
- 提交 PR 时请附上清晰的说明  



### 🔥 致初学者

**这是一个独立的教育项目，专为学习与实践而设计。**

如果你刚开始接触开源：
- 不用担心！本项目对新手非常友好 
- 你可以从小处着手（更新 README、补充注释、修复小 Bug） 
- 你可以基于本项目继续拓展、定制，甚至将其用于课程作业或个人练习项目。🤪


### 🎉 开源协议
本项目基于 MIT 协议开源 —— 详情请参阅 [LICENSE](LICENSE) 文件。

### 🙏 致谢
本项目参考并受益于以下优秀项目与资料：
- [mcp-agent](https://github.com/lastmile-ai/mcp-agent) 
- [OpenHands](https://github.com/All-Hands-AI/OpenHands) 
- [llm-mcp-rag](https://github.com/KelvinQiu802/llm-mcp-rag)
- [Building effective agents by Anthropic](https://www.anthropic.com/engineering/building-effective-agents)
- [A video about Prompt, Agent, MCP](https://www.bilibili.com/video/BV1aeLqzUE6L/?spm_id_from=333.788.recommend_more_video.0&vd_source=6710a28cdc7d2834e160d5fb90681095)
- [MCP SDK(python)](https://github.com/modelcontextprotocol/python-sdk?tab=readme-ov-file#fastmcp-properties)