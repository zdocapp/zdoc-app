# CloudHarbor 📋
> **CloudHarbor** ist ein Derivat von CloudPaste (das Upstream-Projekt wird nicht mehr gepflegt). Siehe [`ATTRIBUTION.md`](ATTRIBUTION.md).


<div align="center">
    <p>
    <a href="README_zh-TW.md">繁體中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ozuijoy/cloudharbor?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Serverloses Dateiverwaltungs- und Markdown-Sharing-Tool mit Multi-Storage-Aggregation, Online-Vorschau für über 30 Dateiformate und WebDAV-Einbindung</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ozuijoy/cloudharbor"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ozuijoy/cloudharbor/stargazers"><img src="https://img.shields.io/github/stars/ozuijoy/cloudharbor.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/ozuijoy/cloudharbor-backend"><img src="https://img.shields.io/docker/pulls/ozuijoy/cloudharbor-backend.svg" alt="Docker Pulls"></a>
</div>

<p align="center">
  <a href="#-showcase">📸 Vorschau</a> •
  <a href="#-features">✨ Funktionen</a> •
  <a href="#-deployment-guide">🚀 Bereitstellungsanleitung</a> •
  <a href="#-tech-stack">🔧 Tech-Stack</a> •
  <a href="#-development">💻 Entwicklung</a> •
  <a href="#-license">📄 Lizenz</a>
</p>

## 📸 Vorschau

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

## ✨ Kernfunktionen

### Cloudflare-native Architektur

- **Edge Computing**: Basiert auf Cloudflare Workers, WorkFlow und D1-Datenbank mit über 300 globalen Knoten für schnelle Antworten aus der Nähe
- **Null Wartungsaufwand**: Keine Serververwaltung erforderlich, automatische Skalierung, nutzungsbasierte Abrechnung pro Anfrage
- **Integrierte Bereitstellung**: Frontend und Backend im selben Worker gebündelt – spart Zeit und Aufwand
- **Getrennte Bereitstellung**: Optionale Trennung von Frontend und Backend, flexibel an individuelle Anforderungen anpassbar

### Multi-Storage-Unterstützung

