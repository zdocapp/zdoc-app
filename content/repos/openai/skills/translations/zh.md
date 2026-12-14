> [!IMPORTANT]
> **此仓库已弃用。** 如需获取最新的 Codex 技能与插件示例，请使用 [OpenAI Plugins 仓库](https://github.com/openai/plugins)。如果你想向 Codex 添加自定义技能，请参考 [构建插件](https://developers.openai.com/codex/plugins/build) 指南，其中包含创建纯技能插件的说明。

# Agent Skills

Agent Skills 是包含指令、脚本和资源的文件夹，AI 智能体可以发现并使用它们来执行特定任务。一次编写，随处使用。

Codex 使用技能来封装团队和个人可复用的能力，以便以可重复的方式完成特定任务。本仓库收录了可供 Codex 使用和分发的技能目录。

了解更多：
- [在 Codex 中使用技能](https://developers.openai.com/codex/skills)
- [在 Codex 中创建自定义技能](https://developers.openai.com/codex/skills/create-skill)
- [Agent Skills 开放标准](https://agentskills.io)

## 安装技能

[`.system`](skills/.system/) 中的技能会在最新版本的 Codex 中自动安装。

如需安装 [精选](skills/.curated/) 或 [实验性](skills/.experimental/) 技能，可以在 Codex 中使用 `$skill-installer`。

精选技能可以直接按名称安装（默认路径为 `skills/.curated`）：

```
$skill-installer gh-address-comments
```

对于实验性技能，需要指定技能所在目录。例如：

```
$skill-installer install the create-plan skill from the .experimental folder
```

或者直接提供 GitHub 目录链接：

```
$skill-installer install https://github.com/openai/skills/tree/main/skills/.experimental/create-plan
```

安装技能后，请重启 Codex 以加载新技能。

## 许可证

各个技能的许可证信息可直接在其对应目录下的 `LICENSE.txt` 文件中查看。
