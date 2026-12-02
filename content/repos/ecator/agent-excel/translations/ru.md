[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Workflow Status](https://github.com/ecator/agent-excel/actions/workflows/build.yml/badge.svg)](https://github.com/ecator/agent-excel/releases)

[🇨🇳中文](https://www.readme-i18n.com/zh/ecator/agent-excel)
[🇯🇵日本語](https://www.readme-i18n.com/ja/ecator/agent-excel)
[🇰🇷한국어](https://www.readme-i18n.com/ko/ecator/agent-excel)
[🇩🇪Deutsch](https://www.readme-i18n.com/de/ecator/agent-excel) 
[🇪🇸Español](https://www.readme-i18n.com/es/ecator/agent-excel)
[🇫🇷français](https://www.readme-i18n.com/fr/ecator/agent-excel)
[🇵🇹Português](https://www.readme-i18n.com/pt/ecator/agent-excel)
[🇷🇺Русский](https://www.readme-i18n.com/ru/ecator/agent-excel)


# AgentExcel

Локальный сервис HTTP API с лёгким CLI-клиентом, предназначенный для управления Microsoft Excel через RESTful API и специально адаптированный для ИИ-агентов.

Архитектура представлена ниже:

```mermaid
graph LR
    A[Agent]
    
    subgraph Daemon ["AgentExcel Daemon Process"]
        B[Daemon HTTP Service]
        C[Excel COM Interop Layer]
        B --> C
    end

    subgraph Excel ["Excel Process (excel.exe)"]
        D[Excel COM Server]
    end

    A -->|HTTP Request| B
    B -->|HTTP Response| A

    C -->|COM / RPC| D
```

## Философия дизайна: Что видите вы — то видит и ИИ

AgentExcel построен на принципе бесшовного взаимодействия человека и ИИ в реальном времени над живыми таблицами:

- **Общий экземпляр Excel**: ИИ работает непосредственно в том же процессе Excel и в тех же активных книгах, с которыми работаете вы, что исключает оторванные фоновые копии и проблемы синхронизации файлов.
- **Визуальная прозрачность (`Visible = true`)**: Намеренно работая с `Visible = true`, вы можете визуально наблюдать в реальном времени за каждым действием ИИ в Excel. Это обеспечивает полную прозрачность, мгновенную обратную связь и позволяет вам в любой момент вмешаться или перехватить управление.

## Установка

Скачайте [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) и распакуйте его в папку навыков вашего агента (например, `.agents/skills`).
После установки вы можете задавать агенту вопросы вроде:
```
What workbooks are currently open?
```

## Основные возможности

- **Высокочастотное управление**: Позволяет ИИ-агентам с огромной скоростью читать и записывать листы Excel, открытые и используемые пользователем в данный момент.
- **Архитектура клиент-демон**:
  - **Демон**: Постоянный фоновый сервис, долгосрочно удерживающий дескрипторы COM-объектов Excel и предоставляющий локальные HTTP-эндпоинты.
  - **Клиент**: Лёгкий CLI-инструмент для запуска, остановки и проверки состояния демона.
- **Безопасность COM**: Ориентирован на подключение к существующим экземплярам Excel и предотвращение утечек памяти или зависших (зомби) процессов.
- **Освобождение при простое**: Автоматически освобождает COM-экземпляр Excel через 5 минут бездействия (отсутствия запросов к Excel). Перед освобождением, если не открыто ни одной книги, также завершает процесс Excel. Это предотвращает бесконечную работу фоновых зомби-процессов Excel и блокировку выключения системы.

## Технологический стек

- **Язык/Платформа**: C# 13 / .NET 10 (только платформа Windows)
- **Фреймворк**: ASP.NET Core Minimal APIs
- **Зависимость**: Microsoft Office Excel COM Interop

## Быстрый старт

### Управление жизненным циклом через CLI

**Запустить сервис** (запускает демон в фоне без вывода):
```powershell
AgentExcel.exe start
```

**Проверить состояние**:
```powershell
AgentExcel.exe status
```

**Остановить сервис**:
```powershell
AgentExcel.exe stop
```

**Показать документацию API**:
```powershell
AgentExcel.exe api
```
> Подробности использования API см. в [SKILL.md](skills/use-agent-excel/SKILL.md).

## Руководство разработчика

Подробные рекомендации, стандарты стиля кода и правила управления памятью COM см. в [AGENTS.md](AGENTS.md).

### Скрипты разработки

Проект включает PowerShell-скрипты в каталоге `scripts/` для автоматизации типовых задач разработки:

*   **`build.ps1`**: Останавливает любой запущенный фоновый демон во избежание блокировки файлов, затем собирает решение.
*   **`cli.ps1`**: Обёртка для выполнения CLI-команд `AgentExcel.exe`. Автоматически пересобирает проект при обновлении исходных файлов.
*   **`format.ps1`**: Форматирует исходные файлы C# с помощью `dotnet format`.
*   **`publish.ps1`**: Публикует проект как автономный однофайловый исполняемый файл в `skills/use-agent-excel/bin/`.
*   **`start.ps1`**: Запускает сервер-демон на порту `4869` через CLI-обёртку.
*   **`stop.ps1`**: Корректно останавливает работающий сервер-демон.
*   **`test.ps1`**: Проверяет, запущен ли Microsoft Excel (запускает при необходимости), и выполняет модульные/интеграционные тесты с помощью `dotnet test`. Можно передавать дополнительные аргументы (например, `--filter`).
*   **`version.ps1 <version>`**: Обновляет номер версии в `AgentExcel.csproj` и манифесте навыка `SKILL.md`.

### Выпуск новой версии

Выполните следующие шаги для выпуска новой версии AgentExcel:

1.  Обновите номер версии во всём репозитории с помощью скрипта версионирования:
```powershell
.\scripts\version.ps1 x.y.z
```
2.  Опубликуйте в папку навыков:
```powershell
.\scripts\publish.ps1
```
3.  Подготовьте изменения к коммиту:
```powershell
git add .
```
4.  Зафиксируйте изменения (например, с использованием сообщения в формате Conventional Commits):
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  Создайте Git-тег для новой версии:
```powershell
git tag vx.y.z
```
6.  Отправьте коммит и тег в удалённый репозиторий:
```powershell
git push
git push --tags
```
