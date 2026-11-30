# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Серверлесс-инструмент для управления файлами и обмена Markdown, поддерживающий агрегацию нескольких хранилищ, онлайн-предпросмотр 30+ форматов файлов и монтирование WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Демонстрация</a> •
  <a href="#-features">✨ Возможности</a> •
  <a href="#-deployment-guide">🚀 Руководство по развёртыванию</a> •
  <a href="#-tech-stack">🔧 Стек технологий</a> •
  <a href="#-development">💻 Разработка</a> •
  <a href="#-license">📄 Лицензия</a>
</p>

## 📸 Демонстрация

<table align="center">
  <tr>
    <td><img src="./images/image-1.png" width="400"/></td>
    <td><img src="./images/image-2.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-3.png" width="400"/></td>
    <td><img src="./images/image-4.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-5.png" width="400"/></td>
    <td><img src="./images/image-en1.png" width="400"/></td>
  </tr>
  <tr>
    <td><img src="./images/image-mount1.png" width="400"/></td>
    <td><img src="./images/image-mount2.png" width="400"/></td>
  </tr>
</table>

## ✨ Основные возможности

### Нативная архитектура Cloudflare

- **Граничные вычисления (Edge Computing)**: На базе Cloudflare Workers, WorkFlow и базы данных D1 с более чем 300 глобальными узлами для отклика с ближайшего узла
- **Нулевое обслуживание**: Не требуется управление серверами, автоматическое масштабирование, оплата за каждый запрос
- **Единое развёртывание**: Фронтенд и бэкенд упакованы в одном Worker, что экономит время и усилия
- **Раздельное развёртывание**: Опциональное разделение фронтенда и бэкенда для гибкой адаптации под личные нужды

### Поддержка нескольких хранилищ

