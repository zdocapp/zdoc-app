<a name="top"></a>
<h1 align="center">
  <img src="docs/banner.svg" width="100%" alt="Side Quests. Передайте агенту задачи, которые вам не хочется делать вручную.">
</h1>

<div align="center">

Привет, я Нур 👋 На протяжении всего моего пути в продакт-менеджменте и предпринимательстве я постоянно сталкивался с одними и теми же препятствиями. Каждый раз я создавал готовый навык для Claude Code, чтобы обойти их. Здесь они собраны вместе, чтобы вы тоже могли использовать их для запуска, маркетинга, роста и прогнозирования.

**Бесплатно и с открытым исходным кодом.** Одна строка для установки, одна фраза для запуска.

[🚀 Запустить сейчас](#-run-one-now) · [📂 Все Side Quests](#-browse-all-side-quests) · [📦 Приложения](#-apps) · [➕ Предложить свой](#-add-a-side-quest)

<!-- Keep these links. Translations will automatically update with the README. -->
<a href="https://zdoc.app/de/noorsy/side-quests">Deutsch</a> | 
<a href="https://zdoc.app/es/noorsy/side-quests">Español</a> | 
<a href="https://zdoc.app/fr/noorsy/side-quests">Français</a> | 
<a href="https://zdoc.app/ja/noorsy/side-quests">日本語</a> | 
<a href="https://zdoc.app/ko/noorsy/side-quests">한국어</a> | 
<a href="https://zdoc.app/pt/noorsy/side-quests">Português</a> | 
<a href="https://zdoc.app/ru/noorsy/side-quests">Русский</a> | 
<a href="https://zdoc.app/zh/noorsy/side-quests">中文</a>

</div>

## Избранные Side Quests

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="launch-video/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/pile.gif" alt="Видео для запуска: проблемы накапливаются, а затем продукт их решает"></a><br>
      <a href="launch-video/"><sub><b>Launch Video</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="product-walkthrough/"><img src="https://raw.githubusercontent.com/TryClapper/clapper/main/media/walkthrough.gif" alt="Озвученный обзор веб-приложения с масштабированием, отметками кликов и субтитрами"></a><br>
      <a href="product-walkthrough/"><sub><b>Product Walkthrough / Tutorials</b></sub></a>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://github.com/noorsy/foresight"><img src="docs/foresight-card.svg" alt="Foresight оценивает каждую запись вероятностью, категорией и основными причинами"></a><br>
      <a href="https://github.com/noorsy/foresight"><sub><b>Foresight</b></sub></a>
    </td>
  </tr>
</table>

## 🚀 Запустить сейчас

В Claude Code добавьте коллекцию, а затем установите нужный Side Quest:

```
/plugin marketplace add noorsy/side-quests
/plugin install launch-video@side-quests
```

Затем просто попросите: *"make a launch video for mysite.com"*

На этом настройка завершена. Все зависимости выбранного Side Quest устанавливаются автоматически вместе с ним.

Предпочитаете установщик [skills](https://www.skills.sh)? Эта команда добавит Side Quests из данного репозитория:

```
npx skills add noorsy/side-quests
```

Для навыков, связанных с видео и статьями, также требуется плагин Clapper, который этот способ не устанавливает. Навыки сами подскажут, как его добавить.

## 📂 Обзор всех Side Quests

### 🎬 Покажите свой продукт

*Видео и статьи, объясняющие, что вы создали — для запуска, демо, справочного центра или онбординга нового коллеги.*

*   [🚀 Launch Video](launch-video/) - Навык, который превращает сайт вашего продукта в 30–60-секундное видео для запуска. Например, передайте адрес сайта: он изучит страницу, напишет сценарий по схеме «крючок — проблема — решение» и соберёт анимированные сцены в ваших цветах, шрифтах и с вашим логотипом, добавив музыку и звуковые эффекты. Подходит для запуска продукта, анонсов и главной страницы<br><img src="https://img.shields.io/badge/product_launch-475569?style=for-the-badge" alt="product launch"> <img src="https://img.shields.io/badge/product_hunt_launch_demo-475569?style=for-the-badge" alt="product hunt launch demo"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">
*   [🧭 Product Walkthrough / Tutorials](product-walkthrough/) - Навык, который записывает ваше веб-приложение и превращает запись в озвученное видео: полный обзор продукта или туториал по отдельной задаче. Например, укажите адрес приложения и «как пригласить коллегу», войдите в систему сами — он найдёт нужные шаги, запишет их и добавит озвучку, масштабирование, отметки кликов, субтитры и главы. Используйте ролики для онбординга, справочной документации и демо<br><img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/help_docs-475569?style=for-the-badge" alt="help docs"> <img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Clueso-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Clueso"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde"> <img src="https://img.shields.io/badge/Supademo-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Supademo"> <img src="https://img.shields.io/badge/Arcade-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Arcade"> <img src="https://img.shields.io/badge/Trupeer-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Trupeer">
*   [📝 Help Articles / How-to Guides](help-articles/) - Навык, который пишет справочную статью, пошаговое руководство, changelog, примечания к релизу или обучающий материал для задачи в вашем веб-приложении со скриншотом в рамке и нумерацией для каждого шага. Например, укажите адрес приложения и «как пригласить коллегу», войдите в систему сами — он определит шаги, запишет их и напишет статью на основе того, что реально происходило на экране. Передайте ему спецификацию или заметки, и он добавит обоснование, ограничения и следующие шаги. Подходит для справочного центра, онбординга и заметок о релизе<br><img src="https://img.shields.io/badge/help_center-475569?style=for-the-badge" alt="help center"> <img src="https://img.shields.io/badge/documentation-475569?style=for-the-badge" alt="documentation"> <img src="https://img.shields.io/badge/onboarding-475569?style=for-the-badge" alt="onboarding"> <img src="https://img.shields.io/badge/release_notes-475569?style=for-the-badge" alt="release notes"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Scribe-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Scribe"> <img src="https://img.shields.io/badge/Tango-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Tango"> <img src="https://img.shields.io/badge/Guidde-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Guidde">
*   [🎙️ Polish Recording](https://github.com/noorsy/polish-recording) - Навык, который превращает запись экрана с вашим голосом в отполированное видео прямо на вашем компьютере. Например, скажите «polish ~/Desktop/demo.mov»: он вырежет слова-паразиты и паузы, приведёт ваши фразы в порядок, заново озвучит их чистым голосом в такт вашим кликам, приблизит экран там, где клик меняет небольшую область, и поместит приложение в аккуратную рамку. Ничего не загружается в облако: расшифровка и озвучка выполняются локально. Подходит для демо, обновлений продукта и туториалов, записанных вами. Только английский язык, записи до 15 минут<br><img src="https://img.shields.io/badge/demos-475569?style=for-the-badge" alt="demos"> <img src="https://img.shields.io/badge/tutorials-475569?style=for-the-badge" alt="tutorials"> <img src="https://img.shields.io/badge/product_updates-475569?style=for-the-badge" alt="product updates"> <img src="https://img.shields.io/badge/runs_locally-475569?style=for-the-badge" alt="runs locally"> <img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch">

### 📣 Станьте заметнее

*Найдите места, где люди уже ищут инструменты вроде вашего, и окажитесь у них на виду.*

*   [🔎 Competitor Mentions](competitor-mentions/) - Навык, который находит все страницы с упоминанием конкурента или в выдаче по запросам вида «best tools to X» и сортирует их по следующему действию. Например, укажите свой продукт и «Loom»: он выполнит поиск в Google, прочитает каждую страницу, отсеет нерелевантные и выдаст таблицу со списками альтернатив для добавления, ветками для ответов, видео для комментариев и авторами для обращения. Полезен для получения обратных ссылок, отзывов и упоминаний в подборках. Требуется собственный ключ [Serper](https://serper.dev)<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/outreach-475569?style=for-the-badge" alt="outreach"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   [🗂️ Directory Submissions](directory-submissions/) - Навык, который размещает ваш продукт в каталогах, на сайтах с отзывами и в подборках. Он готовит комплект данных на основе вашего сайта, предварительно проверяет каждый каталог (бесплатно или платно, вход, CAPTCHA, бейдж), отправляет заявки одну за другой в вашем браузере и записывает каждый результат в общую таблицу. Только бесплатные размещения; ввод паролей и CAPTCHA возвращается вам<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/listings-475569?style=for-the-badge" alt="listings"> <img src="https://img.shields.io/badge/backlinks-475569?style=for-the-badge" alt="backlinks">
*   💬 Reddit Replies - Находит обсуждения, где люди ищут инструмент вроде вашего, и готовит полезный ответ в вашей манере речи. *Скоро*<br><img src="https://img.shields.io/badge/post_launch-475569?style=for-the-badge" alt="post launch"> <img src="https://img.shields.io/badge/community-475569?style=for-the-badge" alt="community">

### 🔮 Прогнозные модели

*Учитесь на собственных исторических данных, чтобы предсказывать дальнейшие события и понимать, на что стоит тратить время.*

*   [🎯 Foresight](https://github.com/noorsy/foresight) - Навык, которому вы передаёте прошлые записи, чтобы он обучился на них и предсказал исход для новых записей на основе закономерностей и признаков, давших лучшие результаты в прошлом. Например, дайте ему прошлогодние аккаунты с отметками, кто оплатил, а кто нет, и он оценит вероятность оплаты каждого нового аккаунта. После этого вы можете направить наиболее вероятных плательщиков лучшим специалистам и применять разную стратегию для каждой группы. Он также показывает, какие ценные аккаунты стоит проработать глубже и почему<br><img src="https://img.shields.io/badge/intelligence-475569?style=for-the-badge" alt="intelligence"> <img src="https://img.shields.io/badge/prediction-475569?style=for-the-badge" alt="prediction"> <img src="https://img.shields.io/badge/account_penetration-475569?style=for-the-badge" alt="account penetration"> <img src="https://img.shields.io/badge/collections-475569?style=for-the-badge" alt="collections"> <img src="https://img.shields.io/badge/sales-475569?style=for-the-badge" alt="sales"> <img src="https://img.shields.io/badge/churn-475569?style=for-the-badge" alt="churn">

## 📦 Приложения

*Полноценные приложения с открытым исходным кодом, которые вы запускаете сами, а не навыки. Каждое живёт в отдельном репозитории.*

*   [🌐 Clapper Browser](https://github.com/TryClapper/clapper-browser) - Облачные браузеры с открытым исходным кодом для ИИ-агентов на ваших собственных машинах. Запускает множество настоящих браузеров Chrome на одном сервере — каждый в собственном изолированном контейнере — за одним компактным API. Ваш агент подключается через Playwright точно так же, как к локальному Chrome. Когда встречается вход в систему, одноразовый код или CAPTCHA, человек получает ссылку на прямую трансляцию экрана, завершает шаг в своей вкладке, и агент продолжает работу. Без поминутной оплаты, и никакие данные браузера не покидают ваши машины. Используйте для автоматизированной записи экрана вашего продукта, автоматического тестирования и QA, а также для ИИ-агентов, работающих внутри веб-приложений<br><img src="https://img.shields.io/badge/ai_agents-475569?style=for-the-badge" alt="ai agents"> <img src="https://img.shields.io/badge/browser_automation-475569?style=for-the-badge" alt="browser automation"> <img src="https://img.shields.io/badge/screen_recording-475569?style=for-the-badge" alt="screen recording"> <img src="https://img.shields.io/badge/testing_and_QA-475569?style=for-the-badge" alt="testing and QA"> <img src="https://img.shields.io/badge/self_hosted-475569?style=for-the-badge" alt="self hosted"><br><img src="https://img.shields.io/badge/Alternative_to-11131a?style=for-the-badge" alt="Alternative to"> <img src="https://img.shields.io/badge/Browserbase-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browserbase"> <img src="https://img.shields.io/badge/Steel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Steel"> <img src="https://img.shields.io/badge/Browser_Use-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Browser Use"> <img src="https://img.shields.io/badge/Kernel-f2c14e?style=for-the-badge&labelColor=f2c14e&color=f2c14e" alt="Kernel">

## 🧩 Что такое Side Quest

Side Quest — это компактный навык с одной задачей и одним результатом. У каждого есть собственная папка с файлами:

| Файл | Назначение |
|---|---|
| `SKILL.md` | Инструкции, которым следует ваш агент |
| `README.md` | Что вы получаете, что требуется и как сформулировать запрос |
| `.claude-plugin/plugin.json` | Делает навык пригодным для самостоятельной установки |

Некоторые Side Quests намеренно сделаны тонкими: они согласовывают с вами бриф, а затем передают тяжёлую работу полноценному приложению, которое устанавливается автоматически.

## ➕ Предложить свой Side Quest

Есть идея для Side Quest? Откройте issue и напишите, что бы вы ввели и какой результат хотели бы получить. Тема может быть любой, не только видео.

## 📄 Лицензия

[MIT](LICENSE). У Clapper Open Source, Foresight и Polish Recording собственные лицензии в соответствующих репозиториях.

<p align="right"><a href="#top">Наверх ↑</a></p>