- **S3-kompatibel**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO usw.
- **Cloud-Speicher-Integration**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (schreibgeschützt) usw.
- **Lokaler Speicher**: Docker-Bereitstellung unterstützt das lokale Dateisystem
- **Intelligenter Upload**: Vorsignierter Direkt-Upload im Frontend + Streaming-Upload + unterbrechbarer Chunk-Upload mit Echtzeit-Fortschrittsanzeige, um CF-Beschränkungen zu minimieren
- **Dateivorschau**: Direkte Vorschau für über 30 Formate (Bilder, Videos, Audio, PDF, Office, Code, E-Books usw.); weitere Formate lassen sich per externem IFrame über [KKFileview](https://github.com/kekingcn/kkFileView) anzeigen
- **Geplante Aufgaben**: Unterstützung für automatisierte Aufgaben wie Bereinigung von Upload-Sitzungen, Speichersynchronisierung, Neuerstellung von Suchindizes usw.
- **Einheitliche Verwaltung**: Visuelle Konfiguration mehrerer Speicher und flexibles Wechseln der Standard-Speicherquelle

### Leistungsstarker Markdown-Editor

- **Vditor-Integration**: Unterstützung für GitHub-Markdown, mathematische Formeln, Flussdiagramme und Mindmaps
- **Echtzeit-Vorschau**: WYSIWYG-Bearbeitungserlebnis
- **Multi-Format-Export**: Ein-Klick-Export nach PDF, HTML, PNG und Word
- **Sicheres Teilen**: Passwortschutz, Ablaufzeit und Begrenzung der Aufrufzahl
- **Raw-Direktlinks**: Ähnlich wie GitHub Raw, ideal zum Hosting von Konfigurationsdateien

### WebDAV-Protokollunterstützung

- **Standardprotokoll**: Unterstützt das Einbinden als Netzlaufwerk mit jedem WebDAV-Client
- **Vollständige Operationen**: Verzeichniserstellung, Dateiupload, Löschen, Umbenennen und Verschieben
- **Berechtigungssteuerung**: API-Key-Autorisierung und feingranulare Zugriffskontrolle
- **Cache-Optimierung**: Konfigurierbare TTL zur Reduzierung von Upstream-Anfragen

### Flexible Berechtigungsverwaltung

- **API-Keys**: Erstellung von Lese-/Schreibschlüsseln mit differenzierten Berechtigungen, gebunden an bestimmte Speicherpfade
- **Zeitsteuerung**: Individuelle Gültigkeitsdauer, automatischer Ablauf und manueller Widerruf
- **JWT-Authentifizierung**: Sicheres Administrator-Authentifizierungssystem
- **PWA-Unterstützung**: Als Desktop-Anwendung installierbar und offline nutzbar

### Mehrere Bereitstellungsmethoden

- **Automatische Bereitstellung**: Ein-Klick-Bereitstellung über GitHub Actions mit Unterstützung für automatische Auslösung
- **Manuelle Bereitstellung**: Bereitstellung per Wrangler CLI, flexibel und kontrollierbar
- **Docker-Bereitstellung**: Frontend- und Backend-Images + Ein-Klick-Start mit Docker Compose
- **Multi-Plattform**: Unterstützt Cloudflare, Vercel, ClawCloud, HuggingFace usw.

## 🚀 Bereitstellungsanleitung

### Voraussetzungen

Stellen Sie vor Beginn der Bereitstellung sicher, dass Folgendes vorbereitet ist:

- [ ] [Cloudflare](https://dash.cloudflare.com)-Konto (erforderlich)
- [ ] Bei Verwendung von R2: **Cloudflare R2**-Dienst aktivieren und einen Bucket erstellen (Zahlungsmethode erforderlich)
- [ ] Bei Verwendung von Vercel: [Vercel](https://vercel.com)-Konto registrieren
- [ ] Konfigurationsdaten für andere S3-Speicherdienste:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Das folgende Tutorial ist möglicherweise veraltet. Weitere Details finden Sie in der [Online-Bereitstellungsdokumentation von cloudharbor](https://your-docs.example.com).**

<details>
<summary><b>👉 Vollständige Bereitstellungsanleitung anzeigen</b></summary>

### 📑 Inhaltsverzeichnis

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

## Automatisierte Bereitstellung mit GitHub Actions

Mit GitHub Actions wird Ihre Anwendung nach dem Pushen von Code automatisch bereitgestellt. CloudHarbor bietet zwei Bereitstellungsarchitekturen zur Auswahl.

### Wahl der Bereitstellungsarchitektur

#### 🔄 Integrierte Bereitstellung (Empfohlen)

**Frontend und Backend werden auf demselben Cloudflare Worker bereitgestellt**

✨ **Vorteile:**
- **Same Origin** – Keine CORS-Probleme, einfachere Konfiguration
- **Geringere Kosten** – Navigationsanfragen sind kostenlos, über 60 % Kostenersparnis im Vergleich zur getrennten Bereitstellung
- **Einfachere Bereitstellung** – Frontend und Backend in einem Schritt bereitstellen, ohne mehrere Dienste verwalten zu müssen
- **Bessere Leistung** – Frontend und Backend auf demselben Worker, schnellere Antwortzeiten

#### 🔀 Getrennte Bereitstellung

**Backend auf Cloudflare Workers, Frontend auf Cloudflare Pages**

✨ **Vorteile:**
- **Flexible Verwaltung** – Unabhängige Bereitstellung ohne gegenseitige Beeinflussung
- **Teamzusammenarbeit** – Frontend und Backend können von verschiedenen Teams gepflegt werden
- **Skalierbarkeit** – Das Frontend lässt sich problemlos auf andere Plattformen (z. B. Vercel) umziehen

---

### GitHub-Repository konfigurieren

#### 1️⃣ Repository forken oder klonen

Besuchen und forken Sie das Repository: [https://github.com/ozuijoy/cloudharbor](https://github.com/ozuijoy/cloudharbor)

#### 2️⃣ GitHub Secrets konfigurieren

Öffnen Sie die Einstellungen Ihres GitHub-Repositories: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Fügen Sie folgende Secrets hinzu:

| Secret-Name             | Erforderlich | Zweck                                                                                               |
| ----------------------- | ------------ | --------------------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅           | Cloudflare API-Token (erfordert Workers-, D1- und Pages-Berechtigungen)                             |
| `CLOUDFLARE_ACCOUNT_ID` | ✅           | Cloudflare-Konto-ID                                                                                 |
| `ENCRYPTION_SECRET`     | ❌           | Schlüssel zum Verschlüsseln sensibler Daten (wird automatisch generiert, falls nicht angegeben)     |
| `ACTIONS_VAR_TOKEN`     | ✅           | GitHub-Token für das Bereitstellungs-Kontrollpanel (nur erforderlich bei Nutzung des Kontrollpanels) |

#### 3️⃣ Cloudflare API-Token erstellen

**API-Token abrufen:**

1. Besuchen Sie [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Klicken Sie auf **Create Token**
3. Wählen Sie die Vorlage **Edit Cloudflare Workers**
4. **Zusätzliche Berechtigungen hinzufügen**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (bei getrennter Bereitstellung)
5. Klicken Sie auf **Continue to summary** → **Create Token**
6. **Token kopieren** und in den GitHub Secrets speichern

![D1 Permission](./images/D1.png)

**Account ID abrufen:**

1. Besuchen Sie das [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Suchen Sie die **Account ID** in der rechten Seitenleiste
3. Zum Kopieren anklicken und in den GitHub Secrets speichern

#### 4️⃣ (Optional) Bereitstellungs-Kontrollpanel konfigurieren

Wenn Sie das visuelle Kontrollpanel zum Verwalten der Auto-Deploy-Schalter nutzen möchten, ist eine zusätzliche Konfiguration erforderlich:

**GitHub Personal Access Token erstellen:**

1. Besuchen Sie [GitHub Token Settings](https://github.com/settings/tokens)
2. Klicken Sie auf **Generate new token** → **Generate new token (classic)**
3. Vergeben Sie einen Token-Namen (z. B. `CloudHarbor Deployment Control`)
4. Wählen Sie folgende Berechtigungen aus:
    - ✅ **repo** (Vollzugriff auf das Repository)
    - ✅ **workflow** (Workflow-Berechtigungen)
5. Klicken Sie auf **Generate token**
6. Kopieren Sie das Token und speichern Sie es als Secret `ACTIONS_VAR_TOKEN`

**Verwendung des Kontrollpanels:**

1. Öffnen Sie den Tab **Actions** im Repository
2. Klicken Sie links in der Workflow-Liste auf **🎛️ Deployment Control Panel**
3. Klicken Sie rechts auf **Run workflow** → **Run workflow**
4. Wählen Sie im Popup die zu aktivierende bzw. deaktivierende Bereitstellungsmethode aus
5. Klicken Sie auf **Run workflow**, um die Konfiguration anzuwenden
6. Nach Aktualisierung des Schalterstatus löst das Kontrollpanel automatisch einmal den zugehörigen Bereitstellungs-Workflow aus (ob tatsächlich bereitgestellt wird, hängt vom aktuellen Schalterstatus ab)

---

### 🔄 Anleitung zur integrierten Bereitstellung (Empfohlen)

#### Bereitstellungsschritte

1️⃣ **GitHub Secrets konfigurieren** (siehe Abschnitt zur Konfiguration oben)

2️⃣ **Bereitstellungs-Workflow auslösen**

Methode 1: Manuelle Auslösung (empfohlen für die Erstbereitstellung)

- Öffnen Sie den Tab **Actions** im Repository
- Klicken Sie links auf **Deploy SPA CF Workers[一體化部署]**
- Klicken Sie rechts auf **Run workflow** → wählen Sie den Branch `main` → **Run workflow**

Methode 2: Automatische Auslösung

- Aktivieren Sie im Bereitstellungs-Kontrollpanel **SPA Unified Auto Deploy**
- Danach wird die Bereitstellung automatisch ausgelöst, sobald Code in `frontend/` oder `backend/` auf den Branch `main` gepusht wird

> Hinweis: Wenn Sie **Deploy SPA CF Workers[一體化部署]** manuell über die Actions-Seite ausführen, wird **unabhängig vom Auto-Deploy-Schalter immer einmal bereitgestellt**. Das automatische Verhalten (bei Push oder über das Kontrollpanel) wird weiterhin durch den Schalter `SPA_DEPLOY` gesteuert.

3️⃣ **Auf den Abschluss der Bereitstellung warten**

Der Bereitstellungsvorgang dauert etwa 3–5 Minuten. Der Workflow führt automatisch folgende Schritte aus:

- ✅ Statische Frontend-Assets bauen
- ✅ Backend-Abhängigkeiten installieren
- ✅ D1-Datenbank erstellen/prüfen
- ✅ Datenbankschema initialisieren
- ✅ Verschlüsselungsschlüssel setzen
- ✅ Auf Cloudflare Workers bereitstellen

4️⃣ **Bereitstellungs-URL abrufen**

Nach erfolgreicher Bereitstellung sehen Sie im Actions-Protokoll eine Ausgabe ähnlich dieser:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

Ihr CloudHarbor wurde erfolgreich bereitgestellt! Öffnen Sie die obige URL, um es zu nutzen.

#### Bereitstellung abgeschlossen

**Anwendung öffnen:** `https://cloudharbor-spa.your-account.workers.dev`

**Konfiguration nach der Bereitstellung:**

1. Beim ersten Aufruf wird die Datenbank automatisch initialisiert
2. Melden Sie sich mit dem Standard-Administratorkonto an:
    - Benutzername: `admin`
    - Passwort: `admin123`
3. **⚠️ Wichtig: Ändern Sie das Standard-Admin-Passwort sofort!**
4. Konfigurieren Sie Ihren S3-kompatiblen Speicherdienst im Admin-Panel
5. (Optional) Binden Sie im Cloudflare Dashboard eine eigene Domain ein

**Zusammenfassung der Vorteile:**
- ✅ Same Origin für Frontend und Backend, keine CORS-Probleme
- ✅ Navigationsanfragen sind kostenlos, über 60 % niedrigere Kosten
- ✅ Bereitstellung in einem Durchgang, einfache Verwaltung

---

### 🔀 Anleitung zur getrennten Bereitstellung

Wenn Sie die getrennte Bereitstellung wählen, folgen Sie diesen Schritten:

#### Backend-Bereitstellung

1️⃣ **GitHub Secrets konfigurieren** (siehe Abschnitt zur Konfiguration oben)

2️⃣ **Backend-Bereitstellung auslösen**

Methode 1: Manuelle Auslösung

- Öffnen Sie den Tab **Actions** im Repository
- Klicken Sie links auf **Deploy Backend CF Workers[Worker後端分離部署]**
- Klicken Sie auf **Run workflow** → **Run workflow**

Methode 2: Automatische Auslösung

- Aktivieren Sie im Bereitstellungs-Kontrollpanel **Backend Separated Auto Deploy**
- Die Bereitstellung wird automatisch ausgelöst, wenn Code im Verzeichnis `backend/` gepusht wird

3️⃣ **Auf den Abschluss der Bereitstellung warten**

Der Workflow erledigt automatisch:

- ✅ D1-Datenbank erstellen/prüfen
- ✅ Datenbankschema initialisieren
- ✅ Verschlüsselungsschlüssel setzen
- ✅ Worker auf Cloudflare bereitstellen

4️⃣ **Backend-URL notieren**

Notieren Sie nach erfolgreicher Bereitstellung Ihre Backend-Worker-URL:
`https://cloudharbor-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Wichtig: Merken Sie sich Ihre Backend-Domain, Sie benötigen sie für die Frontend-Bereitstellung!</span>**

#### Frontend-Bereitstellung

##### Cloudflare Pages

1️⃣ **Frontend-Bereitstellung auslösen**

Methode 1: Manuelle Auslösung

- Öffnen Sie den Tab **Actions** im Repository
- Klicken Sie links auf **Deploy Frontend CF Pages[Pages前端分離部署]**
- Klicken Sie auf **Run workflow** → **Run workflow**

Methode 2: Automatische Auslösung

- Aktivieren Sie im Bereitstellungs-Kontrollpanel **Frontend Separated Auto Deploy**
- Die Bereitstellung wird automatisch ausgelöst, wenn Code im Verzeichnis `frontend/` gepusht wird

> Hinweis: Wenn Sie die **Backend**- oder **Frontend**-Bereitstellungs-Workflows manuell auf der Actions-Seite ausführen, wird **unabhängig vom Auto-Deploy-Schalter immer einmal bereitgestellt**. Das automatische Verhalten wird durch die Schalter `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` gesteuert.

2️⃣ **Umgebungsvariablen konfigurieren**

**Erforderlicher Schritt: Nach der Frontend-Bereitstellung müssen Sie die Backend-Adresse manuell konfigurieren!**

1. Melden Sie sich im [Cloudflare Dashboard](https://dash.cloudflare.com/) an
2. Navigieren Sie zu **Pages** → **cloudharbor-frontend**
3. Klicken Sie auf **Settings** → **Environment variables**
4. Fügen Sie die Umgebungsvariable hinzu:
    - **Name**: `VITE_BACKEND_URL`
    - **Wert**: Ihre Backend-Worker-URL (z. B. `https://cloudharbor-backend.your-account.workers.dev`)
    - **Hinweis**: Kein abschließendes `/`, eigene Domain empfohlen

**<span style="color:red">⚠️ Es muss die vollständige Backend-Domain im Format https://xxxx.com angegeben werden</span>**

3️⃣ **Frontend erneut bereitstellen**

**Wichtig: Nach dem Konfigurieren der Umgebungsvariablen müssen Sie den Frontend-Workflow erneut ausführen!**

- Kehren Sie zu GitHub Actions zurück
- Lösen Sie den Workflow **Deploy Frontend CF Pages** erneut manuell aus
- Dies ist erforderlich, damit die Backend-Domain-Konfiguration geladen wird

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Anwendung aufrufen**

Frontend-Bereitstellungs-URL: `https://cloudharbor-frontend.pages.dev`

**<span style="color:red">⚠️ Bitte halten Sie sich genau an diese Schritte, da sonst das Laden der Backend-Domain fehlschlägt!</span>**

##### Vercel (Alternative)

Schritte für die Vercel-Bereitstellung:

1. Importieren Sie das geforkte GitHub-Projekt in Vercel
2. Konfigurieren Sie die Bereitstellungsparameter:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Umgebungsvariablen konfigurieren:
    - Name: `VITE_BACKEND_URL`
    - Wert: Ihre Backend-Worker-URL
4. Klicken Sie auf die Schaltfläche **Deploy**

**☝️ Wählen Sie entweder Cloudflare Pages oder Vercel**

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Admin-Passwort (Benutzername: admin, Passwort: admin123).</span>**

---

## Manuelle Bereitstellung

CloudHarbor unterstützt zwei manuelle Bereitstellungsmethoden: integrierte Bereitstellung (empfohlen) und getrennte Bereitstellung.

### 🔄 Integrierte manuelle Bereitstellung (Empfohlen)

Bei der integrierten Bereitstellung werden Frontend und Backend auf demselben Cloudflare Worker bereitgestellt – das vereinfacht die Konfiguration und senkt die Kosten.

#### Schritt 1: Repository klonen

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor
```

#### Schritt 2: Frontend bauen

```bash
cd frontend
npm install
npm run build
cd ..
```

**Build-Ausgabe prüfen:** Stellen Sie sicher, dass das Verzeichnis `frontend/dist` existiert und `index.html` enthält

#### Schritt 3: Backend konfigurieren

```bash
cd backend
npm install
npx wrangler login
```

#### Schritt 4: D1-Datenbank erstellen

```bash
npx wrangler d1 create cloudharbor-db
```

Notieren Sie die `database_id` aus der Ausgabe (z. B. `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Schritt 5: Datenbank initialisieren

```bash
npx wrangler d1 execute cloudharbor-db --file=./schema.sql
```

#### Schritt 6: wrangler.spa.toml konfigurieren

Bearbeiten Sie `backend/wrangler.spa.toml` und tragen Sie die Datenbank-ID ein:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudharbor-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Schritt 7: Auf Cloudflare Workers bereitstellen

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Nach erfolgreicher Bereitstellung wird die URL Ihrer Anwendung ausgegeben:

```
Published cloudharbor-spa (X.XX sec)
  https://cloudharbor-spa.your-account.workers.dev
```

#### Bereitstellung abgeschlossen!

**Anwendung öffnen:** Öffnen Sie die obige URL, um CloudHarbor zu verwenden

**Konfiguration nach der Bereitstellung:**
1. Die Datenbank wird beim ersten Aufruf automatisch initialisiert
2. Melden Sie sich mit dem Standard-Admin-Konto an (Benutzername: `admin`, Passwort: `admin123`)
3. **⚠️ Ändern Sie das Standard-Admin-Passwort sofort!**
4. Konfigurieren Sie im Admin-Panel einen S3-kompatiblen Speicherdienst
5. (Optional) Binden Sie im Cloudflare Dashboard eine eigene Domain ein

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Admin-Passwort.</span>**

---

### 🔀 Getrennte manuelle Bereitstellung

Wenn Sie Frontend und Backend unabhängig voneinander bereitstellen und verwalten möchten, wählen Sie die getrennte Bereitstellung.

#### Manuelle Backend-Bereitstellung

1. Repository klonen

```bash
git clone https://github.com/ozuijoy/cloudharbor.git
cd CloudHarbor/backend
```

2. Abhängigkeiten installieren

   ```bash
   npm install
   ```

3. Bei Cloudflare anmelden

   ```bash
   npx wrangler login
   ```

4. D1-Datenbank erstellen

   ```bash
   npx wrangler d1 create cloudharbor-db
   ```

   Notieren Sie die Datenbank-ID aus der Ausgabe.

5. `wrangler.toml`-Konfiguration anpassen

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudharbor-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Worker bereitstellen

   ```bash
   npx wrangler deploy
   ```

   Notieren Sie die URL aus der Ausgabe – das ist Ihre Backend-API-Adresse.

7. Datenbank initialisieren (automatisch)
   Rufen Sie Ihre Worker-URL auf, um die Initialisierung auszulösen:

   ```
   https://cloudharbor-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Wichtig: Merken Sie sich Ihre Backend-Domain, Sie benötigen sie für die Frontend-Bereitstellung!</span>**

#### Manuelle Frontend-Bereitstellung

#### Cloudflare Pages

1. Frontend-Code vorbereiten

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Umgebungsvariablen konfigurieren
   Erstellen oder bearbeiten Sie die Datei `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudharbor-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Frontend-Projekt bauen

   ```bash
   npm run build
   ```

   [Vorsicht beim Bauen! !](https://github.com/ozuijoy/cloudharbor/issues)

4. Auf Cloudflare Pages bereitstellen

   **Methode 1**: Über Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudharbor-frontend
   ```

   **Methode 2**: Über das Cloudflare Dashboard

    1. Melden Sie sich im [Cloudflare Dashboard](https://dash.cloudflare.com/) an
    2. Wählen Sie „Pages“
    3. Klicken Sie auf „Create a project“ → „Direct Upload“
    4. Laden Sie die Dateien aus dem Verzeichnis `dist` hoch
    5. Legen Sie einen Projektnamen fest (z. B. „cloudharbor-frontend“)
    6. Klicken Sie auf „Save and Deploy“

#### Vercel

1. Frontend-Code vorbereiten

   ```bash
   cd CloudHarbor/frontend
   npm install
   ```

2. Vercel CLI installieren und anmelden

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Umgebungsvariablen konfigurieren (identisch zu Cloudflare Pages)
4. Bauen und bereitstellen

   ```bash
   vercel --prod
   ```

   Folgen Sie den Eingabeaufforderungen zur Projektkonfiguration.

---

## ClawCloud CloudHarbor Bereitstellungs-Tutorial

#### 10 GB kostenloser Datenverkehr pro Monat, nur für leichte Nutzung geeignet

###### Schritt 1:

Registrierungslink: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (kein #AFF)
Keine Kreditkarte erforderlich – solange Ihr GitHub-Konto älter als 180 Tage ist, erhalten Sie jeden Monat 5 $ Guthaben.

###### Schritt 2:

Klicken Sie nach der Registrierung auf der Startseite auf APP Launchpad und dann oben rechts auf „create app“

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Schritt 3:

Stellen Sie zuerst das Backend bereit, wie in der Abbildung gezeigt (nur als Referenz):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Der Backend-Datenspeicher befindet sich hier:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Schritt 4:

Stellen Sie anschließend das Frontend bereit, wie in der Abbildung gezeigt (nur als Referenz):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Die Bereitstellung ist abgeschlossen und einsatzbereit; eigene Domains können bei Bedarf konfiguriert werden

</details>

<details>
<summary><b>👉 Docker-Bereitstellungsanleitung</b></summary>

### 📑 Inhaltsverzeichnis

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Bereitstellung per Docker-Befehlszeile

### Backend-Docker-Bereitstellung

Das CloudHarbor-Backend lässt sich schnell über das offizielle Docker-Image bereitstellen.

1. Datenspeicherverzeichnis erstellen

   ```bash
   mkdir -p sql_data
   ```

2. Backend-Container starten

   ```bash
   docker run -d --name cloudharbor-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     ozuijoy/cloudharbor-backend:latest
   ```

   Notieren Sie die Bereitstellungs-URL (z. B. `http://your-server-ip:8787`), die für die Frontend-Bereitstellung benötigt wird.

**<span style="color:red">⚠️ Sicherheitstipp: Passen Sie ENCRYPTION_SECRET unbedingt an und bewahren Sie den Schlüssel sicher auf, da er zum Verschlüsseln sensibler Daten dient.</span>**

### Frontend-Docker-Bereitstellung

Das Frontend wird über Nginx ausgeliefert und konfiguriert die Backend-API-Adresse beim Start.

```bash
docker run -d --name cloudharbor-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  ozuijoy/cloudharbor-frontend:latest
```

**<span style="color:red">⚠️ Hinweis: BACKEND_URL muss die vollständige URL (einschließlich Protokoll http:// oder https://) enthalten</span>**
**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Administratorpasswort (Benutzername: admin, Passwort: admin123).</span>**

### Docker-Image aktualisieren

Wenn eine neue Projektversion erscheint, können Sie Ihre Docker-Bereitstellung wie folgt aktualisieren:

1. Neueste Images herunterladen

   ```bash
   docker pull ozuijoy/cloudharbor-backend:latest
   docker pull ozuijoy/cloudharbor-frontend:latest
   ```

2. Alte Container stoppen und entfernen

   ```bash
   docker stop cloudharbor-backend cloudharbor-frontend
   docker rm cloudharbor-backend cloudharbor-frontend
   ```

3. Neue Container mit denselben Startbefehlen wie oben starten (Datenverzeichnis und Konfiguration bleiben erhalten)

## Ein-Klick-Bereitstellung mit Docker Compose

Mit Docker Compose stellen Sie Frontend- und Backend-Dienst mit einem Klick bereit – das ist die einfachste empfohlene Methode.

1. Datei `docker-compose.yml` erstellen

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

2. Dienste starten

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Administratorpasswort (Benutzername: admin, Passwort: admin123).</span>**

3. Auf die Dienste zugreifen

Frontend: `http://your-server-ip:80`
Backend: `http://your-server-ip:8787`

### Docker Compose aktualisieren

Wenn Sie auf eine neue Version aktualisieren möchten:

1. Neueste Images herunterladen

   ```bash
   docker-compose pull
   ```

2. Container mit den neuen Images neu erstellen (Datenvolumes bleiben erhalten)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Tipp: Bei Konfigurationsänderungen sollten Sie ggf. Daten sichern und die Datei docker-compose.yml anpassen</span>**

### Beispiel für einen Nginx-Reverse-Proxy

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

**<span style="color:red">⚠️ Sicherheitstipp: Es wird empfohlen, HTTPS und einen Reverse-Proxy (wie Nginx) einzurichten, um die Sicherheit zu erhöhen.</span>**

</details>

<details>
<summary><b>👉 Anleitung zur S3-CORS-Konfiguration</b></summary>

## R2-API-Abruf und Cross-Origin-Konfiguration

1. Melden Sie sich im Cloudflare Dashboard an
2. Klicken Sie auf R2 Storage und erstellen Sie einen Bucket.
3. API-Token erstellen
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Speichern Sie alle Daten nach der Erstellung; Sie benötigen sie später
5. Cross-Origin-Regeln konfigurieren: Klicken Sie auf den entsprechenden Bucket, öffnen Sie Settings und bearbeiten Sie die CORS-Richtlinie wie folgt:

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

## B2-API-Abruf und Cross-Origin-Konfiguration

1. Falls Sie noch kein B2-Konto haben, [registrieren](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) Sie sich zuerst und erstellen Sie dann einen Bucket.
   ![B2賬號註冊](./images/B2/B2-1.png)
2. Klicken Sie in der Seitenleiste auf Application Key, dann auf Create Key und folgen Sie der Abbildung.
   ![B2key](./images/B2/B2-2.png)
3. B2-Cross-Origin konfigurieren; die B2-CORS-Konfiguration ist etwas komplexer, bitte beachten
   ![B2cors](./images/B2/B2-3.png)
4. Sie können zunächst Option 1 oder 2 testen und auf der Upload-Seite prüfen, ob der Upload klappt. Wenn in der F12-Konsole Cross-Origin-Fehler erscheinen, verwenden Sie Option 3. Für eine dauerhafte Lösung nutzen Sie direkt Option 3.

   ![B21](./images/B2/B2-4.png)

Da sich Option 3 nicht im Panel einstellen lässt, müssen Sie sie manuell über das [B2-CLI-Tool](https://www.backblaze.com/docs/cloud-storage-command-line-tools) konfigurieren. Weitere Details finden Sie unter: "https://docs.cloudreve.org/zh/usage/storage/b2".

Geben Sie nach dem Herunterladen im entsprechenden Download-Verzeichnis in CMD folgende Befehle ein:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows-Konfiguration: Verwenden Sie `.\b2-windows.exe xxx`,
die Python-CLI funktioniert entsprechend:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudHarbor\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Ersetzen Sie `<bucketName>` durch Ihren Bucket-Namen. Bei `allowedOrigins` können Sie die erlaubten Ursprünge nach Bedarf einschränken; hier sind alle erlaubt.

5. Cross-Origin-Konfiguration abgeschlossen

## MinIO-API-Zugriff und Cross-Origin-Konfiguration

1. **MinIO-Server bereitstellen**

   Verwenden Sie die folgende Docker-Compose-Konfiguration (Referenz), um MinIO schnell bereitzustellen:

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

   Führen Sie `docker-compose up -d` aus, um den Dienst zu starten.

2. **Reverse-Proxy konfigurieren (Referenz)**

   Damit MinIO – insbesondere die Dateivorschau – korrekt funktioniert, muss der Reverse-Proxy sauber konfiguriert werden. Empfohlene OpenResty/Nginx-Einstellungen:

   **MinIO S3-API-Reverse-Proxy (minio.example.com)**:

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

   **MinIO-Konsole-Reverse-Proxy (console.example.com)**:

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

3. **Konsole öffnen, um Buckets und Access Keys zu erstellen**

   Ausführliche Konfigurationshinweise finden Sie in der offiziellen Dokumentation:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Zusätzliche Konfiguration (Optional)**

   Die erlaubten Ursprünge müssen Ihre Frontend-Domain enthalten.  
   ![minio-2](./images/minio-2.png)

5. **MinIO in CloudHarbor konfigurieren**

    - Im CloudHarbor-Admin-Panel anmelden
    - Zu „S3 Storage Settings“ → „Add Storage Configuration“ wechseln
    - Als Anbieter „Other S3-compatible service“ auswählen
    - Angaben eintragen:
        - Name: Benutzerdefinierter Name
        - Endpoint URL: MinIO-Dienst-URL (z. B. `https://minio.example.com`)
        - Bucket Name: Vorab erstellter Bucket
        - Access Key ID: Ihr Access Key
        - Secret Key: Ihr Secret Key
        - Region: Leer lassen
        - Path-Style Access: MUSS AKTIVIERT SEIN!
    - Zum Prüfen auf „Test Connection“ klicken
    - Einstellungen speichern

6. **Fehlerbehebung**

    - **Hinweis**: Wenn Sie das Cloudflare-CDN verwenden, müssen Sie ggf. `proxy_set_header Accept-Encoding "identity"` hinzufügen und Caching-Effekte berücksichtigen. Es wird empfohlen, nur die DNS-Auflösung zu nutzen.
    - **403-Fehler**: Stellen Sie sicher, dass der Reverse-Proxy `proxy_cache off` und `proxy_buffering off` enthält
    - **Vorschauprobleme**: Prüfen Sie, ob `MINIO_SERVER_URL` und `MINIO_BROWSER_REDIRECT_URL` korrekt gesetzt sind
    - **Upload-Fehler**: Überprüfen Sie die CORS-Einstellungen; die erlaubten Ursprünge müssen die Frontend-Domain enthalten
    - **Konsole nicht erreichbar**: Prüfen Sie die WebSocket-Konfiguration, insbesondere `Connection "upgrade"`

## Weitere S3-Konfigurationen folgen......

</details>

<details>
<summary><b>👉 WebDAV-Konfigurationsanleitung</b></summary>

## WebDAV-Konfigurations- und Nutzungsanleitung

CloudHarbor bietet eine einfache WebDAV-Protokollunterstützung, mit der Sie Speicherbereiche als Netzlaufwerke einbinden und Dateien bequem direkt über Dateimanager verwalten können.

### Grundlegende Informationen zum WebDAV-Dienst

- **WebDAV-Basis-URL**: `https://your-backend-domain/dav`
- **Unterstützte Authentifizierungsmethoden**:
    - Basic Authentication (Benutzername + Passwort)
- **Unterstützte Berechtigungstypen**:
    - Administratorkonten – Vollständige Zugriffsrechte
    - API-Keys – Erfordert aktivierte Mount-Berechtigung (`mount_permission`)

### Berechtigungskonfiguration

#### 1. Zugriff über Administratorkonto

Nutzen Sie Administratorkonto und Passwort für den direkten Zugriff auf den WebDAV-Dienst:

- **Benutzername**: Administrator-Benutzername
- **Passwort**: Administrator-Passwort

#### 2. Zugriff über API-Key (Empfohlen)

Für einen sichereren Zugriff empfiehlt es sich, einen dedizierten API-Key zu erstellen:

1. In der Verwaltungsoberfläche anmelden
2. Zu „API Key Management“ navigieren
3. Neuen API-Key erstellen und **sicherstellen, dass „Mount Permission“ aktiviert ist**
4. Verwendung:
    - **Benutzername**: API-Key-Wert
    - **Passwort**: Derselbe API-Key-Wert wie der Benutzername

### NGINX-Reverse-Proxy-Konfiguration

Wenn NGINX als Reverse-Proxy eingesetzt wird, muss eine spezielle WebDAV-Konfiguration ergänzt werden, damit alle WebDAV-Methoden ordnungsgemäß funktionieren:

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

### Häufige Probleme und Lösungen

1. **Verbindungsprobleme**:

    - Prüfen Sie, ob das Format der WebDAV-URL korrekt ist
    - Vergewissern Sie sich, dass die Zugangsdaten gültig sind
    - Prüfen Sie, ob der API-Key über die Mount-Berechtigung verfügt

2. **Berechtigungsfehler**:

    - Prüfen Sie, ob das Konto die erforderlichen Rechte besitzt
    - Administratorkonten sollten volle Rechte haben
    - Bei API-Keys muss die Mount-Berechtigung ausdrücklich aktiviert sein

3. **⚠️⚠️ WebDAV-Upload-Probleme**:

    - Bei Bereitstellung über Workers kann die Upload-Größe für WebDAV durch CF-CDN-Beschränkungen auf etwa 100 MB begrenzt sein, was zu einem 413-Fehler führt.
    - Bei Docker-Bereitstellungen genügt eine korrekte Nginx-Proxy-Konfiguration; jeder Upload-Modus wird unterstützt.

</details>

## 🔧 Tech-Stack

### Frontend

- **Framework**: Vue.js 3 + Vite
- **Styling**: TailwindCSS
- **Editor**: Vditor
- **Internationalisierung**: Vue-i18n
- **Diagramme**: Chart.js + Vue-chartjs

### Backend

- **Laufzeitumgebung**: Cloudflare Workers
- **Framework**: Hono
- **Datenbank**: Cloudflare D1 (SQLite)
- **Speicher**: Mehrere S3-kompatible Dienste (unterstützt R2, B2, AWS S3)
- **Authentifizierung**: JWT-Tokens + API-Keys

## 💻 Entwicklung

### API-Dokumentation

[API-Dokumentation](Api-doc.md)

[API-Dokumentation für direkten Server-Dateiupload](Api-s3_direct.md) – Ausführliche Beschreibung der Schnittstelle für den direkten Server-Dateiupload

### Lokale Entwicklungsumgebung einrichten

1. **Projekt-Repository klonen**

   ```bash
   git clone https://github.com/ozuijoy/cloudharbor.git
   cd cloudharbor
   ```

2. **Backend einrichten**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudharbor-db
   wrangler d1 execute cloudharbor-db --file=./schema.sql
   ```

3. **Frontend einrichten**

   ```bash
   cd frontend
   npm install
   ```

4. **Umgebungsvariablen konfigurieren**

    - Erstellen Sie im Verzeichnis `backend` eine Datei `wrangler.toml` für die Entwicklungs-Umgebungsvariablen
    - Konfigurieren Sie im Verzeichnis `frontend` die Datei `.env.development` für die Frontend-Umgebungsvariablen

5. **Entwicklungsserver starten**

   ```bash
   # Backend
   cd backend
   npm run dev

   # Frontend (in another terminal)
   cd frontend
   npm run dev
   ```

### Projektstruktur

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

### Eigener Docker-Build

Wenn Sie Docker-Images anpassen oder während der Entwicklung debuggen möchten, können Sie die Images wie folgt manuell bauen:

1. **Backend-Image bauen**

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

2. **Frontend-Image bauen**

   ```bash
   # Execute in the project root directory
   docker build -t cloudharbor-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudharbor-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudharbor-frontend:custom
   ```

3. **Docker Compose für die Entwicklungsumgebung**

   Erstellen Sie eine Datei `docker-compose.dev.yml`:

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

   Entwicklungsumgebung starten:

   ```bash
   docker-compose -f docker-compose.yml up --build
   ```

## 📄 Lizenz

Apache License 2.0

Dieses Projekt steht unter der Apache License 2.0 – Details finden Sie in der Datei [LICENSE](LICENSE).

## ❤️ Beiträge
- **Mitwirkende**: Vielen Dank an die folgenden Mitwirkenden für ihre selbstlosen Beiträge zu diesem Projekt!

  [![Contributors](https://contrib.rocks/image?repo=ozuijoy/cloudharbor)](https://github.com/ozuijoy/cloudharbor/graphs/contributors)

**Wenn Ihnen das Projekt gefällt, freuen wir uns über einen kostenlosen Stern ✨✨ – vielen Dank!**
