# Blackbird

<figure><img src="./docs/.gitbook/assets/ai-demo.png" alt=""><figcaption></figcaption></figure>

> Blackbird 是一款强大的 OSINT 工具，将覆盖超过 600 个平台的快速用户名与邮箱检索与免费的 AI 人物画像分析融为一体。依托 WhatsMyName 等社区驱动项目，它在保证低误报率的同时提供高质量的检索结果，并支持智能过滤、精美的 PDF/CSV 导出以及全自动分析 —— 全部通过单一命令行即可完成。
<br>

[![SherlockEyeCover](./docs/.gitbook/assets/sherlockeye_cover.jpg)](https://cutt.ly/frtVNzQQ)

### 安装配置

**克隆仓库**

```bash
git clone https://github.com/p1ngul1n0/blackbird
cd blackbird
```

**安装依赖**

```bash
pip install -r requirements.txt
```

### OTinstaller（Linux）

你也可以通过第三方安装器 [OTinstaller](https://github.com/OSINTVerseHQ/OTinstaller) 安装 Blackbird。安装相关问题请提交至[其 Issue 跟踪器](https://github.com/OSINTVerseHQ/OTinstaller/issues)。

```
pipx install otinstaller
otinstaller init
otinstaller install blackbird
otinstaller run blackbird -- --username johndoe
```

使用 OTinstaller 时，请将下方示例中的 `python blackbird.py <options>` 替换为 `otinstaller run blackbird -- <options>`。

### 使用方法

**按用户名搜索**

```bash
python blackbird.py --username johndoe
```

**按邮箱搜索**

```bash
python blackbird.py --email johndoe@example.com 
```

**将结果导出为 PDF**

```bash
python blackbird.py --email  --pdf
```

##  ✨ AI（免费）
Blackbird 内置 AI 分析引擎，能够分析用户名或邮箱命中的站点并生成目标的行为与技术特征画像 —— 帮你事半功倍地掌握更多线索。

- 不共享任何敏感数据 —— 仅发送命中的站点名称

- 完全免费使用，设有合理的每日额度

- AI 分析结果也会一并包含在 PDF 导出中（```--pdf```）
#### 生成 API 密钥：
```bash
python blackbird.py --setup-ai
```
#### 使用方法
```bash
python blackbird.py --username johndoe --ai
```

## 更多信息
如需了解项目详情，请访问<a href="https://p1ngul1n0.gitbook.io/blackbird/">官方文档</a>

### 项目开发者

[Lucas Antoniaci](https://www.linkedin.com/in/lucas-antoniaci/)

### WhatsMyName

Blackbird 已全面集成 [WhatsMyName](https://github.com/WebBreacher/WhatsMyName) 项目，覆盖 600+ 个站点，实现精准的反向用户名检索。

### 赞助商

[![DigitalOcean Referral Badge](https://web-platforms.sfo2.cdn.digitaloceanspaces.com/WWW/Badge%203.svg)](https://www.digitalocean.com/?refcode=eae02be1dd10&utm_campaign=Referral_Invite&utm_medium=Referral_Program&utm_source=badge)

### 免责声明

```
This or previous program is for Educational purpose ONLY. Do not use it without permission. 
The usual disclaimer applies, especially the fact that me (P1ngul1n0) is not liable for any 
damages caused by direct or indirect use of the information or functionality provided by these 
programs. The author or any Internet provider bears NO responsibility for content or misuse 
of these programs or any derivatives thereof. By using these programs you accept the fact 
that any damage (dataloss, system crash, system compromise, etc.) caused by the use of these 
programs is not P1ngul1n0's responsibility.
```
