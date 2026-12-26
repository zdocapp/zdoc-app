# Send Letters Online: API und MCP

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

**Offizielle Website: [SendLettersOnline.co.uk](https://sendlettersonline.co.uk/)**

Entwicklerdokumentation und Beispiele für den Versand physischer Briefe über [Send Letters Online](https://sendlettersonline.co.uk).

Dieses Repository dokumentiert den gehosteten Dienst. Es enthält weder die private Anwendung noch einen selbst hostbaren Server oder ein offizielles SDK.

## Integration auswählen

| Integration | Endpunkt | Verwendungszweck |
| --- | --- | --- |
| REST | `https://sendlettersonline.co.uk/api/v1` | Direkte HTTP-Integration |
| MCP | `https://sendlettersonline.co.uk/api/mcp` | Kompatible KI-Assistenten |
| A2A v0.3 | `https://sendlettersonline.co.uk/api/a2a` | Kompatible Agentenplattformen |

Alle drei nutzen dasselbe freigeschaltete Kundenkonto, das Account Credit und den Bestellverlauf. Das Aufladen von Guthaben aktiviert allein noch keinen API-Zugriff.

## Sicher starten

1. Erstelle ein Konto bei [Send Letters Online](https://sendlettersonline.co.uk).
2. Öffne [API-Zugriff](https://sendlettersonline.co.uk/app/api-access) und beantrage die Freischaltung. Beziehe deinen API-Schlüssel privat.
3. Stelle den Schlüssel über die sichere Umgebungs- bzw. Secret-Verwaltung deiner Shell als `SLO_API_KEY` bereit. Speichere ihn niemals in einem Repository, Screenshot, Chat oder Issue.
4. Teste die schreibgeschützte Guthabenabfrage:

```sh
curl --fail-with-body --silent --show-error \
  https://sendlettersonline.co.uk/api/v1/balance \
  -H "Authorization: Bearer ${SLO_API_KEY}"
```

Die Antwort enthält `balanceCents` (ganzzahlige Pence) und `currency: "GBP"`.

Alternativ mit Node.js 20 oder neuer:

```sh
node examples/read-only.mjs balance
node examples/read-only.mjs orders
node examples/read-only.mjs order YOUR_ORDER_ID
node examples/read-only.mjs a2a-balance
```

Die ausführbaren Beispiele lesen ausschließlich Daten. Sie geben niemals eine Bestellung auf.

## Dokumentation

- [REST-Anfragen, Uploads und Fehler](docs/rest-api.md)
- [MCP-Einrichtung für Claude und Cursor](docs/mcp.md)
- [Gemeinsame Agenten-Tool-Eingaben und Bestätigung](docs/agent-tools.md)
- [A2A-Nachrichtenübermittlung](docs/a2a.md)
- [Sicherheit und sichere Integration](SECURITY.md)

## Wichtige Ausgabenschutz-Hinweise

- REST `POST /orders` erstellt und bezahlt sofort eine Bestellung. Es gibt keinen vorgelagerten Angebots-Bestätigungsschritt.
- MCP und A2A bieten `preview_letter_price`. Ein Aufruf von `create_letter_order` ohne `confirmed: true` liefert ein Angebot zurück und erstellt nichts.
- Eine bestätigte Agentenbestellung erfordert zusätzlich `expectedTotalPence` passend zum aktuellen Angebot. Dein Client muss für diesen konkreten Brief, diese Adresse und diesen Gesamtbetrag eine menschliche Freigabe einholen.
- API-Operationen sind produktiv. Gehe nicht von einer Sandbox oder Testmodus-Zugangsdaten aus.
- Wiederhole eine unklare Bestellanfrage nicht automatisch. Prüfe zuerst den Bestellverlauf, um doppelte Briefe und Kosten zu vermeiden.

Zu den britischen Versandarten gehören Second Class, First Class, Signed For, Tracked und Special Delivery. Die Verfügbarkeit hängt vom Zielort und den aktuellen Dienstregeln ab. Postlaufzeiten sind keine bedingungslosen Liefergarantien.

## Nützliche Links

- [Entwickler-Website](https://sendlettersonline.co.uk/developers)
- [MCP-Website](https://sendlettersonline.co.uk/mcp)
- [Preise](https://sendlettersonline.co.uk/pricing)
- [Nutzungsbedingungen](https://sendlettersonline.co.uk/terms)
- [Support](mailto:hello@sendlettersonline.co.uk)

Dokumentation am 24. November 2026 gegen die Implementierung geprüft.
Für Preise fordere bitte ein aktuelles Agentenangebot an, statt Beträge fest einzucodieren.
