# Send Letters Online: API и MCP

[![Listed on Best MCP](https://bestmcp.it/badge/listed.svg)](https://bestmcp.it/?utm_source=badge&utm_medium=site&utm_campaign=badge)

<!-- Keep these links. Translations will automatically update with the README. -->
[Deutsch](https://zdoc.app/de/giankar/SendLettersOnline) |
[Español](https://zdoc.app/es/giankar/SendLettersOnline) |
[Français](https://zdoc.app/fr/giankar/SendLettersOnline) |
[日本語](https://zdoc.app/ja/giankar/SendLettersOnline) |
[한국어](https://zdoc.app/ko/giankar/SendLettersOnline) |
[Português](https://zdoc.app/pt/giankar/SendLettersOnline) |
[Русский](https://zdoc.app/ru/giankar/SendLettersOnline) |
[中文](https://zdoc.app/zh/giankar/SendLettersOnline)

**Официальный сайт: [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

Документация для разработчиков и примеры отправки физических писем через [Send Letters Online](https://sendlettersonline.co.uk).

Этот репозиторий документирует размещённый сервис. Он не содержит закрытое приложение, сервер для самостоятельного развёртывания или официальный SDK.

## Выберите способ интеграции

| Интеграция | Конечная точка | Для чего использовать |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | Прямая HTTP-интеграция |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | Совместимые ИИ-ассистенты |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | Совместимые агентные платформы |

Все три варианта используют одну и ту же активированную учётную запись клиента, Account Credit и историю заказов. Пополнение баланса само по себе не включает доступ к API.

## Безопасное начало работы

1. Создайте учётную запись на [Send Letters Online](https://sendlettersonline.co.uk).
2. Откройте [Доступ к API](https://sendlettersonline.co.uk/app/api-access) и запросите активацию доступа. Получите API-ключ конфиденциально.
3. Передайте ключ через защищённый механизм переменных окружения или секретов вашей оболочки как `SLO_API_KEY`. Никогда не размещайте его в репозитории, на скриншотах, в чате или в issue.
4. Проверьте запрос баланса только для чтения:

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

Ответ содержит `balanceCents` (целое число пенсов) и `currency: "GBP"`.

В качестве альтернативы с Node.js 20 или новее:

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

Исполняемые примеры только читают данные. Они никогда не оформляют заказ.

## Документация

- [REST-запросы, загрузки и ошибки](docs/rest-api.md)
- [Настройка MCP для Claude и Cursor](docs/mcp.md)
- [Общие входные параметры инструментов агента и подтверждение](docs/agent-tools.md)
- [Обмен сообщениями A2A](docs/a2a.md)
- [Безопасность и надёжная интеграция](SECURITY.md)

## Важные меры защиты от непредвиденных расходов

- REST `POST /orders` немедленно создаёт и оплачивает заказ. Предварительного этапа подтверждения расчёта стоимости нет.
- MCP и A2A предоставляют `preview_letter_price`. Вызов `create_letter_order` без `confirmed: true` возвращает расчёт стоимости и ничего не создаёт.
- Подтверждённый заказ от агента также требует передачи `expectedTotalPence`, совпадающего с текущим расчётом. Ваш клиент должен получить одобрение человека для этого конкретного письма, адреса и суммы.
- Операции API выполняются в боевой среде. Не предполагайте наличие песочницы или тестовых учётных данных.
- Не повторяйте автоматически запрос на создание заказа с неопределённым результатом. Сначала проверьте историю заказов, чтобы избежать дублирования писем и списаний.

Почтовые услуги в Великобритании включают варианты Second Class, First Class, Signed For, Tracked и Special Delivery. Доступность зависит от направления и действующих правил сервиса. Ориентировочные сроки доставки не являются безусловной гарантией.

## Полезные ссылки

- [Сайт для разработчиков](https://sendlettersonline.co.uk/developers)
- [Сайт MCP](https://sendlettersonline.co.uk/mcp)
- [Цены](https://sendlettersonline.co.uk/pricing)
- [Условия использования](https://sendlettersonline.co.uk/terms)
- [Поддержка](mailto:hello@sendlettersonline.co.uk)

Документация сверена с реализацией 24 ноября 2026 года.
Для получения цен запрашивайте актуальный расчёт через агента, а не прописывайте суммы в коде.
