#  <p align="center"> Apollo </p>

<p align="center"> 一只通过完成每日谜题或连续打卡来喂养的电子宠物，并提供更好的网页管理体验。为 Wordle、Connections 或 Krillion 等打卡项目添加链接和刷新时间，标记完成，让 Apollo 保持开心。 </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="网站"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="最近提交"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="GitHub 星标"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="GitHub 复刻"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="许可证"> 
</a>
</div>
<div align="center">
<a href="https://zdoc.app/de/Malaikalolz/Apollo">Deutsch</a> | 
  <a href="https://zdoc.app/es/Malaikalolz/Apollo">Español</a> | 
  <a href="https://zdoc.app/fr/Malaikalolz/Apollo">Français</a> | 
  <a href="https://zdoc.app/ja/Malaikalolz/Apollo">日本語</a> | 
  <a href="https://zdoc.app/ko/Malaikalolz/Apollo">한국어</a> | 
  <a href="https://zdoc.app/pt/Malaikalolz/Apollo">Português</a> | 
  <a href="https://zdoc.app/ru/Malaikalolz/Apollo">Русский</a> | 
  <a href="https://zdoc.app/zh/Malaikalolz/Apollo">中文</a>
</div>
<p align="center">
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="标志">
</p>
</div>
</div>

</div>


## 📜 简介

Apollo 是你的每日连续打卡管理器，以网页电子宠物的形式呈现，随手即可访问。你可以为任何打卡项目添加任意链接，Apollo 会每天提醒你，无需打开多个浏览器页面，也不用把所有打卡网址塞进一个书签文件夹。每天喂养 Apollo，正在改变大学生和学生们的早晨。专门的活动统计区会展示你已完成的打卡次数。

1. 自动适应用户时区与重置时间
2. 持续追踪你的连续打卡
3. 可爱友好的邻家火焰宠物

</div>
</div>

## 🔎 理念
我们认为，你不该为了弄清每天的打卡在哪儿而开着或收藏 20 个标签页；Apollo 是一个高效的任务/打卡管理器，把所有打卡集中存放在一个地方，让你再也不需要那些号称收录“所有每日游戏”却无法按你的需求定制的网站。
</div>
</div>
</div>

## 🎚️ 功能
- 通过链接添加任意打卡项目，并实时倒计时下一次谜题刷新
- 快乐值与心情系统：打卡未完成时 Apollo 会饥饿、伤心或生气，全部完成后则会睡觉或放松
- 关节可动的 SVG 角色：会眨眼、打哈欠、挠头、玩手机、在页面上四处溜达，还会讲笑话、冒出幻想气泡
- 最佳连续纪录，以及橙色的 GitHub 风格活动网格（标注月份与星期）
- “Pick a Streak”按钮、可拖拽的 Apollo，全部完成时还会下起火焰雨并撑起小伞
- 墙上的电灯开关可切换明亮/暗黑模式，Apollo 会对此作出反应
- 自动拦截重复的链接和名称；所有数据都保存在浏览器中（localStorage）
</div>
</div>
</div>


</div>

## 🔥 访问 Apollo

点击下方链接访问 Apollo 👉 <a href="https://apollostreak.netlify.app/">点击访问在线网站</a>
</div>

## 🗺️ 路线图
>请注意，这些并非官方计划，只是一些可能的方向
</div>

如果 Apollo 流行起来，就会陆续加入新功能，比如根据连续打卡时长变换颜色。Apollo 将支持自定义服装与配饰，还计划加入随天气变化的反应，以及更多笑话。也在考虑为 Apollo 设计新版标志。

## 🧶 吉祥物（Apollo）
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>我们选择 Apollo，是因为它最能体现像火焰宠物一样生生不息的连续打卡精神；Apollo 拥有 400 多个待机动画，停留足够久还能看到隐藏动画。



</div>

## 文件
| 文件 | 语言 | 内容 |
| --- | --- | --- |
| `index.html` | HTML + 内联 SVG | 页面结构与 Apollo 的绘制 |
| `style.css` | CSS | 布局、暗黑模式、动画 |
| `app.js` | JavaScript | 打卡逻辑、心情、对话、游走、保存 |
| `images/` | WebP | 明亮与暗黑版标志 |
| `tests/run.js` | Node.js | 模拟浏览器测试（jsdom） |


</div>
</div>
</div>

## 🧪 测试
```
npm install
npm test
```
测试套件在模拟浏览器中加载页面，使用虚拟时钟，检查重复拦截、跨天连续计数、按时间段变化的心情、通宵状态、火焰雨、Pick a Streak、拖拽、唤醒 Apollo、暗黑模式以及长时间待机运行。它只检查逻辑，不检查外观，所以仍请在真实浏览器中打开页面确认效果。



</div>

## 📝 许可证 

本项目基于 [MIT](https://choosealicense.com/licenses/mit/) 许可证开源。