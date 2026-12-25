# CloudHarbor 📋
> **CloudHarbor** является производным проектом от CloudPaste (исходный проект больше не поддерживается). См. [`ATTRIBUTION.md`](ATTRIBUTION.md).


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Бессерверный инструмент для управления файлами и публикации Markdown с агрегацией нескольких хранилищ, онлайн-предпросмотром более 30 форматов файлов и монтированием WebDAV</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Скриншоты</a> •
  <a href="#-features">✨ Возможности</a> •
  <a href="#-deployment-guide">🚀 Руководство по развёртыванию</a> •
  <a href="#-tech-stack">🔧 Технологический стек</a> •
  <a href="#-development">💻 Разработка</a> •
  <a href="#-license">📄 Лицензия</a>
</p>

## 📸 Скриншоты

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

- **Граничные вычисления (Edge Computing)**: Основан на Cloudflare Workers, WorkFlow и базе данных D1 с более чем 300 узлами по всему миру для быстрого отклика
- **Нулевое обслуживание**: Не требуется администрирование серверов, автоматическое масштабирование, оплата по запросам
- **Единое развёртывание**: Фронтенд и бэкенд упакованы в один Worker — экономия времени и усилий
- **Раздельное развёртывание**: Опциональное разделение фронтенда и бэкенда для гибкой настройки под ваши задачи

### Поддержка множества хранилищ