- **Совместимость с S3**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO и др.
- **Интеграция с облачными хранилищами**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (только чтение) и др.
- **Локальное хранилище**: Развёртывание в Docker поддерживает локальную файловую систему
- **Умная загрузка**: Предподписанная прямая загрузка с фронтенда + потоковая загрузка + возобновляемая загрузка по частям с отображением прогресса в реальном времени, минимизирующая ограничения CF
- **Предпросмотр файлов**: Прямой предпросмотр для 30+ форматов (изображения, видео, аудио, PDF, Office, код, электронные книги и др.), остальные можно просматривать через внешнее встраивание IFrame с [KKFileview](https://github.com/kekingcn/kkFileView)
- **Плановые задачи**: Поддержка автоматизированных задач, таких как очистка сессий загрузки, синхронизация хранилищ, перестроение поискового индекса и т. д.
- **Единое управление**: Визуальная настройка нескольких хранилищ, гибкое переключение источников хранения по умолчанию

### Мощный редактор Markdown

- **Интеграция с Vditor**: Поддержка Markdown в стиле GitHub, математических формул, блок-схем, ментальных карт
- **Предпросмотр в реальном времени**: Режим редактирования WYSIWYG
- **Экспорт в несколько форматов**: Экспорт в PDF, HTML, PNG, Word в один клик
- **Безопасный обмен**: Защита паролем, срок действия, ограничение количества доступов
- **Прямые Raw-ссылки**: Аналогично GitHub Raw, подходит для хостинга конфигурационных файлов

### Поддержка протокола WebDAV

- **Стандартный протокол**: Поддержка монтирования как сетевого диска в любом клиенте WebDAV
- **Полный набор операций**: Создание каталогов, загрузка файлов, удаление, переименование, перемещение
- **Контроль прав доступа**: Авторизация по API-ключу, детальный контроль доступа
- **Оптимизация кэша**: Настраиваемый TTL, снижающий количество запросов к источнику

### Гибкое управление правами

- **API-ключи**: Создание ключей чтения/записи с набором разрешений, привязанных к конкретным путям хранилища
- **Контроль времени**: Настраиваемый срок действия, автоматическое истечение и ручной отзыв
- **JWT-аутентификация**: Надёжная система аутентификации администратора
- **Поддержка PWA**: Можно установить как настольное приложение и использовать офлайн

### Несколько способов развёртывания

- **Автоматическое развёртывание**: Развёртывание в один клик через GitHub Actions с поддержкой автоматического запуска
- **Ручное развёртывание**: Развёртывание через Wrangler CLI, гибкое и контролируемое
- **Развёртывание в Docker**: Образы фронтенда и бэкенда + запуск в один клик через Docker Compose
- **Мультиплатформенность**: Поддержка Cloudflare, Vercel, ClawCloud, HuggingFace и др.

## 🚀 Руководство по развёртыванию

### Предварительные требования

Перед началом развёртывания убедитесь, что вы подготовили следующее:

- [ ] Аккаунт [Cloudflare](https://dash.cloudflare.com) (обязательно)
- [ ] При использовании R2: Активировать сервис **Cloudflare R2** и создать бакет (требуется способ оплаты)
- [ ] При использовании Vercel: Зарегистрировать аккаунт [Vercel](https://vercel.com)
- [ ] Конфигурационные данные для других S3-совместимых хранилищ:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Следующее руководство может быть устаревшим. Подробности см. в [онлайн-документации по развёртыванию Cloudpaste](https://doc.cloudpaste.qzz.io)**

<details>
<summary><b>👉 Показать полное руководство по развёртыванию</b></summary>

### 📑 Содержание

- [Action Automated Deployment](#Action-Automated-Deployment)
    - [Deployment Architecture Selection](#Deployment-Architecture-Selection)
    - [Configure GitHub Repository](#Configure-GitHub-Repository)
    - [Unified Deployment Tutorial (Recommended)](#Unified-Deployment-Tutorial-Recommended)
    - [Separated Deployment Tutorial](#Separated-Deployment-Tutorial)
- [Manual Deployment](#Manual-Deployment)
    - [Unified Manual Deployment (Recommended)](#Unified-Manual-Deployment-Recommended)
    - [Separated Manual Deployment](#Separated-Manual-Deployment)
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Автоматическое развёртывание через Action

Использование GitHub Actions позволяет автоматически разворачивать приложение после отправки кода. CloudPaste предлагает на выбор две архитектуры развёртывания.

### Выбор архитектуры развёртывания

#### 🔄 Единое развёртывание (рекомендуется)

**Фронтенд и бэкенд разворачиваются на одном Cloudflare Worker**

✨ **Преимущества:**
- **Один источник (Same Origin)** — отсутствие проблем с CORS, более простая настройка
- **Ниже стоимость** — навигационные запросы бесплатны, экономия свыше 60% по сравнению с раздельным развёртыванием
- **Проще развёртывание** — фронтенд и бэкенд разворачиваются за один раз, не нужно управлять несколькими сервисами
- **Выше производительность** — фронтенд и бэкенд на одном Worker, более быстрое время отклика

#### 🔀 Раздельное развёртывание

**Бэкенд разворачивается в Cloudflare Workers, фронтенд — в Cloudflare Pages**

✨ **Преимущества:**
- **Гибкое управление** — независимое развёртывание без взаимного влияния
- **Командная работа** — фронтенд и бэкенд могут поддерживаться разными командами
- **Масштабируемость** — фронтенд легко перенести на другие платформы (например, Vercel)

---

### Настройка репозитория GitHub

#### 1️⃣ Сделайте Fork или клонируйте репозиторий

Откройте и сделайте Fork репозитория: [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ Настройка GitHub Secrets

Перейдите в настройки вашего репозитория GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Добавьте следующие секреты:

| Имя секрета             | Обязателен | Назначение                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | API-токен Cloudflare (требуются права Workers, D1 и Pages)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | ID аккаунта Cloudflare                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | Ключ для шифрования конфиденциальных данных (будет сгенерирован автоматически, если не указан)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | GitHub-токен для панели управления развёртыванием (нужен только при использовании панели управления, иначе пропустите) |

#### 3️⃣ Получение API-токена Cloudflare

**Получение API-токена:**

1. Перейдите в [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Нажмите **Create Token**
3. Выберите шаблон **Edit Cloudflare Workers**
4. **Добавьте дополнительные права**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (если используется раздельное развёртывание)
5. Нажмите **Continue to summary** → **Create Token**
6. **Скопируйте токен** и сохраните его в GitHub Secrets

![D1 Permission](./images/D1.png)

**Получение Account ID:**

1. Перейдите в [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Найдите **Account ID** на правой боковой панели
3. Нажмите, чтобы скопировать, и сохраните в GitHub Secrets

#### 4️⃣ (Опционально) Настройка панели управления развёртыванием

Если вы хотите использовать визуальную панель управления для переключения режимов авторазвёртывания, потребуется дополнительная настройка:

**Создание GitHub Personal Access Token:**

1. Перейдите в [GitHub Token Settings](https://github.com/settings/tokens)
2. Нажмите **Generate new token** → **Generate new token (classic)**
3. Укажите имя токена (например, `CloudPaste Deployment Control`)
4. Выберите права:
    - ✅ **repo** (Полный доступ к репозиторию)
    - ✅ **workflow** (Права на рабочие процессы)
5. Нажмите **Generate token**
6. Скопируйте токен и сохраните как секрет `ACTIONS_VAR_TOKEN`

**Использование панели управления:**

1. Перейдите на вкладку **Actions** репозитория
2. В левом списке рабочих процессов выберите **🎛️ Deployment Control Panel**
3. Нажмите **Run workflow** → **Run workflow** справа
4. Во всплывающем окне выберите способ развёртывания для включения/отключения
5. Нажмите **Run workflow**, чтобы применить настройки
6. После обновления состояния переключателя панель управления автоматически запустит соответствующий рабочий процесс развёртывания один раз (будет ли фактически выполнено развёртывание, определяется текущим состоянием переключателя)

---

### 🔄 Руководство по единому развёртыванию (рекомендуется)

#### Шаги развёртывания

1️⃣ **Настройте GitHub Secrets** (см. раздел настройки выше)

2️⃣ **Запустите рабочий процесс развёртывания**

Способ 1: Ручной запуск (рекомендуется для первого развёртывания)

- Перейдите на вкладку **Actions** репозитория
- Выберите **Deploy SPA CF Workers[一体化部署]** слева
- Нажмите **Run workflow** справа → выберите ветку `main` → **Run workflow**

Способ 2: Автоматический запуск

- Используйте панель управления развёртыванием для включения **SPA Unified Auto Deploy**
- После этого развёртывание будет запускаться автоматически при отправке кода в каталоги `frontend/` или `backend/` ветки `main`

> Примечание: При ручном запуске **Deploy SPA CF Workers[一体化部署]** со страницы Actions он **всегда выполнит развёртывание один раз независимо от переключателя авторазвёртывания**. Автоматическое поведение (по push или через панель управления) по-прежнему контролируется переключателем `SPA_DEPLOY`.

3️⃣ **Дождитесь завершения развёртывания**

Процесс развёртывания занимает около 3–5 минут. Рабочий процесс автоматически выполнит следующие шаги:

- ✅ Сборка статических ресурсов фронтенда
- ✅ Установка зависимостей бэкенда
- ✅ Создание/проверка базы данных D1
- ✅ Инициализация схемы базы данных
- ✅ Установка секрета шифрования
- ✅ Развёртывание в Cloudflare Workers

4️⃣ **Получение URL развёртывания**

После успешного развёртывания в журнале Actions появится вывод, подобный этому:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

Ваш CloudPaste успешно развёрнут! Перейдите по указанному выше URL для использования.

#### Развёртывание завершено

**Откройте ваше приложение:** `https://cloudpaste-spa.your-account.workers.dev`

**Настройка после развёртывания:**

1. База данных будет автоматически инициализирована при первом посещении
2. Войдите под учётной записью администратора по умолчанию:
    - Имя пользователя: `admin`
    - Пароль: `admin123`
3. **⚠️ Важно: Немедленно смените пароль администратора по умолчанию!**
4. Настройте ваше S3-совместимое хранилище в панели администратора
5. (Опционально) Привяжите собственный домен в панели Cloudflare Dashboard

**Краткие преимущества:**
- ✅ Единый источник для фронтенда и бэкенда, никаких проблем с CORS
- ✅ Навигационные запросы бесплатны, экономия затрат свыше 60%
- ✅ Развёртывание за один раз, простое управление

---

### 🔀 Руководство по раздельному развёртыванию

Если вы выбрали раздельное развёртывание, выполните следующие шаги:

#### Развёртывание бэкенда

1️⃣ **Настройте GitHub Secrets** (см. раздел настройки выше)

2️⃣ **Запустите развёртывание бэкенда**

Способ 1: Ручной запуск

- Перейдите на вкладку **Actions** репозитория
- Выберите **Deploy Backend CF Workers[Worker后端分离部署]** слева
- Нажмите **Run workflow** → **Run workflow**

Способ 2: Автоматический запуск

- Используйте панель управления развёртыванием для включения **Backend Separated Auto Deploy**
- Развёртывание будет запускаться автоматически при отправке кода в каталог `backend/`

3️⃣ **Дождитесь завершения развёртывания**

Рабочий процесс автоматически выполнит:

- ✅ Создание/проверка базы данных D1
- ✅ Инициализация схемы базы данных
- ✅ Установка секрета шифрования
- ✅ Развёртывание Worker в Cloudflare

4️⃣ **Запишите URL бэкенда**

После успешного развёртывания запишите URL вашего бэкенд-Worker:
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Важно: Запомните домен вашего бэкенда, он понадобится для развёртывания фронтенда!</span>**

#### Развёртывание фронтенда

##### Cloudflare Pages

1️⃣ **Запустите развёртывание фронтенда**

Способ 1: Ручной запуск

- Перейдите на вкладку **Actions** репозитория
- Выберите **Deploy Frontend CF Pages[Pages前端分离部署]** слева
- Нажмите **Run workflow** → **Run workflow**

Способ 2: Автоматический запуск

- Используйте панель управления развёртыванием для включения **Frontend Separated Auto Deploy**
- Развёртывание будет запускаться автоматически при отправке кода в каталог `frontend/`

> Примечание: При ручном запуске рабочих процессов развёртывания **Backend** или **Frontend** со страницы Actions они **всегда выполнят развёртывание один раз независимо от переключателя авторазвёртывания**. Автоматическое поведение управляется переключателями `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Настройте переменные окружения**

**Обязательный шаг: После развёртывания фронтенда необходимо вручную указать адрес бэкенда!**

1. Войдите в [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Перейдите в **Pages** → **cloudpaste-frontend**
3. Нажмите **Settings** → **Environment variables**
4. Добавьте переменную окружения:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: URL вашего бэкенд-Worker (например, `https://cloudpaste-backend.your-account.workers.dev`)
    - **Примечание**: Без завершающего `/`, рекомендуется собственный домен

**<span style="color:red">⚠️ Необходимо указать полный домен бэкенда в формате: https://xxxx.com</span>**

3️⃣ **Повторно разверните фронтенд**

**Важно: После настройки переменных окружения необходимо снова запустить рабочий процесс фронтенда!**

- Вернитесь в GitHub Actions
- Снова вручную запустите рабочий процесс **Deploy Frontend CF Pages**
- Это необходимо для загрузки конфигурации домена бэкенда

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Доступ к приложению**

URL развёртывания фронтенда: `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ Строго следуйте шагам, иначе загрузка домена бэкенда завершится ошибкой!</span>**

##### Vercel (Альтернатива)

Шаги развёртывания в Vercel:

1. Импортируйте проект GitHub в Vercel после создания Fork
2. Настройте параметры развёртывания:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Настройте переменные окружения:
    - Name: `VITE_BACKEND_URL`
    - Value: URL вашего бэкенд-Worker
4. Нажмите кнопку **Deploy** для развёртывания

**☝️ Выберите либо Cloudflare Pages, либо Vercel**

**<span style="color:red">⚠️ Предупреждение безопасности: Пожалуйста, немедленно смените пароль администратора по умолчанию после инициализации системы (имя пользователя: admin, пароль: admin123).</span>**

---

## Ручное развёртывание

CloudPaste поддерживает два способа ручного развёртывания: единое развёртывание (рекомендуется) и раздельное развёртывание.

### 🔄 Единое ручное развёртывание (рекомендуется)

Единое развёртывание размещает и фронтенд, и бэкенд на одном Cloudflare Worker, обеспечивая более простую настройку и меньшие затраты.

#### Шаг 1: Клонируйте репозиторий

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
```

#### Шаг 2: Соберите фронтенд

```bash
cd frontend
npm install
npm run build
cd ..
```

**Проверьте результат сборки:** Убедитесь, что каталог `frontend/dist` существует и содержит `index.html`

#### Шаг 3: Настройте бэкенд

```bash
cd backend
npm install
npx wrangler login
```

#### Шаг 4: Создайте базу данных D1

```bash
npx wrangler d1 create cloudpaste-db
```

Запишите `database_id` из вывода (например, `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Шаг 5: Инициализируйте базу данных

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### Шаг 6: Настройте `wrangler.spa.toml`

Отредактируйте файл `backend/wrangler.spa.toml` и укажите ID базы данных:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Шаг 7: Разверните в Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

После успешного развёртывания вы увидите URL вашего приложения:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### Развёртывание завершено!

**Откройте ваше приложение:** Перейдите по указанному выше URL для использования CloudPaste

**Настройка после развёртывания:**
1. База данных будет автоматически инициализирована при первом посещении
2. Войдите под учётной записью администратора по умолчанию (имя пользователя: `admin`, пароль: `admin123`)
3. **⚠️ Немедленно смените пароль администратора по умолчанию!**
4. Настройте S3-совместимый сервис хранения в панели администратора
5. (Опционально) Привяжите собственный домен в Cloudflare Dashboard

**<span style="color:red">⚠️ Предупреждение безопасности: Пожалуйста, немедленно смените пароль администратора по умолчанию после инициализации системы.</span>**

---

### 🔀 Раздельное ручное развёртывание

Если вам нужно разворачивать и управлять фронтендом и бэкендом независимо, выберите способ раздельного развёртывания.

#### Ручное развёртывание бэкенда

1. Клонируйте репозиторий

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
```

2. Установите зависимости

   ```bash
   npm install
   ```

3. Войдите в Cloudflare

   ```bash
   npx wrangler login
   ```

4. Создайте базу данных D1

   ```bash
   npx wrangler d1 create cloudpaste-db
   ```

   Запишите ID базы данных из вывода.

5. Измените конфигурацию `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Разверните Worker

   ```bash
   npx wrangler deploy
   ```

   Запишите URL из вывода; это адрес вашего бэкенд-API.

7. Инициализируйте базу данных (автоматически)
   Перейдите по URL вашего Worker, чтобы запустить инициализацию:

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Важно: Запомните домен вашего бэкенда, он понадобится для развёртывания фронтенда!</span>**

#### Ручное развёртывание фронтенда

#### Cloudflare Pages

1. Подготовьте код фронтенда

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Настройте переменные окружения
   Создайте или измените файл `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Соберите проект фронтенда

   ```bash
   npm run build
   ```

   [Будьте внимательны при сборке!!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Разверните в Cloudflare Pages

   **Способ 1**: Через Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **Способ 2**: Через Cloudflare Dashboard

    1. Войдите в [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Выберите «Pages»
    3. Нажмите «Create a project» → «Direct Upload»
    4. Загрузите файлы из каталога `dist`
    5. Задайте имя проекта (например, «cloudpaste-frontend»)
    6. Нажмите «Save and Deploy»

#### Vercel

1. Подготовьте код фронтенда

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Установите и войдите в Vercel CLI

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Настройте переменные окружения так же, как для Cloudflare Pages
4. Соберите и разверните

   ```bash
   vercel --prod
   ```

   Следуйте подсказкам для настройки проекта.

---

## Руководство по развёртыванию CloudPaste на ClawCloud

#### 10 ГБ бесплатного трафика в месяц, подходит только для лёгкого использования

###### Шаг 1:

Ссылка для регистрации: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (без #AFF)
Банковская карта не требуется: если ваш аккаунт GitHub зарегистрирован более 180 дней назад, вы получаете $5 кредита каждый месяц.

###### Шаг 2:

После регистрации нажмите APP Launchpad на главной странице, затем нажмите create app в правом верхнем углу

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Шаг 3:

Сначала разверните бэкенд, как показано на рисунке (только для справки):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Хранилище данных бэкенда находится здесь:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Шаг 4:

Затем фронтенд, как показано на рисунке (только для справки):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Развёртывание завершено и готово к работе, при необходимости можно настроить собственные доменные имена

</details>

<details>
<summary><b>👉 Руководство по развёртыванию в Docker</b></summary>

### 📑 Содержание

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Развёртывание через командную строку Docker

### Развёртывание бэкенда в Docker

Бэкенд CloudPaste можно быстро развернуть с помощью официального образа Docker.

1. Создайте каталог для хранения данных

   ```bash
   mkdir -p sql_data
   ```

2. Запустите контейнер бэкенда

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   Запишите URL развёртывания (например, `http://your-server-ip:8787`), он понадобится при развёртывании фронтенда.

**<span style="color:red">⚠️ Совет по безопасности: Обязательно задайте собственный ENCRYPTION_SECRET и храните его в безопасности, так как этот ключ используется для шифрования конфиденциальных данных.</span>**

### Развёртывание фронтенда в Docker

Фронтенд использует Nginx для раздачи и настраивает адрес API бэкенда при запуске.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ Примечание: BACKEND_URL должен содержать полный URL (включая протокол http:// или https://)</span>**
**<span style="color:red">⚠️ Напоминание о безопасности: Пожалуйста, немедленно смените пароль администратора по умолчанию после инициализации системы (Имя пользователя: admin, Пароль: admin123).</span>**

### Обновление Docker-образа

При выходе новой версии проекта вы можете обновить развёртывание Docker следующими шагами:

1. Загрузите последние образы

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. Остановите и удалите старые контейнеры

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. Запустите новые контейнеры теми же командами run, что и выше (сохранив каталог данных и конфигурацию)

## Развёртывание в один клик с Docker Compose

Использование Docker Compose позволяет развернуть сервисы фронтенда и бэкенда в один клик — это самый простой рекомендуемый способ.

1. Создайте файл `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: dragon730/cloudpaste-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudpaste-network
    restart: unless-stopped

  backend:
    image: dragon730/cloudpaste-backend:latest
    environment:
      - NODE_ENV=production
      - PORT=8787
      - ENCRYPTION_SECRET=custom-key # Please modify this to your own security key
      - TASK_WORKER_POOL_SIZE=2
    volumes:
      - ./sql_data:/data # Data persistence
    ports:
      - "8787:8787" #"127.0.0.1:8787:8787"
    networks:
      - cloudpaste-network
    restart: unless-stopped

networks:
  cloudpaste-network:
    driver: bridge
```

2. Запустите сервисы

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Напоминание о безопасности: Пожалуйста, немедленно смените пароль администратора по умолчанию после инициализации системы (Имя пользователя: admin, Пароль: admin123).</span>**

3. Перейдите к сервисам

Фронтенд: `http://your-server-ip:80`
Бэкенд: `http://your-server-ip:8787`

### Обновление Docker Compose

Когда нужно обновиться до новой версии:

1. Загрузите последние образы

   ```bash
   docker-compose pull
   ```

2. Пересоздайте контейнеры с новыми образами (сохранив тома данных)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Совет: При изменении конфигурации может потребоваться создать резервную копию данных и отредактировать файл docker-compose.yml</span>**

### Пример обратного прокси Nginx

```nginx
server {
    listen 443 ssl;
    server_name paste.yourdomain.com;  # Replace with your domain name

    # SSL certificate configuration
    ssl_certificate     /path/to/cert.pem;  # Replace with certificate path
    ssl_certificate_key /path/to/key.pem;   # Replace with key path

    # Frontend proxy configuration
    location / {
        proxy_pass http://localhost:80;  # Docker frontend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # Backend API proxy configuration
    location /api {
        proxy_pass http://localhost:8787;  # Docker backend service address
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        client_max_body_size 0;

        # WebSocket support (if needed)
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
    }

    # WebDAV Configuration
    location /dav {
        proxy_pass http://localhost:8787/dav;  # Points to your backend service

        # WebDAV necessary headers
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

        # WebDAV method support
        proxy_pass_request_headers on;

        # Support all WebDAV methods
        proxy_method $request_method;

        # Necessary header processing
        proxy_set_header Destination $http_destination;
        proxy_set_header Overwrite $http_overwrite;

        # Handle large files
        client_max_body_size 0;

        # Timeout settings
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;
    }
}
```

**<span style="color:red">⚠️ Совет по безопасности: Рекомендуется настроить HTTPS и обратный прокси (например, Nginx) для повышения безопасности.</span>**

</details>

<details>
<summary><b>👉 Руководство по настройке Cross-Origin для S3</b></summary>

## Получение API R2 и настройка Cross-Origin

1. Войдите в Cloudflare Dashboard
2. Нажмите R2 Storage и создайте бакет.
3. Создайте API-токен
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Сохраните все данные после создания; они понадобятся позже
5. Настройте правила cross-origin: нажмите на соответствующий бакет, перейдите в Settings и отредактируйте политику CORS, как показано ниже:

```json
[
  {
    "AllowedOrigins": ["http://localhost:3000", "https://replace-with-your-frontend-domain"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE", "HEAD"],
    "AllowedHeaders": ["*"],
    "ExposeHeaders": ["ETag"],
    "MaxAgeSeconds": 3600
  }
]
```

## Получение API B2 и настройка Cross-Origin

1. Если у вас нет аккаунта B2, сначала [зарегистрируйтесь](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted), затем создайте бакет.
   ![B2账号注册](./images/B2/B2-1.png)
2. Нажмите Application Key в боковой панели, нажмите Create Key и следуйте иллюстрации.
   ![B2key](./images/B2/B2-2.png)
3. Настройте cross-origin для B2; настройка cross-origin в B2 более сложная, обратите внимание
   ![B2cors](./images/B2/B2-3.png)
4. Вы можете сначала попробовать варианты 1 или 2, перейти на страницу загрузки и проверить, работает ли загрузка. Если в консоли F12 появляются ошибки cross-origin, используйте вариант 3. Для постоянного решения сразу используйте вариант 3.

   ![B21](./images/B2/B2-4.png)

Что касается настройки варианта 3, поскольку панель не позволяет его настроить, необходимо выполнить настройку вручную, [скачав утилиту B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Подробнее см.: "https://docs.cloudreve.org/zh/usage/storage/b2".

После скачивания в соответствующем каталоге загрузки в CMD введите следующие команды:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Настройка в Windows — используйте ".\b2-windows.exe xxx",
Для Python CLI аналогично:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Замените <bucketName> на имя вашего бакета. Для `allowedOrigins` в разрешении cross-origin можно настроить под ваши нужды; здесь разрешены все.

5. Настройка cross-origin завершена

## Доступ к API MinIO и настройка Cross-Origin

1. **Развёртывание сервера MinIO**

   Используйте следующую конфигурацию Docker Compose (образец) для быстрого развёртывания MinIO:

   ```yaml
   version: "3"

   services:
     minio:
       image: minio/minio:RELEASE.2025-02-18T16-25-55Z
       container_name: minio-server
       command: server /data --console-address :9001 --address :9000
       environment:
         - MINIO_ROOT_USER=minioadmin # Admin username
         - MINIO_ROOT_PASSWORD=minioadmin # Admin password
         - MINIO_BROWSER=on
         - MINIO_SERVER_URL=https://minio.example.com # S3 API access URL
         - MINIO_BROWSER_REDIRECT_URL=https://console.example.com # Console access URL
       ports:
         - "9000:9000" # S3 API port
         - "9001:9001" # Console port
       volumes:
         - ./data:/data
         - ./certs:/root/.minio/certs # SSL certificates (if needed)
       restart: always
   ```

   Выполните `docker-compose up -d`, чтобы запустить сервис.

2. **Настройка обратного прокси (образец)**

   Чтобы MinIO работал корректно, особенно предпросмотр файлов, правильно настройте обратный прокси. Рекомендуемые настройки OpenResty/Nginx:

   **Обратный прокси для MinIO S3 API (minio.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9000;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # HTTP optimization
       proxy_http_version 1.1;
       proxy_set_header Connection "";  # Enable HTTP/1.1 keepalive

       # Critical: Resolve 403 errors & preview issues
       proxy_cache off;
       proxy_buffering off;
       proxy_request_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

   **Обратный прокси для консоли MinIO (console.example.com)**:

   ```nginx
   location / {
       proxy_pass http://127.0.0.1:9001;
       proxy_set_header Host $host;
       proxy_set_header X-Real-IP $remote_addr;
       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
       proxy_set_header X-Forwarded-Proto $scheme;

       # WebSocket support
       proxy_http_version 1.1;
       proxy_set_header Upgrade $http_upgrade;
       proxy_set_header Connection "upgrade";

       # Critical settings
       proxy_cache off;
       proxy_buffering off;

       # No file size limit
       client_max_body_size 0;
   }
   ```

3. **Перейдите в консоль для создания бакетов и Access Key**

   Подробную настройку см. в официальной документации:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Дополнительная настройка (опционально)**

   Allowed origins должен включать домен вашего фронтенда.  
   ![minio-2](./images/minio-2.png)

5. **Настройка MinIO в CloudPaste**

    - Войдите в панель администратора CloudPaste
    - Перейдите в «S3 Storage Settings» → «Add Storage Configuration»
    - Выберите «Other S3-compatible service» в качестве провайдера
    - Введите параметры:
        - Name: Пользовательское имя
        - Endpoint URL: URL сервиса MinIO (например, `https://minio.example.com`)
        - Bucket Name: Предварительно созданный бакет
        - Access Key ID: Ваш Access Key
        - Secret Key: Ваш Secret Key
        - Region: Оставить пустым
        - Path-Style Access: ОБЯЗАТЕЛЬНО ВКЛЮЧИТЬ!
    - Нажмите «Test Connection» для проверки
    - Сохраните настройки

6. **Устранение неполадок**

    - **Примечание**: При использовании CDN Cloudflare может потребоваться добавить `proxy_set_header Accept-Encoding "identity"`, а также учитывать вопросы кэширования. Рекомендуется использовать только DNS-разрешение.
    - **Ошибка 403**: Убедитесь, что обратный прокси содержит `proxy_cache off` и `proxy_buffering off`
    - **Проблемы с предпросмотром**: Проверьте корректность значений `MINIO_SERVER_URL` и `MINIO_BROWSER_REDIRECT_URL`
    - **Сбои загрузки**: Проверьте настройки CORS; allowed origins должен включать домен фронтенда
    - **Консоль недоступна**: Проверьте конфигурацию WebSocket, особенно `Connection "upgrade"`

## Скоро появятся новые конфигурации для S3......

</details>

<details>
<summary><b>👉 Руководство по настройке WebDAV</b></summary>

## Руководство по настройке и использованию WebDAV

CloudPaste предоставляет простую поддержку протокола WebDAV, позволяя монтировать хранилища как сетевые диски для удобного доступа и управления файлами напрямую через файловые менеджеры.

### Основная информация о сервисе WebDAV

- **Базовый URL WebDAV**: `https://your-backend-domain/dav`
- **Поддерживаемые методы аутентификации**:
    - Базовая аутентификация (имя пользователя+пароль)
- **Поддерживаемые типы прав**:
    - Учётные записи администраторов — полные права на операции
    - API-ключи — требуется включённое право монтирования (mount_permission)

### Настройка прав

#### 1. Доступ через учётную запись администратора

Используйте учётную запись и пароль администратора для прямого доступа к сервису WebDAV:

- **Имя пользователя**: Имя пользователя администратора
- **Пароль**: Пароль администратора

#### 2. Доступ по API-ключу (рекомендуется)

Для более безопасного доступа рекомендуется создать отдельный API-ключ:

1. Войдите в интерфейс управления
2. Перейдите в «API Key Management»
3. Создайте новый API-ключ, **убедитесь, что «Mount Permission» включено**
4. Способ использования:
    - **Имя пользователя**: Значение API-ключа
    - **Пароль**: То же значение API-ключа, что и имя пользователя

### Настройка обратного прокси NGINX

При использовании NGINX в качестве обратного прокси необходимо добавить специальную конфигурацию WebDAV, чтобы все методы WebDAV работали корректно:

```nginx
# WebDAV Configuration
location /dav {
    proxy_pass http://localhost:8787;  # Points to your backend service

    # WebDAV necessary headers
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    # WebDAV method support
    proxy_pass_request_headers on;

    # Support all WebDAV methods
    proxy_method $request_method;

    # Necessary header processing
    proxy_set_header Destination $http_destination;
    proxy_set_header Overwrite $http_overwrite;

    # Handle large files
    client_max_body_size 0;

    # Timeout settings
    proxy_connect_timeout 3600s;
    proxy_send_timeout 3600s;
    proxy_read_timeout 3600s;
}
```

### Частые проблемы и решения

1. **Проблемы с подключением**:

    - Убедитесь, что формат URL WebDAV указан верно
    - Проверьте действительность учётных данных аутентификации
    - Проверьте, есть ли у API-ключа право монтирования

2. **Ошибки прав доступа**:

    - Убедитесь, что у учётной записи есть необходимые права
    - Учётные записи администраторов должны иметь полные права
    - Для API-ключей право монтирования должно быть явно включено

3. **⚠️⚠️ Проблемы с загрузкой по WebDAV**:

    - Размер загрузки для WebDAV, развёрнутого в Workers, может быть ограничен правилами CDN CF примерно до 100 МБ, что приводит к ошибке 413.
    - При развёртывании в Docker просто следите за настройкой прокси nginx — подойдёт любой режим загрузки

</details>

## 🔧 Стек технологий

### Фронтенд

- **Фреймворк**: Vue.js 3 + Vite
- **Стилизация**: TailwindCSS
- **Редактор**: Vditor
- **Интернационализация**: Vue-i18n
- **Графики**: Chart.js + Vue-chartjs

### Бэкенд

- **Среда выполнения**: Cloudflare Workers
- **Фреймворк**: Hono
- **База данных**: Cloudflare D1 (SQLite)
- **Хранилище**: Несколько S3-совместимых сервисов (поддержка R2, B2, AWS S3)
- **Аутентификация**: Токены JWT + API-ключи

## 💻 Разработка

### Документация API

[Документация API](Api-doc.md)

[Документация API прямой загрузки файлов на сервер](Api-s3_direct.md) — подробное описание интерфейса прямой загрузки файлов на сервер

### Локальная настройка для разработки

1. **Клонируйте репозиторий проекта**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **Настройка бэкенда**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **Настройка фронтенда**

   ```bash
   cd frontend
   npm install
   ```

4. **Настройка переменных окружения**

    - В каталоге `backend` создайте файл `wrangler.toml`, чтобы задать переменные окружения для разработки
    - В каталоге `frontend` настройте файл `.env.development`, чтобы задать переменные окружения фронтенда

5. **Запуск серверов разработки**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### Структура проекта

```
CloudPaste/
├── frontend/                         # Frontend Vite + Vue 3 SPA
│   ├── src/
│   │   ├── api/                      # HTTP client & API services (no domain semantics)
│   │   ├── modules/                  # Domain modules layer (by business area)
│   │   │   ├── paste/                # Text sharing (editor / public view / admin)
│   │   │   ├── fileshare/            # File sharing (public page / admin)
│   │   │   ├── fs/                   # Mounted file system explorer (MountExplorer)
│   │   │   ├── upload/               # Upload controller & upload views
│   │   │   ├── storage-core/         # Storage drivers & Uppy wiring (low-level abstraction)
│   │   │   ├── security/             # Frontend auth bridge & Authorization header helpers
│   │   │   ├── pwa-offline/          # PWA offline queue & state
│   │   │   └── admin/                # Admin panel (dashboard / settings / key management, etc.)
│   │   ├── components/               # Reusable, cross-module UI components (no module imports)
│   │   ├── composables/              # Shared composition APIs (file-system / preview / upload, etc.)
│   │   ├── stores/                   # Pinia stores (auth / fileSystem / siteConfig, etc.)
│   │   ├── router/                   # Vue Router configuration (single entry for all views)
│   │   ├── pwa/                      # PWA state & installation prompts
│   │   ├── utils/                    # Utilities (clipboard / time / file icons, etc.)
│   │   ├── styles/                   # Global styles & Tailwind config entry
│   │   └── assets/                   # Static assets
│   ├── eslint.config.cjs             # Frontend ESLint config (including import boundaries)
│   ├── vite.config.js                # Vite build configuration
│   └── package.json
├── backend/                          # Backend (Cloudflare Workers / Docker runtime)
│   ├── src/
│   │   ├── routes/                   # HTTP routing layer (fs / files / pastes / admin / system, etc.)
│   │   │   ├── fs/                   # Mount FS APIs (list / read / write / search / share)
│   │   │   ├── files/                # File sharing APIs (public / protected)
│   │   │   ├── pastes/               # Text sharing APIs (public / protected)
│   │   │   ├── adminRoutes.js        # Generic admin routes
│   │   │   ├── apiKeyRoutes.js       # API key management routes
│   │   │   ├── mountRoutes.js        # Mount configuration routes
│   │   │   ├── systemRoutes.js       # System settings & dashboard stats
│   │   │   └── fsRoutes.js           # Unified FS entry aggregation
│   │   ├── services/                 # Domain services (pastes / files / system / apiKey, etc.)
│   │   ├── security/                 # Auth + authorization (AuthService / securityContext / authorize / policies)
│   │   ├── webdav/                   # WebDAV implementation & path handling
│   │   ├── storage/                  # Storage abstraction (S3 drivers, mount manager, file system ops)
│   │   ├── repositories/             # Data access layer (D1 + SQLite repositories)
│   │   ├── cache/                    # Cache & invalidation (mainly FS)
│   │   ├── constants/                # Constants (ApiStatus / Permission / DbTables / UserType, etc.)
│   │   ├── http/                     # Unified error types & response helpers
│   │   └── utils/                    # Utilities (common / crypto / environment, etc.)
│   ├── schema.sql                    # D1 / SQLite schema bootstrap
│   ├── wrangler.toml                 # Cloudflare Workers / D1 configuration
│   └── package.json
├── docs/                             # Architecture & design docs
│   ├── frontend-architecture-implementation.md    # Frontend layering & modules/* design
│   ├── frontend-architecture-optimization-plan.md # Frontend optimization plan (Phase 2/3)
│   ├── auth-permissions-design.md                # Auth & permissions system design
│   └── backend-error-handling-refactor.md        # Backend error handling refactor design
├── docker/                           # Docker & Compose deployment configs
├── images/                           # Screenshots used in README
├── Api-doc.md                        # API overview
├── Api-s3_direct.md                  # S3 direct upload API docs
└── README.md                         # Main project README
```

### Пользовательская сборка Docker

Если вы хотите настроить Docker-образы под себя или отладить их во время разработки, выполните ручную сборку по следующим шагам:

1. **Сборка образа бэкенда**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudpaste-backend:custom
   ```

2. **Сборка образа фронтенда**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
   ```

3. **Docker Compose для среды разработки**

   Создайте файл `docker-compose.dev.yml`:

   ```yaml
   version: "3.8"

   services:
     frontend:
       build:
         context: .
         dockerfile: docker/frontend/Dockerfile
       environment:
         - BACKEND_URL=http://backend:8787
       ports:
         - "80:80"
       depends_on:
         - backend

     backend:
       build:
         context: .
         dockerfile: docker/backend/Dockerfile
       environment:
         - NODE_ENV=development
         - RUNTIME_ENV=docker
         - PORT=8787
         - ENCRYPTION_SECRET=dev_secret_key
       volumes:
         - ./sql_data:/data
       ports:
         - "8787:8787"
   ```

   Запустите среду разработки:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Лицензия

Apache License 2.0

Этот проект распространяется под лицензией Apache License 2.0 — подробности см. в файле [LICENSE](LICENSE).

## ❤️ Вклад в проект
- **Спонсорство**: Поддерживать проект непросто. Если проект вам нравится, вы можете немного поддержать автора. Каждая частичка вашей поддержки мотивирует меня двигаться дальше~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **Спонсоры**: Огромное спасибо следующим спонсорам за поддержку этого проекта!!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **Контрибьюторы**: Спасибо следующим контрибьюторам за бескорыстный вклад в этот проект!

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**Если вы считаете проект хорошим, надеюсь, вы поставите бесплатную звезду ✨✨, большое спасибо!**
