![横幅图片](https://raw.githubusercontent.com/n8n-io/n8n/master/assets/readme-banner.jpg)

# n8n – AI 智能体与工作流自动化平台

用于构建和部署 AI 智能体与工作流的公平代码（fair-code）平台。将可视化画布与自定义代码相结合，支持自托管或在[云端](https://app.n8n.cloud/login)运行，并连接 1500+ 集成服务。从原型到生产环境，值得信赖地承担真实工作的 AI 自动化平台。

![n8n.io - 截图](https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-screenshot-readme.png)

## 核心能力

- **AI 原生自动化平台**：使用你自己的数据、模型和工具构建并运行 AI 工作流及多步智能体
- **模型灵活，无厂商锁定**：连接 OpenAI、Anthropic、Google 或开源模型，无需更改架构即可随时切换提供商
- **从原型到生产**：设计包含逻辑分支、工具调用、人工审批和完整可观测性的多步 AI 工作流
- **按需编写代码**：将可视化构建与 JavaScript、Python 和 npm 包相结合，实现高级 AI 工作流
- **企业级 AI 就绪**：支持自托管或安全部署，具备基于角色的访问控制、审计日志以及敏感数据支持
- **充分利用现有生态**：1500+ 集成和 9,000+ 工作流[模板](https://n8n.io/workflows)，将 AI 与你现有的系统连接起来

## 快速开始

使用我们的安装脚本立即体验 n8n（需要 [Docker](https://www.docker.com/)）：

```sh
curl -fsSL https://get.n8n.io | sh
```

或者使用 [Docker](https://docs.n8n.io/hosting/installation/docker/) 手动部署：

```
docker volume create n8n_data
docker run -it --rm --name n8n -p 5678:5678 -v n8n_data:/home/node/.n8n docker.n8n.io/n8nio/n8n
```

访问编辑器：http://localhost:5678

## 资源

- 📚 [文档](https://docs.n8n.io)
- 🔧 [1500+ 集成](https://n8n.io/integrations)
- 💡 [示例工作流](https://n8n.io/workflows)
- 🤖 [AI 与 LangChain 指南](https://docs.n8n.io/advanced-ai/)
- 👥 [社区论坛](https://community.n8n.io)
- 📖 [社区教程](https://community.n8n.io/c/tutorials/28)

## 支持

需要帮助？我们的社区论坛是获取支持以及与其他用户交流的好去处：[community.n8n.io](https://community.n8n.io)

## 许可证

n8n 采用[公平代码（fair-code）](https://faircode.io)模式，依据 [Sustainable Use License](https://github.com/n8n-io/n8n/blob/master/LICENSE.md) 和 [n8n Enterprise License](https://github.com/n8n-io/n8n/blob/master/LICENSE_EE.md) 分发。

- **源代码可用**：源代码始终可见
- **可自托管**：可在任意位置部署
- **可扩展**：可添加自定义节点与功能

如需更多功能和支持，可获取[企业许可证（Enterprise Licenses）](mailto:license@n8n.io)。

关于许可模式的更多信息，请参阅[文档](https://docs.n8n.io/n8n-community-license/)。

## 参与贡献

发现了 bug 🐛 或有新功能想法 ✨？请查看我们的[贡献指南](https://github.com/n8n-io/n8n/blob/master/CONTRIBUTING.md)，了解环境搭建指南与最佳实践。

## 加入团队

想要共同塑造自动化的未来？查看我们的[招聘职位](https://n8n.io/careers)，加入我们的团队！

## n8n 是什么意思？

**简短回答：** 它的意思是“nodemation”，发音为 n-eight-n。

**详细回答：** “我经常被问到这个问题（比我预想的要频繁得多），所以我决定最好在这里回答一下。在为项目寻找一个好名字以及可用的域名时，我很快意识到所有我能想到的好名字都已经被占用了。所以，最后我选择了 nodemation。‘node-’ 取自它使用了 Node-View 以及它基于 Node.js，而 ‘-mation’ 则取自 ‘automation’（自动化），这也是本项目旨在提供的帮助。不过，我不喜欢这个名字这么长，也无法想象每次在 CLI 中都要输入这么长的名字。于是最终我定下了 ‘n8n’。” - **Jan Oberhauser，n8n.io 创始人兼 CEO**
