<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->

<div align="center">

<img width="800" alt="Предпросмотр Weblab" src="assets/web-preview.webp">

<h3>Weblab</h3>

  <p align="center">
    Cursor для дизайнеров
    <br />
    <a href="https://docs.weblab.build"><strong>Изучить документацию »</strong></a>
    <br />
    <br />
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=bug&template=bug-report---.md">Сообщить об ошибке</a>
    ·
    <a href="https://github.com/Ludvig-Hedin/Weblab/issues/new?labels=enhancement&template=feature-request---.md">Предложить функцию</a>
  </p>
  <!-- PROJECT SHIELDS -->
<!--
*** I'm using markdown "reference style" links for readability.
*** Reference links are enclosed in brackets [ ] instead of parentheses ( ).
*** See the bottom of this document for the declaration of the reference variables
*** for forks-url, stars-url, etc. This is an optional, concise syntax you may use.
*** https://www.markdownguide.org/basic-syntax/#reference-style-links
-->
<!-- [![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![Apache License][license-shield]][license-url] -->

> 📚 **Ищете документацию?** Смотрите [`docs/README.md`](./docs/README.md) — общее оглавление, охватывающее документацию для агентов, руководства, аудиты, рабочие заметки, продукт/маркетинг, планы функций и архив. Исходный код опубликованного сайта документации находится в [`apps/docs`](./apps/docs).

[中文](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=zh) |
[Español](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=es) |
[Deutsch](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=de) |
[français](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=fr) |
[Português](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=pt) |
[Русский](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ru) |
[日本語](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ja) |
[한국어](https://www.readme-i18n.com/Ludvig-Hedin/Weblab?lang=ko)

</div>

# Weblab

Визуальный редактор кода с открытым исходным кодом для создания и редактирования реальных веб-проектов с помощью ИИ. Weblab позволяет генерировать проекты, просматривать их в реальном времени, редактировать визуально и сохранять все изменения связанными с кодом.

В настоящее время Weblab ориентирован на React и веб-проекты, такие как Next.js, Vite, Remix, Astro, TanStack Start и статический HTML, с первоклассной поддержкой TailwindCSS.

### 🚧 🚧 🚧 Weblab всё ещё находится в разработке 🚧 🚧 🚧

Мы активно ищем участников, которые помогут сделать Weblab for Web выдающимся инструментом для создания приложений из промптов. Ознакомьтесь с [открытыми задачами](https://github.com/Ludvig-Hedin/Weblab/issues), чтобы увидеть полный список предложенных функций (и известных проблем) и присоединиться к другим разработчикам.

## Что можно делать в Weblab

- [x] Создавать веб-приложения за секунды
  - [x] Начинать с текста или изображения
  - [x] Использовать готовые шаблоны
  - [x] Автоматически определять фреймворки проекта
  - [x] Импортировать из Figma
  - [x] Импортировать из репозитория GitHub
  - [ ] Создавать PR в репозитории GitHub (Скоро)
- [x] Визуально редактировать приложение
  - [x] Использовать интерфейс в стиле Figma
  - [x] Предпросматривать приложение в реальном времени
  - [x] Управлять бренд-ассетами и токенами
  - [x] Создавать страницы и переходить между ними
  - [x] Просматривать слои
  - [x] Управлять изображениями проекта
  - [x] Обнаруживать и использовать компоненты – _Ранее в [Weblab Desktop](https://github.com/Ludvig-Hedin/desktop)_
  - [ ] Панель компонентов с перетаскиванием (Скоро)
  - [x] Использовать ветвление (Branching) для экспериментов с дизайном
- [x] Инструменты разработки
  - [x] Редактор кода в реальном времени
  - [x] Сохранение и восстановление из контрольных точек
  - [x] Выполнение команд через CLI
  - [x] Подключение к маркетплейсу приложений
- [x] Развёртывать приложение за секунды
  - [x] Генерировать ссылки для совместного доступа
  - [x] Привязывать собственный домен
- [x] Совместно работать с командой
  - [x] Редактирование в реальном времени
  - [x] Оставлять комментарии
- [ ] Расширенные возможности ИИ
  - [x] Ставить несколько сообщений в очередь одновременно
  - [x] Использовать изображения как референсы и ассеты в проекте
  - [ ] Настраивать и использовать MCP в проектах
  - [ ] Позволить Weblab вызывать самого себя как инструмент для создания веток и итераций
- [x] Расширенная поддержка проектов
  - [x] Поддержка проектов без Next.js
  - [x] Поддержка проектов без Tailwind

## Начало работы

Используйте наше [облачное приложение](https://weblab.build) или [запустите локально](https://docs.weblab.build/developers/running-locally).

### Установщики для Mac

- [Weblab для Mac 0.2.0, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/desktop-local-v0.2.0/Weblab-mac-arm64.dmg)
- [Weblab Mini 0.1.0 тестовая сборка, Apple Silicon (.dmg)](https://github.com/Ludvig-Hedin/Weblab/releases/download/weblab-mini-v0.1.0-20260928/Weblab-Mini-0.1.0-arm64.dmg)
- [Предыдущие установщики для Mac](https://github.com/Ludvig-Hedin/Weblab/releases)

Установщики распространяются через релизы и не хранятся в Git-репозитории.

### Использование

Импортируйте существующий проект в Weblab или начните с нуля прямо в редакторе. Weblab оптимизирован для компонентных веб-приложений и работает с проектами на Next.js, Vite, Remix, Astro, TanStack Start и статическом HTML.

Используйте ИИ-чат для создания или редактирования проекта. В любой момент можно щёлкнуть правой кнопкой мыши по элементу, чтобы открыть его точное место в коде.

<br>

Рисуйте новые `div`-блоки и переставляйте их внутри родительских контейнеров с помощью перетаскивания.

<img width="600" alt="изображение" src="assets/insert-div.png">

<br>

Просматривайте код рядом с дизайном вашего сайта.

<img width="600" alt="изображение" src="assets/code-connect.png">

<br>

Используйте панель инструментов редактора Weblab для настройки стилей Tailwind, прямого управления объектами и экспериментов с макетами.

<img width="600" alt="изображение" src="assets/text-styling.png" />

## Документация

Полную документацию можно найти на [docs.weblab.build](https://docs.weblab.build).

Чтобы узнать, как внести вклад, перейдите в раздел [Участие в разработке Weblab](https://docs.weblab.build/developers) нашей документации.

## Как это работает

<img width="676" alt="архитектура" src="assets/architecture.png">

1. Когда вы создаёте приложение, мы загружаем код в веб-контейнер
2. Контейнер запускает и обслуживает код
3. Наш редактор получает ссылку предпросмотра и отображает её в iFrame
4. Наш редактор читает и индексирует код из контейнера
5. Мы инструментируем код, чтобы сопоставить элементы с их местом в коде
6. При редактировании элемента мы обновляем его сначала в iFrame, а затем в коде
7. Наш ИИ-чат также имеет доступ к коду и инструменты для его понимания и редактирования

Эта архитектура масштабируется на любой язык или фреймворк, декларативно отображающий элементы DOM, такой как JSX, TSX и HTML. Сейчас Weblab сосредоточен на современном веб-стеке, сохраняя уровень фреймворков расширяемым.

Подробный разбор смотрите в нашей [Документации по архитектуре](https://docs.weblab.build/developers/architecture).

### Наш технологический стек

#### Фронтенд и редактор

- [Next.js](https://nextjs.org/) - Веб-приложение на App Router
- [React](https://react.dev/) - Среда выполнения UI
- [TailwindCSS](https://tailwindcss.com/) - Стилизация
- [MobX](https://mobx.js.org/) - Управление состоянием редактора
- [CodeMirror](https://codemirror.net/) - Редактирование кода
- [TipTap](https://tiptap.dev/) - Редактор промптов для ИИ

#### Бэкенд, данные и аутентификация

- [Convex](https://www.convex.dev/) - Бэкенд приложения, данные в реальном времени и хранение файлов
- [Clerk](https://clerk.com/) - Аутентификация и идентификация пользователей
- [tRPC](https://trpc.io/) - Устаревший API-слой на время миграции оставшихся вызовов на Convex
- [Supabase](https://supabase.com/) + [Drizzle](https://orm.drizzle.team/) - Устаревший слой данных, сохранённый для совместимости миграции

#### ИИ

- [AI SDK](https://ai-sdk.dev/) - LLM-клиент и потоковый UI
- [OpenRouter](https://openrouter.ai/) - Провайдер LLM-моделей
- [Morph Fast Apply](https://morphllm.com) - Провайдер моделей быстрого применения правок
- [Relace](https://relace.ai) - Провайдер моделей быстрого применения правок

#### Песочницы, развёртывание и инфраструктура

- [CodeSandbox SDK](https://codesandbox.io/docs/sdk) - Облачные песочницы для разработки
- [Vercel Sandbox](https://vercel.com/docs/vercel-sandbox) - Опциональная облачная среда песочницы
- [Freestyle](https://www.freestyle.sh/) - Управляемый хостинг приложений
- [Railway](https://railway.com/) - Развёртывание приложения Weblab и документации

#### Среда выполнения

- [Bun](https://bun.sh/) - Менеджер пакетов монорепозитория, скрипты и среда выполнения
- [Docker](https://www.docker.com/) - Управление контейнерами

## Участие в разработке

![изображение](https://github.com/user-attachments/assets/ecc94303-df23-46ae-87dc-66b040396e0b)

Если у вас есть предложения по улучшению проекта, сделайте форк репозитория и создайте pull request. Вы также можете [открыть issue](https://github.com/Ludvig-Hedin/Weblab/issues).

Инструкции и кодекс поведения смотрите в [CONTRIBUTING.md](CONTRIBUTING.md).

## Контакты

- Команда:
  [Электронная почта](mailto:contact@weblab.build)
- Проект:
  [https://github.com/Ludvig-Hedin/Weblab](https://github.com/Ludvig-Hedin/Weblab)
- Сайт: [https://weblab.build](https://weblab.build)

## Лицензия

Распространяется под лицензией Apache 2.0. Подробности смотрите в [LICENSE.md](LICENSE.md).

<!-- https://www.markdownguide.org/basic-syntax/#reference-style-links -->

[forks-shield]: https://img.shields.io/github/forks/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[forks-url]: https://github.com/Ludvig-Hedin/Weblab/network/members
[stars-shield]: https://img.shields.io/github/stars/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[stars-url]: https://github.com/Ludvig-Hedin/Weblab/stargazers
[issues-shield]: https://img.shields.io/github/issues/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[issues-url]: https://github.com/Ludvig-Hedin/Weblab/issues
[license-shield]: https://img.shields.io/github/license/Ludvig-Hedin/Weblab.svg?style=for-the-badge
[license-url]: https://github.com/Ludvig-Hedin/Weblab/blob/master/LICENSE.txt
[linkedin-shield]: https://img.shields.io/badge/-LinkedIn-black.svg?logo=linkedin&colorB=555
[linkedin-url]: https://www.linkedin.com/company/weblab
[twitter-shield]: https://img.shields.io/badge/-Twitter-black?logo=x&colorB=555
[twitter-url]: https://x.com/weblab
[discord-shield]: https://img.shields.io/badge/-Discord-black?logo=discord&colorB=555
[discord-url]: https://discord.gg/hERDfFZCsH
[React.js]: https://img.shields.io/badge/react-%2320232a.svg?logo=react&logoColor=%2361DAFB
[React-url]: https://reactjs.org/
[TailwindCSS]: https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?logo=tailwind-css&logoColor=white
[Tailwind-url]: https://tailwindcss.com/
[Electron.js]: https://img.shields.io/badge/Electron-191970?logo=Electron&logoColor=white
[Electron-url]: https://www.electronjs.org/
[Vite.js]: https://img.shields.io/badge/vite-%23646CFF.svg?logo=vite&logoColor=white
[Vite-url]: https://vitejs.dev/
[product-screenshot]: assets/brand.png
[weave-shield]: https://img.shields.io/endpoint?url=https%3A%2F%2Fapp.workweave.ai%2Fapi%2Frepository%2Fbadge%2Forg_pWcXBHJo3Li2Te2Y4WkCPA33%2F820087727&cacheSeconds=3600&labelColor=#131313
[weave-url]: https://app.workweave.ai/reports/repository/org_pWcXBHJo3Li2Te2Y4WkCPA33/820087727
