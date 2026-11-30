<div align="center">
<img width="800" alt="header image" src="assets/web-preview.png">
<h3 align="center">Onlook</h3>
  <p align="center">
    <strong>Инструмент разработчика для дизайнеров</strong>
    <br />
    Onlook — это бесплатный local-first редактор, в котором дизайнеры создают выдающиеся интерфейсы прямо в коде
    <br />
    <br />
    <a href="https://www.onlook.com/install?utm_source=github&utm_medium=readme"><strong>→ Скачать сегодня </strong></a>
  </p>
  <p align="center">
    👨‍💻👩‍💻👨‍💻
    <a href="https://www.ycombinator.com/companies/onlook/jobs/">Мы ищем инженеров и дизайнеров в Сан-Франциско!</a>
    👩‍💻👨‍💻👩‍💻
  </p>

[![Discord][discord-shield]][discord-url]
[![LinkedIn][linkedin-shield]][linkedin-url]
[![X / Twitter][twitter-shield]][twitter-url]
[![YouTube][youtube-shield]][youtube-url]
[![Substack][substack-shield]][substack-url]

[中文](https://www.readme-i18n.com/onlook-dev/onlook?lang=zh) |
[Español](https://www.readme-i18n.com/onlook-dev/onlook?lang=es) |
[Deutsch](https://www.readme-i18n.com/onlook-dev/onlook?lang=de) |
[français](https://www.readme-i18n.com/onlook-dev/onlook?lang=fr) |
[Português](https://www.readme-i18n.com/onlook-dev/onlook?lang=pt) |
[Русский](https://www.readme-i18n.com/onlook-dev/onlook?lang=ru) |
[日本語](https://www.readme-i18n.com/onlook-dev/onlook?lang=ja) |
[한국어](https://www.readme-i18n.com/onlook-dev/onlook?lang=ko)

</div>


# Open-source визуальный холст для работы с кодом

Создавайте сайты, прототипы и дизайн с помощью ИИ на холсте, созданном для творческой работы. Наблюдайте за своим реальным приложением вживую, редактируйте его визуально и позвольте собственному агенту писать код. Open-source альтернатива Figma, V0, Replit Agent, Base 44, Webflow и другим подобным инструментам.

## Почему Onlook

- 🎨 **Создан для дизайна.** Onlook — это инструмент разработчика с открытым исходным кодом для дизайнеров. Вы видите свое реальное приложение вживую на холсте, сравниваете идеи рядом и формируете интерфейс визуально, а не через терминал. Проектируйте приложения, сайты, постеры, графику и многое другое, используя локальные шрифты и ассеты.
- 🤖 **Подключайте своего агента.** Мы не навязываем собственную модель. Подключите уже имеющийся аккаунт Claude Code или ChatGPT/Codex, и этот агент будет работать прямо внутри вашего проекта. Подключайте дополнительные инструменты через MCP-коннекторы, чтобы передать весь нужный контекст в творческий процесс. Работайте над несколькими дизайн-задачами одновременно в разных репозиториях и на разных страницах.
- 📁 **Работает с вашим реальным репозиторием.** Onlook открывает любой Git-репозиторий на вашем компьютере и запускает ваш собственный dev-сервер, поэтому вы проектируете настоящий продукт, а не макет, который позже придется переписывать с нуля.
- 🖥️ **Десктопное приложение, local-first.** Onlook работает на вашем компьютере. Ваш код остается у вас локально, а для сборки из исходников не нужны аккаунт Onlook, облачные ключи или файл `.env`.
- 📤 **Делитесь результатами.** Экспортируйте артефакты как автономные файлы HTML, PNG, JPEG или PDF для передачи команде, ревью или публикации.
- 🧡 **Открытый исходный код.** Лицензия Apache 2.0. Изучайте код, делайте форки и настраивайте инструмент под себя (нам будет интересно узнать, как вы его доработали!).

## Что можно делать в Onlook

- [x] Проектировать прямо в реальной кодовой базе
  - [x] Живое приложение на бесконечном холсте
  - [x] Фреймы для мобильных, планшетов и десктопов рядом друг с другом
  - [x] Безопасная копия через worktree — ваша исходная папка остается нетронутой
  - [x] Параллельная работа с несколькими проектами во вкладках
- [x] Проектировать со своим агентом
  - [x] Подключение собственного тарифа Claude Code или ChatGPT/Codex
  - [x] Вопросы по любому элементу на холсте
  - [x] Агент сам организует холст (варианты, состояния, сценарии)
  - [x] Референсные изображения прямо на холсте
- [x] Делать наброски и делиться ими
  - [x] Артефакты для быстрых HTML-набросков вне вашего репозитория
  - [x] Экспорт в HTML, PDF, PNG и JPEG
- [x] Выпускать в продакшн
  - [x] Импорт репозитория из GitHub
  - [x] Создание совершенно новых кодовых баз с нуля
  - [x] Pull request в один клик — от проверок до слияния

## Начало работы
🖥️ [Скачать десктопное приложение](https://www.onlook.com/install) (Рекомендуется) – самый быстрый способ начать работу с Onlook.

* macOS (Apple Silicon · Intel x64) → [Скачать](https://www.onlook.com/install)
* Windows (x64) → [Скачать](https://www.onlook.com/install)
* Linux – сборка для Linux пока не публикуется, мы продолжаем оценивать спрос. Запишитесь в [список ожидания для Linux](https://www.onlook.com/waitlist?os=linux), чтобы получить уведомление по почте при появлении новостей.

🧑‍💻 Сборка из исходников – в [SOURCE_BUILD.md](SOURCE_BUILD.md) описаны сборка и запуск Onlook на Mac. Аккаунт Onlook и облачные ключи не требуются.

## Как это работает

1. **Откройте проект.** Укажите Onlook любой Git-репозиторий на вашем компьютере или импортируйте его. Код остается на своем месте.
2. **Onlook запускает ваше приложение.** Он локально запускает ваш собственный dev-сервер точно так же, как вы делаете это из терминала.
3. **Смотрите на него вживую на холсте.** Запущенное приложение отображается во фреймах на открытом холсте, чтобы вы могли сравнивать страницы, размеры и идеи рядом.
4. **Проектируйте с помощью агента.** Опишите в чате, что хотите изменить. Onlook передаст запрос подключенному аккаунту Claude Code или ChatGPT/Codex, и агент отредактирует реальные файлы в вашем репозитории.
5. **Наблюдайте за обновлениями.** Изменения появляются на холсте по мере перезагрузки dev-сервера, а Git фиксирует все правки.
6. **Поделитесь результатом.** Экспортируйте артефакты как автономные HTML, PNG, JPEG или PDF.

Поскольку Onlook запускает проект с помощью его собственного инструментария, он работает со всеми веб-фреймворками и языками, которые уже поддерживает ваш dev-сервер.

## Пример рабочего процесса

1. Начните новый пустой проект, нажав кнопку «New Draft» в левом верхнем углу страницы проектов.
2. Используйте поле ввода в правом нижнем углу экрана, чтобы описать, что вы хотите спроектировать в Onlook.
3. Ответьте на уточняющие вопросы агента и дождитесь завершения сборки.
4. Нажимайте на отдельные фреймы, чтобы передать их как контекст в следующих промптах, или дважды щелкните по конкретному элементу, чтобы открыть встроенный чат и направить ИИ на редактирование именно этого элемента.
5. Предлагайте новые идеи для одного или нескольких дизайнов, пока результат не будет готов к показу коллеге.
6. Выберите фрейм, которым хотите поделиться, и попросите агента преобразовать его в Artifact для экспорта.
7. Экспортируйте артефакт в формате HTML/CSS или PNG с помощью кнопки экспорта в правом верхнем углу фрейма.
8. Вставьте экспортированный артефакт в Slack, электронное письмо или любой мессенджер.


## Наш технологический стек

| Уровень | Стек |
|---|---|
| Десктоп | [Electron](https://www.electronjs.org/) · [React 19](https://react.dev/) · [Astryx](https://astryx.atmeta.com/) (дизайн-система)· [React Flow](https://reactflow.dev/) · [Zustand](https://zustand.docs.pmnd.rs/) · [CodeMirror](https://codemirror.net/) |
| Ваш проект | [Git](https://git-scm.com/) для прямой работы с репозиторием · [node-pty](https://github.com/microsoft/node-pty) для запуска dev-сервера и оболочек |
| Инструменты | [Bun](https://bun.sh/) · [Turborepo](https://turbo.build/) · аналитика использования (см. [Данные об использовании](#usage-data)) |
| Экспорт | HTML · PNG и JPEG ([Electron capturePage](https://www.electronjs.org/docs/latest/api/web-contents#contentscapturepagerect-opts)) · PDF ([Electron printToPDF](https://www.electronjs.org/docs/latest/api/web-contents#contentsprinttopdfoptions)) и [pdf-lib](https://pdf-lib.js.org/) |


## Участие в разработке

Если у вас есть предложение по улучшению проекта, сделайте форк репозитория и создайте pull request. Вы также можете посмотреть [открытые задачи](https://github.com/onlook-dev/onlook/issues).

Инструкции и кодекс поведения приведены в [CONTRIBUTING.md](CONTRIBUTING.md).

Чтобы сообщить об уязвимости безопасности, следуйте [SECURITY.md](SECURITY.md), а не открывайте публичную задачу.

#### Участники

<a href="https://github.com/onlook-dev/onlook/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=onlook-dev/onlook" />
</a>

## Контакты

- Связаться с нами: [Discord](https://discord.gg/hERDfFZCsH) - [Электронная почта](mailto:contact@onlook.com)
- Обновления: [Twitter](https://twitter.com/onlookdev) - [LinkedIn](https://www.linkedin.com/company/onlook/) - [YouTube](https://youtube.com/@onlookdev) - [Substack](https://onlook.substack.com/)
- Проект: [https://github.com/onlook-dev/onlook](https://github.com/onlook-dev/onlook)
- Веб-сайт: [https://onlook.com](https://onlook.com/?utm_source=github&utm_medium=readme&utm_campaign=github)

## Ищете предыдущую версию Onlook?

- **Onlook v1 (веб):** браузерная версия находится в ветке [`v1`](https://github.com/onlook-dev/onlook/tree/v1) этого репозитория.
- **Onlook Desktop (Electron, оригинал):** первая десктопная версия доступна в [onlook-dev/desktop](https://github.com/onlook-dev/desktop).

## Данные об использовании

Onlook собирает аналитику использования продукта, чтобы помогать нам улучшать приложение. В официальной сборке она включена по умолчанию; при сборке из исходников сначала запрашивается согласие. Ее можно отключить в настройках или задать `STUDIO_TELEMETRY=0`, чтобы запускать или собирать приложение без телеметрии. Подробнее см. в [политике конфиденциальности](https://www.onlook.com/privacy-policy).

## Лицензия

Исходный код Onlook распространяется по лицензии Apache 2.0. Подробности см. в [LICENSE](LICENSE).

Лицензия распространяется на исходный код, но не на все ресурсы этого репозитория. Иконки Onlook предоставлены [Central Icons](https://iconists.co/central) от Iconists. Они лицензированы для Onlook исключительно для собственного продукта, и эта лицензия не распространяется на форки. Фирменные знаки Onlook, графика DMG и звуки также не покрываются лицензией. См. [ASSETS.md](ASSETS.md), чтобы узнать, что покрывается лицензией и что нужно заменить при форке, а также [NOTICE](NOTICE) для уведомлений о сторонних компонентах.

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-0A66C2?style=flat-square&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0id2hpdGUiPjxwYXRoIGQ9Ik0yMC40NSAyMC40NWgtMy41NnYtNS41N2MwLTEuMzMtLjAyLTMuMDQtMS44NS0zLjA0LTEuODUgMC0yLjEzIDEuNDUtMi4xMyAyLjk0djUuNjdIOS4zNVY5aDMuNDF2MS41NmguMDVjLjQ4LS45IDEuNjQtMS44NSAzLjM3LTEuODUgMy42IDAgNC4yNyAyLjM3IDQuMjcgNS40NnY2LjI4ek01LjM0IDcuNDNhMi4wNiAyLjA2IDAgMSAxIDAtNC4xMyAyLjA2IDIuMDYgMCAwIDEgMCA0LjEzek03LjEyIDIwLjQ1SDMuNTZWOWgzLjU2djExLjQ1ek0yMi4yMiAwSDEuNzdDLjc5IDAgMCAuNzcgMCAxLjczdjIwLjU0QzAgMjMuMjMuNzkgMjQgMS43NyAyNGgyMC40NWMuOTggMCAxLjc4LS43NyAxLjc4LTEuNzNWMS43M0MyNCAuNzcgMjMuMiAwIDIyLjIyIDB6Ii8+PC9zdmc+
[linkedin-url]: https://www.linkedin.com/company/onlook
[twitter-shield]: https://img.shields.io/badge/-X-000000?style=flat-square&logo=x&logoColor=white
[twitter-url]: https://x.com/onlookdev
[discord-shield]: https://img.shields.io/badge/-Discord-black?style=flat-square&logo=discord&logoColor=white&color=5865F2
[discord-url]: https://discord.gg/hERDfFZCsH
[youtube-shield]: https://img.shields.io/badge/-YouTube-black?style=flat-square&logo=youtube&logoColor=white&color=FF0000
[youtube-url]: https://www.youtube.com/@onlookdev
[substack-shield]: https://img.shields.io/badge/-Substack-black?style=flat-square&logo=substack&logoColor=white&color=FF6719
[substack-url]: https://onlook.substack.com