- **Совместимость с S3**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO и др.
- **Интеграция облачных хранилищ**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (только чтение) и др.
- **Локальное хранилище**: При развёртывании в Docker поддерживается локальная файловая система
- **Умная загрузка**: Предподписанная прямая загрузка с фронтенда + потоковая загрузка + фрагментированная загрузка с возобновлением и отображением прогресса в реальном времени, минимизирующая ограничения CF
- **Предпросмотр файлов**: Прямой предпросмотр более 30 форматов (изображения, видео, аудио, PDF, Office, код, электронные книги и др.); остальные форматы можно просматривать через внешний IFrame с помощью [KKFileview](https://github.com/kekingcn/kkFileView)
- **Запланированные задачи**: Поддержка автоматических задач: очистка сессий загрузки, синхронизация хранилищ, перестроение поискового индекса и др.
- **Единое управление**: Визуальная настройка нескольких хранилищ и гибкое переключение источника по умолчанию

### Мощный Markdown-редактор

- **Интеграция Vditor**: Поддержка GitHub-стиля Markdown, математических формул, блок-схем и интеллект-карт
- **Предпросмотр в реальном времени**: Удобное редактирование в режиме WYSIWYG
- **Экспорт в разные форматы**: Экспорт в один клик в PDF, HTML, PNG и Word
- **Безопасный обмен**: Защита паролем, срок действия и ограничение числа просмотров
- **Прямые Raw-ссылки**: Аналогично GitHub Raw, удобно для размещения файлов конфигурации

### Поддержка протокола WebDAV

- **Стандартный протокол**: Поддерживает монтирование в качестве сетевого диска в любом WebDAV-клиенте
- **Полный набор операций**: Создание каталогов, загрузка, удаление, переименование и перемещение файлов
- **Управление правами**: Авторизация по API-ключу и гибкий контроль доступа
- **Оптимизация кэширования**: Настраиваемый TTL для снижения числа запросов к исходному хранилищу

### Гибкое управление правами доступа

- **API-ключи**: Создание ключей чтения/записи с набором прав, привязанных к конкретным путям хранилища
- **Контроль срока действия**: Пользовательский срок, автоматическое истечение и ручной отзыв
- **JWT-аутентификация**: Надёжная система аутентификации администраторов
- **Поддержка PWA**: Можно установить как настольное приложение и использовать офлайн

### Несколько способов развёртывания

- **Автоматическое развёртывание**: Развёртывание в один клик через GitHub Actions с автоматическим запуском
- **Ручное развёртывание**: Развёртывание через Wrangler CLI — гибко и предсказуемо
- **Развёртывание в Docker**: Образы фронтенда и бэкенда + запуск в один клик через Docker Compose
- **Мультиплатформенность**: Поддерживает Cloudflare, Vercel, ClawCloud, HuggingFace и др.

## 🚀 Руководство по развёртыванию

### Предварительные требования

Перед началом развёртывания убедитесь, что у вас подготовлено следующее:

- [ ] Аккаунт [Cloudflare](https://dash.cloudflare.com) (обязательно)
- [ ] При использовании R2: активируйте сервис **Cloudflare R2** и создайте бакет (требуется привязка способа оплаты)
- [ ] При использовании Vercel: зарегистрируйте аккаунт [Vercel](https://vercel.com)
- [ ] Параметры подключения для других S3-хранилищ:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Приведённое ниже руководство может быть устаревшим. Актуальные подробности см. в [онлайн-документации по развёртыванию cloudharbor](https://your-docs.example.com).**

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
- [ClawCloud CloudHarbor Deployment Tutorial](#ClawCloud-CloudHarbor-Deployment-Tutorial)

---

## Автоматическое развёртывание через GitHub Actions

GitHub Actions позволяет автоматически разворачивать приложение после отправки кода. CloudHarbor предлагает две архитектуры развёртывания на выбор.

### Выбор архитектуры развёртывания

#### 🔄 Единое развёртывание (Рекомендуется)

**Фронтенд и бэкенд разворачиваются в одном Cloudflare Worker**

✨ **Преимущества:**
- **Один источник (Same Origin)** — отсутствие проблем с CORS и более простая настройка
- **Ниже расходы** — навигационные запросы бесплатны, экономия свыше 60% по сравнению с раздельным развёртыванием
- **Проще развёртывание** — фронтенд и бэкенд разворачиваются за один раз без управления несколькими сервисами
- **Выше производительность** — фронтенд и бэкенд в одном Worker обеспечивают более быстрый отклик

#### 🔀 Раздельное развёртывание

**Бэкенд разворачивается в Cloudflare Workers, фронтенд — в Cloudflare Pages**

✨ **Преимущества:**
- **Гибкое управление** — независимое развёртывание без взаимного влияния
- **Командная работа** — фронтенд и бэкенд могут поддерживаться разными командами
- **Масштабируемость** — фронтенд легко перенести на другие платформы (например, Vercel)

---

### Настройка репозитория GitHub

#### 1️⃣ Сделайте Fork или клонируйте репозиторий

Перейдите и сделайте Fork репозитория: [https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ Настройте GitHub Secrets

Откройте настройки вашего репозитория GitHub: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Добавьте следующие секреты:

| Имя Secret              | Обязательно | Назначение                                                                                     |
| ----------------------- | ----------- | ---------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅          | API-токен Cloudflare (требуются права Workers, D1 и Pages)                                     |
| `CLOUDFLARE_ACCOUNT_ID` | ✅          | ID аккаунта Cloudflare                                                                         |
| `ENCRYPTION_SECRET`     | ❌          | Ключ шифрования конфиденциальных данных (если не указан, будет сгенерирован автоматически)     |
| `ACTIONS_VAR_TOKEN`     | ✅          | GitHub Token для панели управления развёртыванием (нужен только при использовании этой панели) |

#### 3️⃣ Получите Cloudflare API Token

**Получение API-токена:**

1. Перейдите в [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Нажмите **Create Token**
3. Выберите шаблон **Edit Cloudflare Workers**
4. **Добавьте дополнительные права**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (если используете раздельное развёртывание)
5. Нажмите **Continue to summary** → **Create Token**
6. **Скопируйте токен** и сохраните его в GitHub Secrets

![D1 Permission](./images/D1.png)

**Получение Account ID:**

1. Перейдите в [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Найдите **Account ID** в правой боковой панели
3. Нажмите, чтобы скопировать, и сохраните в GitHub Secrets

#### 4️⃣ (Необязательно) Настройка панели управления развёртыванием

Если вы хотите управлять переключателями автодеплоя через визуальную панель, выполните дополнительную настройку:

**Создайте GitHub Personal Access Token:**

1. Перейдите в [GitHub Token Settings](https://github.com/settings/tokens)
2. Нажмите **Generate new token** → **Generate new token (classic)**
3. Задайте имя токена (например, `CloudHarbor Deployment Control`)
4. Выберите права:
    - ✅ **repo** (полный доступ к репозиторию)
    - ✅ **workflow** (права на рабочие процессы)
5. Нажмите **Generate token**
6. Скопируйте токен и сохраните как Secret `ACTIONS_VAR_TOKEN`

**Использование панели управления:**

1. Откройте вкладку **Actions** в репозитории
2. В списке workflow слева нажмите **🎛️ Deployment Control Panel**
3. Справа нажмите **Run workflow** → **Run workflow**
4. В открывшемся окне выберите способ развёртывания для включения/отключения
5. Нажмите **Run workflow** для применения настроек
6. После обновления переключателя панель автоматически один раз запустит соответствующий workflow развёртывания (выполнится ли сам деплой, зависит от текущего состояния переключателя)

---

### 🔄 Руководство по единому развёртыванию (Рекомендуется)

#### Шаги развёртывания

1️⃣ **Настройте GitHub Secrets** (см. раздел выше)

2️⃣ **Запустите workflow развёртывания**

Способ 1: Ручной запуск (рекомендуется для первого развёртывания)

- Откройте вкладку **Actions** в репозитории
- Слева нажмите **Deploy SPA CF Workers[一體化部署]**
- Справа нажмите **Run workflow** → выберите ветку `main` → **Run workflow**

Способ 2: Автоматический запуск

- В панели управления развёртыванием включите **SPA Unified Auto Deploy**
- После этого деплой будет запускаться автоматически при отправке изменений в `frontend/` или `backend/` в ветку `main`

> Примечание: при ручном запуске **Deploy SPA CF Workers[一體化部署]** со страницы Actions деплой **всегда выполнится один раз независимо от переключателя автодеплоя**. Автоматическое поведение (по push или из панели управления) по-прежнему управляется переключателем `SPA_DEPLOY`.

3️⃣ **Дождитесь завершения развёртывания**

Процесс занимает около 3–5 минут. Workflow автоматически выполнит:

- ✅ Сборку статических файлов фронтенда
- ✅ Установку зависимостей бэкенда
- ✅ Создание/проверку базы данных D1
- ✅ Инициализацию схемы базы данных
- ✅ Настройку ключа шифрования
- ✅ Развёртывание в Cloudflare Workers

4️⃣ **Получите URL развёртывания**

После успешного развёртывания в логах Actions появится строка вида:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

Ваш CloudHarbor успешно развёрнут! Откройте указанный URL, чтобы начать работу.

#### Развёртывание завершено

**Откройте приложение:** `https://cloudharbor-spa.your-account.workers.dev`

**Настройка после развёртывания:**

1. При первом посещении база данных инициализируется автоматически
2. Войдите с учётной записью администратора по умолчанию:
    - Логин: `admin`
    - Пароль: `admin123`
3. **⚠️ Важно: немедленно смените пароль администратора по умолчанию!**
4. Настройте S3-совместимое хранилище в панели администратора
5. (Необязательно) Привяжите собственный домен в Cloudflare Dashboard

**Кратко о преимуществах:**
- ✅ Единый источник для фронтенда и бэкенда, никаких проблем с CORS
- ✅ Навигационные запросы бесплатны — экономия более 60%
- ✅ Развёртывание за один шаг, простое управление

---

### 🔀 Руководство по раздельному развёртыванию

Если вы выбрали раздельное развёртывание, выполните следующие шаги:

#### Развёртывание бэкенда

1️⃣ **Настройте GitHub Secrets** (см. раздел выше)

2️⃣ **Запустите развёртывание бэкенда**

Способ 1: Ручной запуск

- Откройте вкладку **Actions** в репозитории
- Слева нажмите **Deploy Backend CF Workers[Worker後端分離部署]**
- Нажмите **Run workflow** → **Run workflow**

Способ 2: Автоматический запуск

- В панели управления включите **Backend Separated Auto Deploy**
- Развёртывание будет запускаться автоматически при отправке изменений в каталог `backend/`

3️⃣ **Дождитесь завершения развёртывания**

Workflow автоматически выполнит:

- ✅ Создание/проверку базы данных D1
- ✅ Инициализацию схемы базы данных
- ✅ Настройку ключа шифрования
- ✅ Развёртывание Worker в Cloudflare

4️⃣ **Сохраните URL бэкенда**

После успешного развёртывания запишите URL вашего Worker-бэкенда:
`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Важно: сохраните домен бэкенда, он понадобится для развёртывания фронтенда!</span>**

#### Развёртывание фронтенда

##### Cloudflare Pages

1️⃣ **Запустите развёртывание фронтенда**

Способ 1: Ручной запуск

- Откройте вкладку **Actions** в репозитории
- Слева нажмите **Deploy Frontend CF Pages[Pages前端分離部署]**
- Нажмите **Run workflow** → **Run workflow**

Способ 2: Автоматический запуск

- В панели управления включите **Frontend Separated Auto Deploy**
- Развёртывание будет запускаться автоматически при отправке изменений в каталог `frontend/`

> Примечание: при ручном запуске workflow **Backend** или **Frontend** со страницы Actions они **всегда выполнят деплой один раз независимо от переключателя автодеплоя**. Автоматическое поведение регулируется переключателями `BACKEND_DEPLOY` / `FRONTEND_DEPLOY`.

2️⃣ **Настройте переменные окружения**

**Обязательный шаг: после развёртывания фронтенда необходимо вручную указать адрес бэкенда!**

1. Войдите в [Cloudflare Dashboard](https://dash.cloudflare.com/)
2. Перейдите в **Pages** → **cloudharbor-frontend**
3. Нажмите **Settings** → **Environment variables**
4. Добавьте переменную окружения:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: URL вашего Worker-бэкенда (например, `https://cloudharbor-backend.your-account.workers.dev`)
    - **Примечание**: без завершающего `/`, рекомендуется собственный домен

**<span style="color:red">⚠️ Необходимо указать полный домен бэкенда в формате: https://xxxx.com</span>**

3️⃣ **Повторно разверните фронтенд**

**Важно: после настройки переменных окружения нужно ещё раз запустить workflow фронтенда!**

- Вернитесь в GitHub Actions
- Вручную запустите workflow **Deploy Frontend CF Pages** повторно
- Это необходимо для подгрузки конфигурации домена бэкенда

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Откройте приложение**

URL развёрнутого фронтенда: `https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ Строго следуйте этим шагам, иначе загрузка домена бэкенда завершится ошибкой!</span>**

##### Vercel (Альтернатива)

Шаги развёртывания на Vercel:

1. Импортируйте форкнутый GitHub-проект в Vercel
2. Настройте параметры сборки:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Настройте переменные окружения:
    - Name: `VITE_BACKEND_URL`
    - Value: URL вашего Worker-бэкенда
4. Нажмите кнопку **Deploy** для развёртывания

**☝️ Выберите Cloudflare Pages или Vercel**

**<span style="color:red">⚠️ Предупреждение о безопасности: немедленно измените пароль администратора по умолчанию после инициализации системы (логин: admin, пароль: admin123).</span>**

---

## Ручное развёртывание

CloudHarbor поддерживает два способа ручного развёртывания: единое (рекомендуется) и раздельное.

### 🔄 Единое ручное развёртывание (Рекомендуется)

Единое развёртывание размещает фронтенд и бэкенд в одном Cloudflare Worker, обеспечивая простоту настройки и меньшие расходы.

#### Шаг 1: Клонируйте репозиторий

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### Шаг 2: Соберите фронтенд

```bash
cd frontend
npm install
npm run build
cd ..
```

**Проверьте результат сборки:** убедитесь, что существует каталог `frontend/dist` и в нём есть `index.html`

#### Шаг 3: Настройте бэкенд

```bash
cd backend
npm install
npx wrangler login
```

#### Шаг 4: Создайте базу данных D1

```bash
npx wrangler d1 create cloudharbor-db
```

Запишите `database_id` из вывода (например, `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Шаг 5: Инициализируйте базу данных

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### Шаг 6: Настройте wrangler.spa.toml

Откройте `backend/wrangler.spa.toml` и укажите ID базы данных:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Шаг 7: Разверните в Cloudflare Workers

```bash
npx wrangler deploy --config wrangler.spa.toml
```

После успешного развёртывания вы увидите URL приложения:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### Развёртывание завершено!

**Откройте приложение:** перейдите по указанному выше URL, чтобы начать работу с CloudHarbor

**Настройка после развёртывания:**
1. База данных инициализируется автоматически при первом посещении
2. Войдите с учётной записью администратора по умолчанию (логин: `admin`, пароль: `admin123`)
3. **⚠️ Немедленно смените пароль администратора по умолчанию!**
4. Настройте S3-совместимое хранилище в панели администратора
5. (Необязательно) Привяжите собственный домен в Cloudflare Dashboard

**<span style="color:red">⚠️ Предупреждение о безопасности: немедленно измените пароль администратора по умолчанию после инициализации системы.</span>**

---

### 🔀 Раздельное ручное развёртывание

Если вам нужно разворачивать и сопровождать фронтенд и бэкенд независимо, выберите раздельное развёртывание.

#### Ручное развёртывание бэкенда

1. Клонируйте репозиторий

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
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
   npx wrangler d1 create cloudharbor-db
   ```

   Запишите ID базы данных из вывода.

5. Обновите конфигурацию `wrangler.toml`

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Разверните Worker

   ```bash
   npx wrangler deploy
   ```

   Запишите URL из вывода — это адрес вашего API бэкенда.

7. Инициализация базы данных (автоматически)
   Откройте URL вашего Worker, чтобы запустить инициализацию:

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Важно: сохраните домен бэкенда, он понадобится для развёртывания фронтенда!</span>**

#### Ручное развёртывание фронтенда

#### Cloudflare Pages

1. Подготовьте код фронтенда

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Настройте переменные окружения
   Создайте или измените файл `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Соберите проект фронтенда

   ```bash
   npm run build
   ```

   [Будьте внимательны при сборке! !](https://github.com/ozuijoy/cloudharbor/issues)

4. Разверните в Cloudflare Pages

   **Способ 1**: Через Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **Способ 2**: Через Cloudflare Dashboard

    1. Войдите в [Cloudflare Dashboard](https://dash.cloudflare.com/)
    2. Выберите «Pages»
    3. Нажмите «Create a project» → «Direct Upload»
    4. Загрузите файлы из каталога `dist`
    5. Укажите имя проекта (например, «cloudharbor-frontend»)
    6. Нажмите «Save and Deploy»

#### Vercel

1. Подготовьте код фронтенда

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Установите и авторизуйтесь в Vercel CLI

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

## Руководство по развёртыванию CloudHarbor на ClawCloud

#### 10 ГБ бесплатного трафика в месяц, подходит только для лёгкой нагрузки

###### Шаг 1:

Ссылка для регистрации: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (без #AFF)
Банковская карта не требуется: если вашему аккаунту GitHub больше 180 дней, вы получаете $5 кредита каждый месяц.

###### Шаг 2:

После регистрации нажмите APP Launchpad на главной странице, затем нажмите `create app` в правом верхнем углу

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Шаг 3:

Сначала разверните бэкенд, как показано на рисунке (только для справки):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Хранилище данных бэкенда настраивается здесь:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Шаг 4:

Затем фронтенд, как показано на рисунке (только для справки):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Развёртывание завершено и готово к работе; при необходимости можно подключить собственные домены

</details>

<details>
<summary><b>👉 Руководство по развёртыванию в Docker</b></summary>

### 📑 Содержание

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Развёртывание из командной строки Docker

### Развёртывание бэкенда в Docker

Бэкенд CloudHarbor можно быстро развернуть с помощью официального Docker-образа.

1. Создайте каталог для хранения данных

   ```bash
   mkdir -p sql_data
   ```

2. Запустите контейнер бэкенда

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   Запишите URL развёртывания (например, `http://your-server-ip:8787`) — он понадобится при развёртывании фронтенда.

**<span style="color:red">⚠️ Совет по безопасности: обязательно задайте собственный ENCRYPTION_SECRET и храните его в надёжном месте, так как этот ключ шифрует конфиденциальные данные.</span>**

### Развёртывание фронтенда в Docker

Фронтенд обслуживается через Nginx и принимает адрес API бэкенда при запуске.

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ Примечание: BACKEND_URL должен содержать полный URL (включая протокол http:// или https://)</span>**
**<span style="color:red">⚠️ Напоминание о безопасности: немедленно измените пароль администратора по умолчанию после инициализации системы (Логин: admin, Пароль: admin123).</span>**

### Обновление Docker-образов

При выходе новой версии обновите развёртывание Docker следующими шагами:

1. Загрузите последние образы

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. Остановите и удалите старые контейнеры

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. Запустите новые контейнеры теми же командами, что и выше (каталог данных и настройки сохранятся)

## Развёртывание в один клик через Docker Compose

Docker Compose позволяет развернуть фронтенд и бэкенд одной командой — это самый простой рекомендуемый способ.

1. Создайте файл `docker-compose.yml`

```yaml
version: "3.8"

services:
  frontend:
    image: ozuijoy/cloudharbor-frontend:latest
    environment:
      - BACKEND_URL=https://xxx.com # Fill in the backend service address
    ports:
      - "8080:80" #"127.0.0.1:8080:80"
    depends_on:
      - backend # Depends on backend service
    networks:
      - cloudharbor-network
    restart: unless-stopped

  backend:
    image: ozuijoy/cloudharbor-backend:latest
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
      - cloudharbor-network
    restart: unless-stopped

networks:
  cloudharbor-network:
    driver: bridge
```

2. Запустите сервисы

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Напоминание о безопасности: немедленно измените пароль администратора по умолчанию после инициализации системы (Логин: admin, Пароль: admin123).</span>**

3. Откройте сервисы

Фронтенд: `http://your-server-ip:80`
Бэкенд: `http://your-server-ip:8787`

### Обновление через Docker Compose

Чтобы обновиться до новой версии:

1. Загрузите последние образы

   ```bash
   docker-compose pull
   ```

2. Пересоздайте контейнеры из новых образов (тома данных сохраняются)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Совет: при изменении конфигурации рекомендуется сделать резервную копию данных и обновить docker-compose.yml</span>**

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

        # Upload settings (important for large files)
        # - client_max_body_size 0    : no request body size limit
        # - proxy_request_buffering off: stream the request body to the backend instead of
        #                               buffering the whole file on disk first
        # - long timeouts             : a slow link needs far more than nginx's 60s default
        client_max_body_size 0;
        proxy_request_buffering off;
        proxy_buffering off;
        client_body_timeout 3600s;
        proxy_connect_timeout 3600s;
        proxy_send_timeout 3600s;
        proxy_read_timeout 3600s;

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

**<span style="color:red">⚠️ Совет по безопасности: рекомендуется настроить HTTPS и обратный прокси (например, Nginx) для повышения безопасности.</span>**

</details>

<details>
<summary><b>👉 Руководство по настройке S3 CORS</b></summary>

## Получение API R2 и настройка Cross-Origin

1. Войдите в Cloudflare Dashboard
2. Откройте R2 Storage и создайте бакет.
3. Создайте API token
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Сохраните все данные после создания — они понадобятся далее
5. Настройте правила Cross-Origin: откройте нужный бакет → Settings и отредактируйте политику CORS следующим образом:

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
   ![B2賬號註冊](./images/B2/B2-1.png)
2. Нажмите Application Key в боковой панели, затем Create Key и следуйте иллюстрации.
   ![B2key](./images/B2/B2-2.png)
3. Настройте Cross-Origin для B2; настройка CORS в B2 сложнее, будьте внимательны
   ![B2cors](./images/B2/B2-3.png)
4. Сначала можно попробовать варианты 1 или 2 и проверить загрузку на странице. Если в консоли F12 возникают ошибки Cross-Origin, используйте вариант 3. Для постоянного решения сразу используйте вариант 3.

   ![B21](./images/B2/B2-4.png)

Поскольку вариант 3 нельзя настроить через веб-панель, его нужно задать вручную, [скачав утилиту B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools). Подробнее см.: "https://docs.cloudreve.org/zh/usage/storage/b2".

После загрузки выполните в CMD в каталоге с файлом следующие команды:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

В Windows используйте `.\b2-windows.exe xxx`,
в Python CLI синтаксис аналогичен:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Замените `<bucketName>` на имя вашего бакета. В `allowedOrigins` можно указать нужные домены; в примере разрешены все.

5. Настройка Cross-Origin завершена

## Доступ к API MinIO и настройка Cross-Origin

1. **Разверните сервер MinIO**

   Используйте следующую конфигурацию Docker Compose (для справки), чтобы быстро развернуть MinIO:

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

   Выполните `docker-compose up -d` для запуска сервиса.

2. **Настройте обратный прокси (Справочно)**

   Чтобы MinIO работал корректно (особенно предпросмотр файлов), правильно настройте обратный прокси. Рекомендуемые параметры OpenResty/Nginx:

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

3. **Откройте консоль для создания бакетов и ключей доступа**

   Подробную информацию см. в официальной документации:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Дополнительная настройка (Необязательно)**

   Разрешённые источники должны включать домен вашего фронтенда.  
   ![minio-2](./images/minio-2.png)

5. **Настройте MinIO в CloudHarbor**

    - Войдите в панель администратора CloudHarbor
    - Перейдите в «S3 Storage Settings» → «Add Storage Configuration»
    - Выберите провайдера «Other S3-compatible service»
    - Заполните поля:
        - Name: произвольное имя
        - Endpoint URL: URL сервиса MinIO (например, `https://minio.example.com`)
        - Bucket Name: заранее созданный бакет
        - Access Key ID: ваш Access Key
        - Secret Key: ваш Secret Key
        - Region: оставить пустым
        - Path-Style Access: ОБЯЗАТЕЛЬНО ВКЛЮЧИТЬ!
    - Нажмите «Test Connection» для проверки
    - Сохраните настройки

6. **Устранение неполадок**

    - **Примечание**: при использовании CDN Cloudflare может потребоваться добавить `proxy_set_header Accept-Encoding "identity"`, а также учитывать кэширование. Рекомендуется использовать только DNS-разрешение.
    - **Ошибка 403**: убедитесь, что в обратном прокси указаны `proxy_cache off` и `proxy_buffering off`
    - **Проблемы предпросмотра**: проверьте корректность `MINIO_SERVER_URL` и `MINIO_BROWSER_REDIRECT_URL`
    - **Ошибки загрузки**: проверьте CORS — разрешённые источники должны включать домен фронтенда
    - **Консоль недоступна**: проверьте конфигурацию WebSocket, особенно `Connection "upgrade"`

## Другие руководства по настройке S3 появятся позже......

</details>

<details>
<summary><b>👉 Руководство по настройке WebDAV</b></summary>

## Руководство по настройке и использованию WebDAV

CloudHarbor предоставляет простую поддержку протокола WebDAV, позволяя монтировать хранилища как сетевые диски и удобно управлять файлами прямо из файлового менеджера.

### Основная информация о сервисе WebDAV

- **Базовый URL WebDAV**: `https://your-backend-domain/dav`
- **Поддерживаемые методы аутентификации**:
    - Базовая аутентификация (логин + пароль)
- **Поддерживаемые типы прав**:
    - Учётные записи администратора — полные права на операции
    - API-ключи — требуется включённое право монтирования (`mount_permission`)

### Настройка прав доступа

#### 1. Доступ через учётную запись администратора

Используйте логин и пароль администратора для прямого подключения к сервису WebDAV:

- **Логин**: имя пользователя администратора
- **Пароль**: пароль администратора

#### 2. Доступ по API-ключу (Рекомендуется)

Для более безопасного доступа рекомендуется создать отдельный API-ключ:

1. Войдите в панель управления
2. Перейдите в «API Key Management»
3. Создайте новый API-ключ и **обязательно включите «Mount Permission»**
4. Использование:
    - **Логин**: значение API-ключа
    - **Пароль**: то же значение API-ключа, что и в поле логина

### Настройка обратного прокси NGINX

Если используется NGINX в качестве обратного прокси, добавьте специальную конфигурацию WebDAV для корректной работы всех методов:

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

1. **Проблемы подключения**:

    - Проверьте корректность формата URL WebDAV
    - Убедитесь, что учётные данные действительны
    - Проверьте, есть ли у API-ключа право монтирования

2. **Ошибки прав доступа**:

    - Убедитесь, что у учётной записи достаточно прав
    - Учётные записи администратора должны обладать полными правами
    - У API-ключей право монтирования должно быть явно включено

3. **⚠️⚠️ Проблемы загрузки через WebDAV**:

    - При развёртывании в Workers размер загрузки по WebDAV может ограничиваться CDN Cloudflare примерно до 100 МБ, вызывая ошибку 413.
    - При развёртывании в Docker достаточно правильно настроить прокси Nginx — подойдёт любой режим загрузки.

</details>

## 🔧 Технологический стек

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
- **Аутентификация**: JWT-токены + API-ключи

## 💻 Разработка

### Документация API

[Документация API](Api-doc.md)

[Документация API прямой загрузки файлов на сервер](Api-s3_direct.md) — подробное описание интерфейса прямой загрузки файлов на сервер

### Настройка локального окружения разработки

1. **Клонируйте репозиторий проекта**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **Настройте бэкенд**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **Настройте фронтенд**

   ```bash
   cd frontend
   npm install
   ```

4. **Настройте переменные окружения**

    - В каталоге `backend` создайте файл `wrangler.toml` для переменных окружения разработки
    - В каталоге `frontend` настройте файл `.env.development` для переменных окружения фронтенда

5. **Запустите серверы разработки**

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
CloudHarbor/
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

Если нужно собрать собственные Docker-образы или отладить проект во время разработки, выполните сборку вручную:

1. **Соберите образ бэкенда**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-backend:custom -f docker/backend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=development-test-key \
     cloudharbor-backend:custom
   ```

2. **Соберите образ фронтенда**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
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

   Запустите окружение разработки:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Лицензия

Apache License 2.0

Этот проект распространяется под лицензией Apache License 2.0 — подробности см. в файле [LICENSE](LICENSE).

## ❤️ Участники
- **Контрибьюторы**: Благодарим следующих участников за бескорыстный вклад в развитие этого проекта!

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**Если проект оказался полезен, будем рады бесплатной звезде ✨✨. Большое спасибо!**
