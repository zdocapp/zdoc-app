<div align="center">
<a id="readme-top"></a>

<!-- [![Contributors][contributors-shield]][contributors-url] -->
[![Forks][forks-shield]][forks-url]
[![Stargazers][stars-shield]][stars-url]
[![Issues][issues-shield]][issues-url]
[![MIT License][license-shield]][license-url]
<!-- [![LinkedIn][linkedin-shield]][linkedin-url] -->
</div>

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/hona1902/5400-NoteBook_final">
    <img width="750" height="227" alt="Logo-ngang (1)" src="https://github.com/user-attachments/assets/3ec92917-63b6-4915-afa8-02877f2c17dd" />

  </a>

  <h3 align="center">ChatBot Demo</h3>

  <p align="center">
    Eine datenschutzorientierte Open-Source-Alternative zu Google Notebook LM!
    <br />
    <a href="https://5491.io.vn"><strong>Startseite »</strong></a>
    <br />
    <br />
    <a href="docs/0-START-HERE/index.md">📚 Erste Schritte</a>
    ·
    <a href="docs/3-USER-GUIDE/index.md">📖 Benutzerhandbuch</a>
    ·
    <a href="docs/2-CORE-CONCEPTS/index.md">✨ Funktionen</a>
    ·
    <a href="docs/1-INSTALLATION/index.md">🚀 Bereitstellung</a>
  </p>
</div>



<div align="center">
  <!-- Keep these links. Translations will automatically update with the README. -->
  <a href="https://zdoc.app/de/hona1902/5400-NoteBook_final">English</a> | 
  <a href="https://zdoc.app/es/hona1902/5400-NoteBook_final">Tiếng Việt</a> | 
</div>

## Eine private, 100 % lokale, umfassende Multi-Modell-Alternative zu Notebook LM

<img width="1653" height="895" alt="1" src="https://github.com/user-attachments/assets/2241c648-5a8a-41ec-b21b-e444b7d26b30" />



**ChatBot unterstützt dich bei:**
- 🔒 **Datenkontrolle** - Halte deine Recherchen privat und sicher
- 🤖 **Freie Wahl des KI-Modells** - Unterstützt mehr als 16 Anbieter, darunter OpenAI, Anthropic, Ollama, LM Studio und viele mehr
- 🔍 **Intelligente Suche** - Volltext- und Vektorsuche über alle deine Inhalte hinweg
- 💬 **Chat mit Dokumenten** - KI-gestützte Gespräche auf Basis deiner Forschungsdokumente
- 🌐 **Mehrsprachige Benutzeroberfläche** - Unterstützt Englisch und Vietnamesisch
- 🔒 **Datenschutz an erster Stelle**: Deine sensiblen Recherchen bleiben vollständig privat
- 💰 **Kostenkontrolle**: Wähle günstigere KI-Anbieter oder betreibe Modelle lokal mit Ollama
- 🔧 **Grenzenlose Anpassbarkeit**: Nach Bedarf ändern, erweitern und integrieren
- 🌐 **Kein Vendor-Lock-in**: Anbieter frei wechseln, überall bereitstellen und die volle Kontrolle über deine Daten behalten

### Entwickelt mit

[![Python][Python]][Python-url] [![Next.js][Next.js]][Next-url] [![React][React]][React-url] [![SurrealDB][SurrealDB]][SurrealDB-url] [![LangChain][LangChain]][LangChain-url]

## 🚀 Schnellstart
### Voraussetzungen
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) ist installiert
- Das war's schon! (API-Schlüssel werden später in der Benutzeroberfläche konfiguriert)
### Schritt 1: `docker-compose.yml` herunterladen

**Option A:** Direkt herunterladen
```bash
curl -o docker-compose.yml https://raw.githubusercontent.com/lfnovo/open-notebook/main/docker-compose.yml
```
**Option B:** Datei manuell erstellen
Kopiere den folgenden Inhalt in eine neue Datei namens `docker-compose.yml`:
```yaml
services:
  surrealdb:
    image: surrealdb/surrealdb:v2
    command: start --log info --user root --pass root rocksdb:/mydata/mydatabase.db
    user: root
    ports:
      - "8000:8000"
    volumes:
      - ./surreal_data:/mydata
    restart: always

  open_notebook:
    image: lfnovo/open_notebook:v1-latest
    ports:
      - "8502:8502"
      - "5055:5055"
    environment:
      - OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
      - SURREAL_URL=ws://surrealdb:8000/rpc
      - SURREAL_USER=root
      - SURREAL_PASSWORD=root
      - SURREAL_NAMESPACE=open_notebook
      - SURREAL_DATABASE=open_notebook
    volumes:
      - ./notebook_data:/app/data
    depends_on:
      - surrealdb
    restart: always
```

### Schritt 2: Verschlüsselungsschlüssel festlegen
Bearbeite `docker-compose.yml` und ändere diese Zeile:
```yaml
- OPEN_NOTEBOOK_ENCRYPTION_KEY=change-me-to-a-secret-string
```
in einen beliebigen geheimen Wert (z. B. `my-super-secret-key-123`)

### Schritt 3: Dienste starten
```bash
docker compose up -d
```

Warte 15–20 Sekunden und öffne dann: **http://localhost:8502**

### Schritt 4: KI-Anbieter konfigurieren
1. Gehe zu **Einstellungen** → **API-Schlüssel**
2. Klicke auf **Zugangsdaten hinzufügen**
3. Wähle einen Anbieter aus (OpenAI, Anthropic, Google usw.)
4. Füge den API-Schlüssel ein und klicke auf **Speichern**
5. Klicke auf **Verbindung testen** → **Modelle suchen** → **Modelle registrieren**

Fertig!
