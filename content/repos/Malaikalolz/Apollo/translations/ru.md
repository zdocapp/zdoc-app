#  <p align="center"> Apollo </p>

<p align="center"> Цифровой питомец, которого вы кормите, выполняя ежедневные головоломки или серии, с удобным управлением через веб. Добавляйте серии вроде Wordle, Connections или Krillion со ссылкой и временем выхода, отмечайте их выполненными и радуйте Apollo. </p>

<div align="center">
<a href="https://apollostreak.netlify.app"> 
<img src="https://img.shields.io/badge/%F0%9F%9A%80-Website-orange" alt="Сайт"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/graphs/commit-activity"> 
<img src="https://img.shields.io/github/last-commit/Malaikalolz/Apollo?color=orange" alt="Последний коммит"> 
</a> 
 <a href="https://github.com/stars/Malaikalolz/Apollo/"> 
<img src="https://img.shields.io/github/stars/Malaikalolz/Apollo?color=orange" alt="Звёзды GitHub"> 
</a> 
<a href="https://github.com/Malaikalolz/Apollo/network/members"> 
<img src="https://img.shields.io/github/forks/Malaikalolz/Apollo?color=orange" alt="Форки GitHub"> 
</a> 
<a href="./LICENSE"> 
<img src="https://img.shields.io/github/license/Malaikalolz/HISOL?color=yellow" alt="Лицензия"> 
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
  <img src="https://github.com/user-attachments/assets/c63d6eb3-db8f-47d7-8122-483fe5992056" width="250" alt="Логотип">
</p>
</div>
</div>

</div>


## 📜 Введение

Apollo — это менеджер ежедневных серий, работающий как веб-питомец серий, доступный в любой момент. Вы можете добавить любую ссылку на любую серию, и Apollo будет напоминать о ней каждый день, так что не нужно открывать несколько браузеров или держать папку закладок со всеми вашими сериями. Apollo меняет утро студентов и школьников: его кормят каждый день. Отдельный раздел активности показывает, сколько серий вы завершили.

1. Подстраивается под часовой пояс пользователя и время сброса
2. Отслеживает ваши серии
3. Милый и дружелюбный огненный питомец по соседству

</div>
</div>

## 🔎 Философия
Мы считаем, что не стоит каждый день держать 20 открытых вкладок или закладок только ради того, чтобы знать, где ваши серии; Apollo — эффективный менеджер задач/серий, который берёт на себя главную работу — хранит все ваши серии в одном месте, и вам больше не нужны сайты со «всеми ежедневными играми», которые нельзя настроить под себя.
</div>
</div>
</div>

## 🎚️ Возможности
- Добавляйте любую серию по ссылке, плюс живой обратный отсчёт до выхода следующей головоломки
- Шкала счастья и настроения: Apollo голодает, грустит или злится, когда серии не выполнены, и спит или отдыхает, когда всё сделано
- Подвижный SVG-персонаж: моргает, зевает, чешет голову, сидит в телефоне, бродит по странице, шутит и показывает облачка снов
- Рекорды лучших серий и оранжевая сетка активности в стиле GitHub (с подписями месяцев и дней недели)
- Кнопка «Pick a Streak», перетаскивание Apollo, огненный дождь с зонтиком, когда всё выполнено
- Настенный выключатель света для светлого/тёмного режима, на который Apollo реагирует
- Повторяющиеся ссылки и названия блокируются; всё сохраняется в браузере (localStorage)
</div>
</div>
</div>


</div>

## 🔥 Открыть Apollo

Откройте Apollo по ссылке ниже 👉 <a href="https://apollostreak.netlify.app/">Перейти на работающий сайт</a>
</div>

## 🗺️ Дорожная карта
>Имейте в виду: это не официальные планы, а лишь возможные идеи
</div>

Если Apollo станет популярным, у него начнут появляться новые функции, например смена цвета в зависимости от длительности серии. У Apollo появятся настраиваемые одежда и аксессуары. Также в будущем планируются реакции на погоду и ещё больше шуток. Рассматриваются и новые варианты логотипа Apollo.

## 🧶 Маскот (Apollo)
<div>
<img src="https://github.com/user-attachments/assets/b9e3b7d1-1d4c-4b0d-944a-fe6c8ba774ff" width="250">
</div>

>Мы выбрали Apollo, потому что он лучше всего воплощает серию в образе огненного питомца; у Apollo более 400 анимаций ожидания и скрытые анимации, если задержаться подольше.



</div>

## Файлы
| Файл | Язык | Что содержит |
| --- | --- | --- |
| `index.html` | HTML + встроенный SVG | Структура страницы и отрисовка Apollo |
| `style.css` | CSS | Вёрстка, тёмный режим, анимации |
| `app.js` | JavaScript | Логика серий, настроения, реплики, блуждание, сохранение |
| `images/` | WebP | Логотипы для светлого и тёмного режимов |
| `tests/run.js` | Node.js | Тесты в имитируемом браузере (jsdom) |


</div>
</div>
</div>

## 🧪 Тесты
```
npm install
npm test
```
Набор тестов загружает страницу в имитируемом браузере с поддельными часами и проверяет блокировку дубликатов, подсчёт серий через несколько дней, настроение в зависимости от времени суток, состояние «ночь без сна», огненный дождь, Pick a Streak, перетаскивание, пробуждение Apollo, тёмный режим и длительные периоды ожидания. Он проверяет логику, а не внешний вид, поэтому всё равно откройте страницу в настоящем браузере.



</div>

## 📝 Лицензия 

Этот проект распространяется под лицензией [MIT](https://choosealicense.com/licenses/mit/).