# CloudPaste 📋

<div align="center">
    <p>
    <a href="README_CN.md">中文</a> | <a href="README.md">English</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=es">Español</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=fr">français</a> |
    <a href="https://www.readme-i18n.com/ling-drag0n/CloudPaste?lang=ja">日本語</a>
    </p>
    <img width="100" height="100" src="https://img.icons8.com/dusk/100/paste.png" alt="paste"/>
    <h3>🌩️ Serverless-Tool für Dateiverwaltung und Markdown-Sharing, unterstützt Multi-Storage-Aggregation, Online-Vorschau für 30+ Dateiformate und WebDAV-Einbindung</h3>
</div>

<div align="center">
    <a href="https://deepwiki.com/ling-drag0n/CloudPaste"><img src="https://deepwiki.com/badge.svg" alt="Ask DeepWiki"></a>
    <a href="./LICENSE"><img src="https://img.shields.io/badge/license-Apache%202.0-blue.svg" alt="License"></a>
    <a href="https://github.com/ling-drag0n/CloudPaste/stargazers"><img src="https://img.shields.io/github/stars/ling-drag0n/CloudPaste.svg" alt="GitHub Stars"></a>
    <a href="https://www.cloudflare.com/"><img src="https://img.shields.io/badge/Powered%20by-Cloudflare-F38020?logo=cloudflare" alt="Powered by Cloudflare"></a>
    <a href="https://hub.docker.com/r/dragon730/cloudpaste-backend"><img src="https://img.shields.io/docker/pulls/dragon730/cloudpaste-backend.svg" alt="Docker Pulls"></a>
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

- **Edge Computing**: Basiert auf Cloudflare Workers, WorkFlow und D1-Datenbank mit über 300 globalen Knoten für schnelle Antworten in der Nähe
- **Keine Wartung**: Keine Serververwaltung erforderlich, automatische Skalierung, nutzungsbasierte Abrechnung pro Anfrage
- **Integrierte Bereitstellung**: Frontend und Backend im selben Worker gebündelt, spart Zeit und Aufwand
- **Getrennte Bereitstellung**: Optionale Trennung von Frontend und Backend, flexibel an persönliche Anforderungen anpassbar

### Multi-Storage-Unterstützung

- **S3-kompatibel**: Cloudflare R2, Backblaze B2, AWS S3, Alibaba Cloud OSS, Tencent Cloud COS, MinIO usw.
- **Cloud-Speicher-Integration**: WebDAV, OneDrive, Google Drive, Telegram, Discord Bot, HuggingFace Database, GitHub API/Releases (nur Lesezugriff) usw.
- **Lokaler Speicher**: Docker-Bereitstellung unterstützt das lokale Dateisystem
- **Intelligenter Upload**: Vorsignierter Direkt-Upload im Frontend + Streaming-Upload + fortsetzbarer Chunk-Upload mit Echtzeit-Fortschrittsanzeige zur Minimierung von CF-Limits
- **Dateivorschau**: Direkte Vorschau für 30+ Formate (Bilder, Videos, Audio, PDF, Office, Code, E-Books usw.), weitere Formate können über externes IFrame-Embedding mit [KKFileview](https://github.com/kekingcn/kkFileView) angezeigt werden
- **Geplante Aufgaben**: Unterstützung automatisierter Aufgaben wie Bereinigung von Upload-Sitzungen, Speichersynchronisierung, Neuaufbau des Suchindex usw.
- **Einheitliche Verwaltung**: Visuelle Konfiguration für mehrere Speicher, flexibler Wechsel der Standard-Speicherquelle

### Leistungsstarker Markdown-Editor

- **Vditor-Integration**: Unterstützung für GitHub-Markdown, mathematische Formeln, Flussdiagramme und Mindmaps
- **Echtzeit-Vorschau**: WYSIWYG-Bearbeitungserlebnis
- **Multi-Format-Export**: Ein-Klick-Export nach PDF, HTML, PNG, Word
- **Sicheres Teilen**: Passwortschutz, Ablaufzeit, Begrenzung der Zugriffsanzahl
- **Direkte Raw-Links**: Ähnlich wie GitHub Raw, geeignet zum Hosten von Konfigurationsdateien

### WebDAV-Protokollunterstützung

- **Standardprotokoll**: Unterstützt das Einbinden als Netzlaufwerk mit jedem WebDAV-Client
- **Vollständige Operationen**: Verzeichniserstellung, Datei-Upload, Löschen, Umbenennen, Verschieben
- **Berechtigungskontrolle**: API-Key-Autorisierung, feingranulare Zugriffskontrolle
- **Cache-Optimierung**: Konfigurierbare TTL zur Reduzierung von Upstream-Anfragen

### Flexible Berechtigungsverwaltung

- **API-Keys**: Erstellung von Lese-/Schreib-Keys mit mehreren Berechtigungen, gebunden an bestimmte Speicherpfade
- **Zeitsteuerung**: Benutzerdefinierte Gültigkeitsdauer, automatischer Ablauf und manueller Widerruf
- **JWT-Authentifizierung**: Sicheres Administrator-Authentifizierungssystem
- **PWA-Unterstützung**: Als Desktop-Anwendung installierbar, offline nutzbar

### Mehrere Bereitstellungsmethoden

- **Automatische Bereitstellung**: Ein-Klick-Bereitstellung über GitHub Actions, unterstützt automatische Auslösung
- **Manuelle Bereitstellung**: Wrangler-CLI-Bereitstellung, flexibel und kontrollierbar
- **Docker-Bereitstellung**: Frontend- und Backend-Images + Docker Compose Ein-Klick-Start
- **Multi-Plattform**: Unterstützt Cloudflare, Vercel, ClawCloud, HuggingFace usw.

## 🚀 Bereitstellungsanleitung

### Voraussetzungen

Stellen Sie vor Beginn der Bereitstellung sicher, dass Sie Folgendes vorbereitet haben:

- [ ] [Cloudflare](https://dash.cloudflare.com)-Konto (erforderlich)
- [ ] Bei Verwendung von R2: **Cloudflare R2**-Dienst aktivieren und einen Bucket erstellen (Zahlungsmethode erforderlich)
- [ ] Bei Verwendung von Vercel: Ein [Vercel](https://vercel.com)-Konto registrieren
- [ ] Konfigurationsinformationen für andere S3-Speicherdienste:
    - `S3_ACCESS_KEY_ID`
    - `S3_SECRET_ACCESS_KEY`
    - `S3_BUCKET_NAME`
    - `S3_ENDPOINT`

**Das folgende Tutorial ist möglicherweise veraltet. Genauere Details finden Sie in der: [Cloudpaste Online-Bereitstellungsdokumentation](https://doc.cloudpaste.qzz.io)**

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
- [ClawCloud CloudPaste Deployment Tutorial](#ClawCloud-CloudPaste-Deployment-Tutorial)

---

## Automatisierte Bereitstellung per Action

Mit GitHub Actions lässt sich Ihre Anwendung nach dem Code-Push automatisch bereitstellen. CloudPaste bietet zwei Bereitstellungsarchitekturen zur Auswahl.

### Auswahl der Bereitstellungsarchitektur

#### 🔄 Einheitliche Bereitstellung (empfohlen)

**Frontend und Backend werden auf demselben Cloudflare Worker bereitgestellt**

✨ **Vorteile:**
- **Same Origin** – Keine CORS-Probleme, einfachere Konfiguration
- **Geringere Kosten** – Navigationsanfragen sind kostenlos, über 60 % Kostenersparnis im Vergleich zur getrennten Bereitstellung
- **Einfachere Bereitstellung** – Frontend und Backend in einem Schritt bereitstellen, keine Verwaltung mehrerer Dienste nötig
- **Bessere Leistung** – Frontend und Backend auf demselben Worker, schnellere Reaktionszeit

#### 🔀 Getrennte Bereitstellung

**Backend auf Cloudflare Workers bereitgestellt, Frontend auf Cloudflare Pages bereitgestellt**

✨ **Vorteile:**
- **Flexible Verwaltung** – Unabhängige Bereitstellung ohne gegenseitige Beeinflussung
- **Team-Zusammenarbeit** – Frontend und Backend können von unterschiedlichen Teams gepflegt werden
- **Skalierbarkeit** – Frontend kann problemlos auf andere Plattformen (z. B. Vercel) wechseln

---

### GitHub-Repository konfigurieren

#### 1️⃣ Repository forken oder klonen

Repository besuchen und forken: [https://github.com/ling-drag0n/CloudPaste](https://github.com/ling-drag0n/CloudPaste)

#### 2️⃣ GitHub Secrets konfigurieren

Gehen Sie in den Einstellungen Ihres GitHub-Repositorys zu: **Settings** → **Secrets and variables** → **Actions** → **New repository secret**

Fügen Sie die folgenden Secrets hinzu:

| Secret-Name             | Erforderlich | Zweck                                                                               |
| ----------------------- | -------- | ------------------------------------------------------------------------------------- |
| `CLOUDFLARE_API_TOKEN`  | ✅       | Cloudflare-API-Token (erfordert Workers-, D1- und Pages-Berechtigungen)                                      |
| `CLOUDFLARE_ACCOUNT_ID` | ✅       | Cloudflare-Account-ID                                                                                   |
| `ENCRYPTION_SECRET`     | ❌       | Schlüssel zum Verschlüsseln sensibler Daten (wird automatisch generiert, falls nicht angegeben)                              |
| `ACTIONS_VAR_TOKEN`     | ✅       | GitHub-Token für das Bereitstellungs-Kontrollpanel (nur erforderlich, wenn das Kontrollpanel genutzt wird, sonst überspringen) |

#### 3️⃣ Cloudflare-API-Token abrufen

**API-Token erstellen:**

1. Besuchen Sie [Cloudflare API Tokens](https://dash.cloudflare.com/profile/api-tokens)
2. Klicken Sie auf **Create Token**
3. Wählen Sie die Vorlage **Edit Cloudflare Workers**
4. **Zusätzliche Berechtigungen hinzufügen**:
    - Account → **D1** → **Edit**
    - Account → **Cloudflare Pages** → **Edit** (bei getrennter Bereitstellung)
5. Klicken Sie auf **Continue to summary** → **Create Token**
6. **Token kopieren** und in den GitHub Secrets speichern

![D1 Permission](./images/D1.png)

**Account-ID abrufen:**

1. Besuchen Sie das [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Suchen Sie **Account ID** in der rechten Seitenleiste
3. Zum Kopieren anklicken und in den GitHub Secrets speichern

#### 4️⃣ (Optional) Bereitstellungs-Kontrollpanel konfigurieren

Wenn Sie das visuelle Kontrollpanel zur Verwaltung der Auto-Bereitstellungsschalter nutzen möchten, ist eine zusätzliche Konfiguration erforderlich:

**GitHub Personal Access Token erstellen:**

1. Besuchen Sie die [GitHub-Token-Einstellungen](https://github.com/settings/tokens)
2. Klicken Sie auf **Generate new token** → **Generate new token (classic)**
3. Token-Namen festlegen (z. B. `CloudPaste Deployment Control`)
4. Berechtigungen auswählen:
    - ✅ **repo** (Vollzugriff auf Repositorys)
    - ✅ **workflow** (Workflow-Berechtigungen)
5. Klicken Sie auf **Generate token**
6. Token kopieren und als Secret `ACTIONS_VAR_TOKEN` speichern

**Kontrollpanel verwenden:**

1. Gehen Sie im Repository auf den Tab **Actions**
2. Klicken Sie in der linken Workflow-Liste auf **🎛️ Deployment Control Panel**
3. Klicken Sie rechts auf **Run workflow** → **Run workflow**
4. Wählen Sie im Popup die Bereitstellungsmethode zum Aktivieren/Deaktivieren
5. Klicken Sie auf **Run workflow**, um die Konfiguration anzuwenden
6. Nach dem Aktualisieren des Schalterstatus löst das Kontrollpanel den entsprechenden Bereitstellungs-Workflow automatisch einmalig aus (ob tatsächlich bereitgestellt wird, entscheidet der aktuelle Schalterstatus)

---

### 🔄 Anleitung zur einheitlichen Bereitstellung (empfohlen)

#### Bereitstellungsschritte

1️⃣ **GitHub Secrets konfigurieren** (siehe Konfigurationsabschnitt oben)

2️⃣ **Bereitstellungs-Workflow auslösen**

Methode 1: Manuelles Auslösen (für die erste Bereitstellung empfohlen)

- Gehen Sie im Repository auf den Tab **Actions**
- Klicken Sie links auf **Deploy SPA CF Workers[一体化部署]**
- Klicken Sie rechts auf **Run workflow** → Branch `main` auswählen → **Run workflow**

Methode 2: Automatisches Auslösen

- Aktivieren Sie über das Bereitstellungs-Kontrollpanel **SPA Unified Auto Deploy**
- Danach wird die Bereitstellung automatisch ausgelöst, wenn Code in den Verzeichnissen `frontend/` oder `backend/` auf den Branch `main` gepusht wird

> Hinweis: Wenn Sie **Deploy SPA CF Workers[一体化部署]** manuell auf der Actions-Seite ausführen, wird **unabhängig vom Auto-Deploy-Schalter immer einmal bereitgestellt**. Das automatische Verhalten (durch Push oder Kontrollpanel ausgelöst) wird weiterhin vom Schalter `SPA_DEPLOY` gesteuert.

3️⃣ **Abschluss der Bereitstellung abwarten**

Der Bereitstellungsprozess dauert etwa 3–5 Minuten. Der Workflow führt automatisch folgende Schritte aus:

- ✅ Statische Frontend-Assets bauen
- ✅ Backend-Abhängigkeiten installieren
- ✅ D1-Datenbank erstellen/überprüfen
- ✅ Datenbankschema initialisieren
- ✅ Verschlüsselungs-Secret setzen
- ✅ Auf Cloudflare Workers bereitstellen

4️⃣ **Bereitstellungs-URL abrufen**

Nach erfolgreicher Bereitstellung sehen Sie im Actions-Log eine ähnliche Ausgabe:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

Ihr CloudPaste wurde erfolgreich bereitgestellt! Besuchen Sie die obige URL, um es zu nutzen.

#### Bereitstellung abgeschlossen

**Anwendung aufrufen:** `https://cloudpaste-spa.your-account.workers.dev`

**Konfiguration nach der Bereitstellung:**

1. Die Datenbank wird beim ersten Besuch automatisch initialisiert
2. Melden Sie sich mit dem Standard-Administratorkonto an:
    - Benutzername: `admin`
    - Passwort: `admin123`
3. **⚠️ Wichtig: Ändern Sie sofort das Standard-Admin-Passwort!**
4. Konfigurieren Sie Ihren S3-kompatiblen Speicherdienst im Admin-Panel
5. (Optional) Binden Sie eine benutzerdefinierte Domain im Cloudflare Dashboard ein

**Vorteile im Überblick:**
- ✅ Gleicher Ursprung (Same Origin) für Frontend und Backend, keine CORS-Probleme
- ✅ Navigationsanfragen sind kostenlos, über 60 % Kostenersparnis
- ✅ Bereitstellung in einem Schritt, einfache Verwaltung

---

### 🔀 Anleitung zur getrennten Bereitstellung

Wenn Sie sich für die getrennte Bereitstellung entscheiden, folgen Sie diesen Schritten:

#### Backend-Bereitstellung

1️⃣ **GitHub Secrets konfigurieren** (siehe Konfigurationsabschnitt oben)

2️⃣ **Backend-Bereitstellung auslösen**

Methode 1: Manuelles Auslösen

- Gehen Sie im Repository auf den Tab **Actions**
- Klicken Sie links auf **Deploy Backend CF Workers[Worker后端分离部署]**
- Klicken Sie auf **Run workflow** → **Run workflow**

Methode 2: Automatisches Auslösen

- Aktivieren Sie über das Bereitstellungs-Kontrollpanel **Backend Separated Auto Deploy**
- Die Bereitstellung wird automatisch ausgelöst, wenn Code im Verzeichnis `backend/` gepusht wird

3️⃣ **Abschluss der Bereitstellung abwarten**

Der Workflow erledigt automatisch:

- ✅ D1-Datenbank erstellen/überprüfen
- ✅ Datenbankschema initialisieren
- ✅ Verschlüsselungs-Secret setzen
- ✅ Worker auf Cloudflare bereitstellen

4️⃣ **Backend-URL notieren**

Notieren Sie nach erfolgreicher Bereitstellung Ihre Backend-Worker-URL:
`https://cloudpaste-backend.your-account.workers.dev`

**<span style="color:red">⚠️ Wichtig: Merken Sie sich Ihre Backend-Domain, Sie benötigen sie für die Frontend-Bereitstellung!</span>**

#### Frontend-Bereitstellung

##### Cloudflare Pages

1️⃣ **Frontend-Bereitstellung auslösen**

Methode 1: Manuelles Auslösen

- Gehen Sie im Repository auf den Tab **Actions**
- Klicken Sie links auf **Deploy Frontend CF Pages[Pages前端分离部署]**
- Klicken Sie auf **Run workflow** → **Run workflow**

Methode 2: Automatisches Auslösen

- Aktivieren Sie über das Bereitstellungs-Kontrollpanel **Frontend Separated Auto Deploy**
- Die Bereitstellung wird automatisch ausgelöst, wenn Code im Verzeichnis `frontend/` gepusht wird

> Hinweis: Wenn Sie die Workflows für die **Backend**- oder **Frontend**-Bereitstellung manuell auf der Actions-Seite ausführen, wird **unabhängig vom Auto-Deploy-Schalter immer einmal bereitgestellt**. Das automatische Verhalten wird durch die Schalter `BACKEND_DEPLOY` / `FRONTEND_DEPLOY` gesteuert.

2️⃣ **Umgebungsvariablen konfigurieren**

**Erforderlicher Schritt: Nach der Frontend-Bereitstellung müssen Sie die Backend-Adresse manuell konfigurieren!**

1. Melden Sie sich im [Cloudflare Dashboard](https://dash.cloudflare.com/) an
2. Navigieren Sie zu **Pages** → **cloudpaste-frontend**
3. Klicken Sie auf **Settings** → **Environment variables**
4. Fügen Sie eine Umgebungsvariable hinzu:
    - **Name**: `VITE_BACKEND_URL`
    - **Value**: Ihre Backend-Worker-URL (z. B. `https://cloudpaste-backend.your-account.workers.dev`)
    - **Hinweis**: Kein abschließendes `/`, benutzerdefinierte Domain empfohlen

**<span style="color:red">⚠️ Muss die vollständige Backend-Domain enthalten, Format: https://xxxx.com</span>**

3️⃣ **Frontend erneut bereitstellen**

**Wichtig: Nach dem Konfigurieren der Umgebungsvariablen müssen Sie den Frontend-Workflow erneut ausführen!**

- Kehren Sie zu GitHub Actions zurück
- Lösen Sie den Workflow **Deploy Frontend CF Pages** erneut manuell aus
- Dies ist notwendig, damit die Backend-Domain-Konfiguration geladen wird

![Frontend Redeploy](./images/test-1.png)

4️⃣ **Anwendung aufrufen**

Frontend-Bereitstellungs-URL: `https://cloudpaste-frontend.pages.dev`

**<span style="color:red">⚠️ Bitte befolgen Sie die Schritte genau, sonst schlägt das Laden der Backend-Domain fehl!</span>**

##### Vercel (Alternative)

Vercel-Bereitstellungsschritte:

1. GitHub-Projekt nach dem Forken in Vercel importieren
2. Bereitstellungsparameter konfigurieren:

```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

3. Umgebungsvariablen konfigurieren:
    - Name: `VITE_BACKEND_URL`
    - Value: Ihre Backend-Worker-URL
4. Auf die Schaltfläche **Deploy** klicken, um bereitzustellen

**☝️ Wählen Sie entweder Cloudflare Pages oder Vercel**

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Admin-Passwort (Benutzername: admin, Passwort: admin123).</span>**

---

## Manuelle Bereitstellung

CloudPaste unterstützt zwei manuelle Bereitstellungsmethoden: einheitliche Bereitstellung (empfohlen) und getrennte Bereitstellung.

### 🔄 Einheitliche manuelle Bereitstellung (empfohlen)

Bei der einheitlichen Bereitstellung werden sowohl Frontend als auch Backend auf demselben Cloudflare Worker bereitgestellt, was einfachere Konfiguration und geringere Kosten bietet.

#### Schritt 1: Repository klonen

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste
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
npx wrangler d1 create cloudpaste-db
```

Notieren Sie die `database_id` aus der Ausgabe (z. B. `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`)

#### Schritt 5: Datenbank initialisieren

```bash
npx wrangler d1 execute cloudpaste-db --file=./schema.sql
```

#### Schritt 6: `wrangler.spa.toml` konfigurieren

Bearbeiten Sie die Datei `backend/wrangler.spa.toml` und passen Sie die Datenbank-ID an:

```toml
[[d1_databases]]
binding = "DB"
database_name = "cloudpaste-db"
database_id = "YOUR_DATABASE_ID"  # Replace with ID from Step 4
```

#### Schritt 7: Auf Cloudflare Workers bereitstellen

```bash
npx wrangler deploy --config wrangler.spa.toml
```

Nach erfolgreicher Bereitstellung sehen Sie Ihre Anwendungs-URL:

```
Published cloudpaste-spa (X.XX sec)
  https://cloudpaste-spa.your-account.workers.dev
```

#### Bereitstellung abgeschlossen!

**Anwendung aufrufen:** Öffnen Sie die obige URL, um CloudPaste zu nutzen

**Konfiguration nach der Bereitstellung:**
1. Die Datenbank wird beim ersten Besuch automatisch initialisiert
2. Mit dem Standard-Admin-Konto anmelden (Benutzername: `admin`, Passwort: `admin123`)
3. **⚠️ Ändern Sie sofort das Standard-Admin-Passwort!**
4. S3-kompatiblen Speicherdienst im Admin-Panel konfigurieren
5. (Optional) Benutzerdefinierte Domain im Cloudflare Dashboard binden

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Admin-Passwort.</span>**

---

### 🔀 Getrennte manuelle Bereitstellung

Wenn Sie Frontend und Backend unabhängig voneinander bereitstellen und verwalten müssen, können Sie die getrennte Bereitstellungsmethode wählen.

#### Manuelle Backend-Bereitstellung

1. Repository klonen

```bash
git clone https://github.com/ling-drag0n/CloudPaste.git
cd CloudPaste/backend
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
   npx wrangler d1 create cloudpaste-db
   ```

   Notieren Sie die Datenbank-ID aus der Ausgabe.

5. `wrangler.toml`-Konfiguration anpassen

   ```toml
   [[d1_databases]]
   binding = "DB"
   database_name = "cloudpaste-db"
   database_id = "YOUR_DATABASE_ID"
   ```

6. Worker bereitstellen

   ```bash
   npx wrangler deploy
   ```

   Notieren Sie die URL aus der Ausgabe; dies ist Ihre Backend-API-Adresse.

7. Datenbank initialisieren (automatisch)
   Rufen Sie Ihre Worker-URL auf, um die Initialisierung auszulösen:

   ```
   https://cloudpaste-backend.your-username.workers.dev
   ```

**<span style="color:red">⚠️ Wichtig: Merken Sie sich Ihre Backend-Domain, Sie benötigen sie für die Frontend-Bereitstellung!</span>**

#### Manuelle Frontend-Bereitstellung

#### Cloudflare Pages

1. Frontend-Code vorbereiten

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Umgebungsvariablen konfigurieren
   Erstellen oder bearbeiten Sie die Datei `.env.production`:

   ```
   VITE_BACKEND_URL=https://cloudpaste-backend.your-username.workers.dev
   VITE_APP_ENV=production
   VITE_ENABLE_DEVTOOLS=false
   ```

3. Frontend-Projekt bauen

   ```bash
   npm run build
   ```

   [Beim Bauen vorsichtig sein!!](https://github.com/ling-drag0n/CloudPaste/issues/6#issuecomment-2818746354)

4. Auf Cloudflare Pages bereitstellen

   **Methode 1**: Über Wrangler CLI

   ```bash
   npx wrangler pages deploy dist --project-name=cloudpaste-frontend
   ```

   **Methode 2**: Über das Cloudflare Dashboard

    1. Melden Sie sich im [Cloudflare Dashboard](https://dash.cloudflare.com/) an
    2. Wählen Sie „Pages“
    3. Klicken Sie auf „Create a project“ → „Direct Upload“
    4. Laden Sie die Dateien aus dem Verzeichnis `dist` hoch
    5. Projektnamen festlegen (z. B. „cloudpaste-frontend“)
    6. Auf „Save and Deploy“ klicken

#### Vercel

1. Frontend-Code vorbereiten

   ```bash
   cd CloudPaste/frontend
   npm install
   ```

2. Vercel CLI installieren und anmelden

   ```bash
   npm install -g vercel
   vercel login
   ```

3. Umgebungsvariablen konfigurieren, wie bei Cloudflare Pages
4. Bauen und bereitstellen

   ```bash
   vercel --prod
   ```

   Folgen Sie den Eingabeaufforderungen zur Projektkonfiguration.

---

## ClawCloud CloudPaste Bereitstellungs-Tutorial

#### 10 GB kostenloser Traffic pro Monat, nur für leichte Nutzung geeignet

###### Schritt 1:

Registrierungslink: [Claw Cloud](https://ap-northeast-1.run.claw.cloud/signin) (kein #AFF)
Keine Kreditkarte erforderlich; solange Ihr GitHub-Registrierungsdatum älter als 180 Tage ist, erhalten Sie jeden Monat 5 $ Guthaben.

###### Schritt 2:

Klicken Sie nach der Registrierung auf der Startseite auf APP Launchpad und dann oben rechts auf „create app“

![image.png](https://s2.loli.net/2025/04/21/soj5eWMhxTg1VFt.png)

###### Schritt 3:

Stellen Sie zuerst das Backend bereit, wie in der Abbildung gezeigt (nur zur Orientierung):
![image.png](https://s2.loli.net/2025/04/21/AHrMnuVyNhK6eUk.png)

Die Backend-Datenspeicherung befindet sich hier:
![image.png](https://s2.loli.net/2025/04/21/ANaoU5Y6cxPOVfw.png)

###### Schritt 4:

Danach das Frontend, wie in der Abbildung gezeigt (nur zur Orientierung):
![image.png](https://s2.loli.net/2025/04/21/kaT5Qu8ctovFdUp.png)

##### Die Bereitstellung ist abgeschlossen und einsatzbereit; benutzerdefinierte Domainnamen können bei Bedarf konfiguriert werden

</details>

<details>
<summary><b>👉 Docker-Bereitstellungsanleitung</b></summary>

### 📑 Inhaltsverzeichnis

- [Docker Command Line Deployment](#Docker-Command-Line-Deployment)
    - [Backend Docker Deployment](#Backend-Docker-Deployment)
    - [Frontend Docker Deployment](#Frontend-Docker-Deployment)
- [Docker Compose One-Click Deployment](#Docker-Compose-One-Click-Deployment)

---

## Docker-Bereitstellung über die Befehlszeile

### Backend-Docker-Bereitstellung

Das CloudPaste-Backend lässt sich schnell mit dem offiziellen Docker-Image bereitstellen.

1. Datenspeicherverzeichnis erstellen

   ```bash
   mkdir -p sql_data
   ```

2. Backend-Container starten

   ```bash
   docker run -d --name cloudpaste-backend \
     -p 8787:8787 \
     -v $(pwd)/sql_data:/data \
     -e ENCRYPTION_SECRET=your-encryption-key \
     -e NODE_ENV=production \
     dragon730/cloudpaste-backend:latest
   ```

   Notieren Sie die Bereitstellungs-URL (z. B. `http://your-server-ip:8787`), da sie für die Frontend-Bereitstellung benötigt wird.

**<span style="color:red">⚠️ Sicherheitshinweis: Achten Sie darauf, ENCRYPTION_SECRET anzupassen und sicher aufzubewahren, da dieser Schlüssel zum Verschlüsseln sensibler Daten verwendet wird.</span>**

### Frontend-Docker-Bereitstellung

Das Frontend nutzt Nginx zur Auslieferung und konfiguriert die Backend-API-Adresse beim Start.

```bash
docker run -d --name cloudpaste-frontend \
  -p 80:80 \
  -e BACKEND_URL=http://your-server-ip:8787 \
  dragon730/cloudpaste-frontend:latest
```

**<span style="color:red">⚠️ Hinweis: BACKEND_URL muss die vollständige URL enthalten (einschließlich Protokoll http:// oder https://)</span>**
**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Administratorpasswort (Benutzername: admin, Passwort: admin123).</span>**

### Docker-Image-Aktualisierung

Wenn eine neue Version des Projekts veröffentlicht wird, können Sie Ihre Docker-Bereitstellung mit diesen Schritten aktualisieren:

1. Aktuelle Images herunterladen

   ```bash
   docker pull dragon730/cloudpaste-backend:latest
   docker pull dragon730/cloudpaste-frontend:latest
   ```

2. Alte Container stoppen und entfernen

   ```bash
   docker stop cloudpaste-backend cloudpaste-frontend
   docker rm cloudpaste-backend cloudpaste-frontend
   ```

3. Neue Container mit denselben Run-Befehlen wie oben starten (Datenverzeichnis und Konfiguration bleiben erhalten)

## Docker-Compose-Ein-Klick-Bereitstellung

Mit Docker Compose können Sie sowohl Frontend- als auch Backend-Dienste mit einem Klick bereitstellen – die einfachste empfohlene Methode.

1. Eine Datei `docker-compose.yml` erstellen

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

2. Dienste starten

```bash
docker-compose up -d
```

**<span style="color:red">⚠️ Sicherheitshinweis: Bitte ändern Sie nach der Systeminitialisierung sofort das Standard-Administratorpasswort (Benutzername: admin, Passwort: admin123).</span>**

3. Auf die Dienste zugreifen

Frontend: `http://your-server-ip:80`
Backend: `http://your-server-ip:8787`

### Docker-Compose-Aktualisierung

Wenn Sie auf eine neue Version aktualisieren müssen:

1. Aktuelle Images herunterladen

   ```bash
   docker-compose pull
   ```

2. Container mit neuen Images neu erstellen (Datenvolumes bleiben erhalten)

   ```bash
   docker-compose up -d --force-recreate
   ```

**<span style="color:orange">💡 Tipp: Bei Konfigurationsänderungen müssen Sie möglicherweise Daten sichern und die Datei docker-compose.yml anpassen</span>**

### Beispiel für Nginx-Reverse-Proxy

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

**<span style="color:red">⚠️ Sicherheitshinweis: Es wird empfohlen, HTTPS und einen Reverse-Proxy (wie Nginx) zu konfigurieren, um die Sicherheit zu erhöhen.</span>**

</details>

<details>
<summary><b>👉 S3-Cross-Origin-Konfigurationsanleitung</b></summary>

## R2 API-Abruf und Cross-Origin-Konfiguration

1. Im Cloudflare Dashboard anmelden
2. Auf R2 Storage klicken und einen Bucket erstellen.
3. API-Token erstellen
   ![R2api](./images/R2/R2-api.png)
   ![R2rw](./images/R2/R2-rw.png)

4. Nach der Erstellung alle Daten speichern; Sie benötigen sie später
5. Cross-Origin-Regeln konfigurieren: auf den entsprechenden Bucket klicken, auf Settings klicken und die CORS-Richtlinie wie unten gezeigt bearbeiten:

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

## B2 API-Abruf und Cross-Origin-Konfiguration

1. Wenn Sie noch kein B2-Konto haben, [registrieren](https://www.backblaze.com/sign-up/cloud-storage?referrer=getstarted) Sie zuerst eines und erstellen dann einen Bucket.
   ![B2账号注册](./images/B2/B2-1.png)
2. Klicken Sie in der Seitenleiste auf Application Key, klicken Sie auf Create Key und folgen Sie der Abbildung.
   ![B2key](./images/B2/B2-2.png)
3. B2 Cross-Origin konfigurieren; die B2 Cross-Origin-Konfiguration ist komplexer, bitte beachten
   ![B2cors](./images/B2/B2-3.png)
4. Sie können zuerst Option 1 oder 2 ausprobieren, auf die Upload-Seite gehen und prüfen, ob der Upload funktioniert. Zeigt die F12-Konsole Cross-Origin-Fehler, verwenden Sie Option 3. Für eine dauerhafte Lösung verwenden Sie direkt Option 3.

   ![B21](./images/B2/B2-4.png)

Zur Konfiguration von Option 3: Da das Panel dies nicht konfigurieren kann, müssen Sie es manuell durch [Herunterladen des B2 CLI](https://www.backblaze.com/docs/cloud-storage-command-line-tools)-Tools einrichten. Weitere Details finden Sie unter: "https://docs.cloudreve.org/zh/usage/storage/b2".

Geben Sie nach dem Herunterladen im entsprechenden Download-Verzeichnis in der CMD folgende Befehle ein:

```txt
b2-windows.exe account authorize   //Log in to your account, following prompts to enter your keyID and applicationKey
b2-windows.exe bucket get <bucketName> //You can execute to get bucket information, replace <bucketName> with your bucket name
```

Windows-Konfiguration, verwenden Sie ".\b2-windows.exe xxx",
Python CLI wäre ähnlich:

```cmd
b2-windows.exe bucket update <bucketName> allPrivate --cors-rules "[{\"corsRuleName\":\"CloudPaste\",\"allowedOrigins\":[\"*\"],\"allowedHeaders\":[\"*\"],\"allowedOperations\":[\"b2_upload_file\",\"b2_download_file_by_name\",\"b2_download_file_by_id\",\"s3_head\",\"s3_get\",\"s3_put\",\"s3_post\",\"s3_delete\"],\"exposeHeaders\":[\"Etag\",\"content-length\",\"content-type\",\"x-bz-content-sha1\"],\"maxAgeSeconds\":3600}]"
```

Ersetzen Sie <bucketName> durch Ihren Bucket-Namen. Bei `allowedOrigins` für die Cross-Origin-Freigabe können Sie je nach Bedarf konfigurieren; hier sind alle erlaubt.

5. Cross-Origin-Konfiguration abgeschlossen

## MinIO API-Zugriff und Cross-Origin-Konfiguration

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

   Um sicherzustellen, dass MinIO – insbesondere Dateivorschauen – korrekt funktioniert, konfigurieren Sie den Reverse-Proxy ordnungsgemäß. Empfohlene OpenResty/Nginx-Einstellungen:

   **MinIO S3 API Reverse-Proxy (minio.example.com)**:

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

   **MinIO Console Reverse-Proxy (console.example.com)**:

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

3. **Konsole öffnen, um Buckets & Access Keys zu erstellen**

   Für detaillierte Konfigurationen siehe die offizielle Dokumentation:  
   https://min.io/docs/minio/container/index.html  
   CN: https://min-io.cn/docs/minio/container/index.html

   ![minio-1](./images/minio-1.png)

4. **Zusätzliche Konfiguration (optional)**

   Allowed Origins muss Ihre Frontend-Domain enthalten.  
   ![minio-2](./images/minio-2.png)

5. **MinIO in CloudPaste konfigurieren**

    - Im CloudPaste-Admin-Panel anmelden
    - Zu „S3 Storage Settings“ → „Add Storage Configuration“ gehen
    - „Other S3-compatible service“ als Anbieter wählen
    - Details eingeben:
        - Name: Benutzerdefinierter Name
        - Endpoint URL: MinIO-Service-URL (z. B. `https://minio.example.com`)
        - Bucket Name: Vorab erstellter Bucket
        - Access Key ID: Ihr Access Key
        - Secret Key: Ihr Secret Key
        - Region: Leer lassen
        - Path-Style Access: MUSS AKTIVIERT WERDEN!
    - Zum Überprüfen auf „Test Connection“ klicken
    - Einstellungen speichern

6. **Fehlerbehebung**

    - **Hinweis**: Bei Verwendung von Cloudflares CDN müssen Sie möglicherweise `proxy_set_header Accept-Encoding "identity"` hinzufügen, und es sind Caching-Probleme zu beachten. Es wird empfohlen, nur DNS-Auflösung zu verwenden.
    - **403-Fehler**: Stellen Sie sicher, dass der Reverse-Proxy `proxy_cache off` und `proxy_buffering off` enthält
    - **Vorschauprobleme**: Prüfen Sie, ob `MINIO_SERVER_URL` und `MINIO_BROWSER_REDIRECT_URL` korrekt gesetzt sind
    - **Upload-Fehler**: CORS-Einstellungen prüfen; Allowed Origins muss die Frontend-Domain enthalten
    - **Konsole nicht erreichbar**: WebSocket-Konfiguration prüfen, insbesondere `Connection "upgrade"`

## Weitere S3-bezogene Konfigurationen folgen......

</details>

<details>
<summary><b>👉 WebDAV-Konfigurationsanleitung</b></summary>

## WebDAV-Konfigurations- und Nutzungsanleitung

CloudPaste bietet einfache WebDAV-Protokollunterstützung, sodass Sie Speicherbereiche als Netzlaufwerke einbinden und Dateien bequem direkt über Dateimanager öffnen und verwalten können.

### Grundlegende Informationen zum WebDAV-Dienst

- **WebDAV-Basis-URL**: `https://your-backend-domain/dav`
- **Unterstützte Authentifizierungsmethoden**:
    - Basic-Authentifizierung (Benutzername + Passwort)
- **Unterstützte Berechtigungstypen**:
    - Administratorkonten – Volle Operationsberechtigungen
    - API-Keys – Erfordert aktivierte Mount-Berechtigung (mount_permission)

### Berechtigungskonfiguration

#### 1. Zugriff über Administratorkonto

Verwenden Sie Administratorkonto und -passwort für den direkten Zugriff auf den WebDAV-Dienst:

- **Benutzername**: Administrator-Benutzername
- **Passwort**: Administrator-Passwort

#### 2. Zugriff über API-Key (empfohlen)

Für eine sicherere Zugriffsmethode empfiehlt sich die Erstellung eines dedizierten API-Keys:

1. In der Verwaltungsoberfläche anmelden
2. Zu „API Key Management“ navigieren
3. Neuen API-Key erstellen und **sicherstellen, dass „Mount Permission“ aktiviert ist**
4. Verwendung:
    - **Benutzername**: API-Key-Wert
    - **Passwort**: Derselbe API-Key-Wert wie der Benutzername

### NGINX-Reverse-Proxy-Konfiguration

Bei Verwendung von NGINX als Reverse-Proxy muss eine spezifische WebDAV-Konfiguration hinzugefügt werden, damit alle WebDAV-Methoden ordnungsgemäß funktionieren:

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

    - Bestätigen, dass das WebDAV-URL-Format korrekt ist
    - Prüfen, ob die Authentifizierungsdaten gültig sind
    - Prüfen, ob der API-Key über die Mount-Berechtigung verfügt

2. **Berechtigungsfehler**:

    - Bestätigen, dass das Konto die erforderlichen Berechtigungen besitzt
    - Administratorkonten sollten volle Berechtigungen haben
    - Bei API-Keys muss die Mount-Berechtigung ausdrücklich aktiviert sein

3. **⚠️⚠️ WebDAV-Upload-Probleme**:

    - Die Upload-Größe für über Workers bereitgestelltes WebDAV kann durch CF-CDN-Beschränkungen auf etwa 100 MB begrenzt sein, was zu einem 413-Fehler führt.
    - Bei Docker-Bereitstellungen achten Sie einfach auf die Nginx-Proxy-Konfiguration; jeder Upload-Modus ist zulässig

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

[API-Dokumentation für direkten Server-Datei-Upload](Api-s3_direct.md) – Detaillierte Beschreibung der Schnittstelle für den direkten Server-Datei-Upload

### Lokale Entwicklungseinrichtung

1. **Projekt-Repository klonen**

   ```bash
   git clone https://github.com/ling-drag0n/cloudpaste.git
   cd cloudpaste
   ```

2. **Backend-Einrichtung**

   ```bash
   cd backend
   npm install
   # Initialize D1 database
   wrangler d1 create cloudpaste-db
   wrangler d1 execute cloudpaste-db --file=./schema.sql
   ```

3. **Frontend-Einrichtung**

   ```bash
   cd frontend
   npm install
   ```

4. **Umgebungsvariablen konfigurieren**

    - Erstellen Sie im Verzeichnis `backend` eine Datei `wrangler.toml`, um Entwicklungsumgebungsvariablen zu setzen
    - Konfigurieren Sie im Verzeichnis `frontend` die Datei `.env.development`, um Frontend-Umgebungsvariablen zu setzen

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

### Benutzerdefinierter Docker-Build

Wenn Sie Docker-Images anpassen oder während der Entwicklung debuggen möchten, können Sie die folgenden Schritte zum manuellen Bauen befolgen:

1. **Backend-Image bauen**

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

2. **Frontend-Image bauen**

   ```bash
   # Execute in the project root directory
   docker build -t cloudpaste-frontend:custom -f docker/frontend/Dockerfile .

   # Run the custom built image
   docker run -d --name cloudpaste-frontend \
     -p 80:80 \
     -e BACKEND_URL=http://localhost:8787 \
     cloudpaste-frontend:custom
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

Dieses Projekt ist unter der Apache License 2.0 lizenziert – Details siehe [LICENSE](LICENSE)-Datei.

## ❤️ Mitwirken
- **Sponsoring**: Die Pflege des Projekts ist nicht einfach. Wenn Ihnen dieses Projekt gefällt, können Sie dem Autor ein wenig Ermutigung geben. Jede Unterstützung ist meine Motivation, weiterzumachen~

  ![image.png](./images/PayQrcode.png)

  <a href="https://afdian.com/a/drag0n"><img width="200" src="https://pic1.afdiancdn.com/static/img/welcome/button-sponsorme.png" alt=""></a>

    - **Sponsoren**: Ein riesiges Dankeschön an die folgenden Sponsoren für ihre Unterstützung dieses Projekts!!

      [![Sponsors](https://afdian.730888.xyz/image)](https://afdian.com/a/drag0n)

- **Mitwirkende**: Vielen Dank an die folgenden Mitwirkenden für ihre selbstlosen Beiträge zu diesem Projekt!

  [![Contributors](https://contrib.rocks/image?repo=ling-drag0n/CloudPaste)](https://github.com/ling-drag0n/CloudPaste/graphs/contributors)

**Wenn Sie das Projekt gut finden, hoffe ich, dass Sie einen kostenlosen Stern ✨✨ vergeben können. Vielen Dank!**
