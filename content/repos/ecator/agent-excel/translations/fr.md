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

Un service d'API HTTP local accompagné d'un client CLI léger, conçu pour contrôler Microsoft Excel via des API RESTful et spécialement adapté aux agents IA.

L'architecture est présentée ci-dessous :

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

## Philosophie de conception : Ce que vous voyez est ce que l'IA voit

AgentExcel repose sur le principe d'une collaboration fluide et en temps réel entre l'humain et l'IA sur des feuilles de calcul actives :

- **Instance Excel partagée** : L'IA opère directement dans le même processus Excel et les mêmes classeurs actifs sur lesquels vous travaillez, éliminant les copies déconnectées en arrière-plan ou les problèmes de synchronisation de fichiers.
- **Transparence visuelle (`Visible = true`)** : En fonctionnant délibérément avec `Visible = true`, vous pouvez observer visuellement chaque action que l'IA effectue dans Excel en temps réel. Cela garantit une transparence totale, un retour instantané et vous permet d'intervenir ou de reprendre la main à tout moment.

## Installation

Veuillez télécharger [use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) et l'extraire dans le dossier skills de votre agent (par ex. `.agents/skills`).
Une fois installé, vous pouvez poser à votre agent des questions telles que :
```
What workbooks are currently open?
```

## Fonctionnalités principales

- **Contrôle haute fréquence** : Permet aux agents IA de lire et d'écrire à très grande vitesse dans les feuilles Excel actuellement ouvertes et manipulées par l'utilisateur.
- **Architecture Client-Daemon** :
  - **Daemon** : Un service persistant en arrière-plan qui conserve durablement les handles d'objets COM Excel et expose des endpoints HTTP locaux.
  - **Client** : Un déclencheur CLI léger pour démarrer, arrêter ou vérifier l'état du daemon.
- **Sécurité COM** : Met l'accent sur l'attachement aux instances Excel existantes et la prévention des fuites mémoire ou des processus zombies.
- **Libération sur inactivité** : Libère automatiquement l'instance COM Excel après 5 minutes d'inactivité (aucune requête Excel). Avant la libération, si aucun classeur n'est ouvert, il ferme également le processus Excel. Cela empêche des processus Excel zombies de tourner indéfiniment en arrière-plan et de bloquer l'arrêt du système.

## Stack technique

- **Langage/Framework** : C# 13 / .NET 10 (plateforme Windows uniquement)
- **Framework** : ASP.NET Core Minimal APIs
- **Dépendance** : Microsoft Office Excel COM Interop

## Démarrage rapide

### Gestion du cycle de vie via CLI

**Démarrer le service** (exécute le daemon silencieusement en arrière-plan) :
```powershell
AgentExcel.exe start
```

**Vérifier l'état** :
```powershell
AgentExcel.exe status
```

**Arrêter le service** :
```powershell
AgentExcel.exe stop
```

**Afficher la documentation de l'API** :
```powershell
AgentExcel.exe api
```
> Veuillez consulter [SKILL.md](skills/use-agent-excel/SKILL.md) pour les détails d'utilisation de l'API.

## Guide du développeur

Pour les directives détaillées, les normes de style de code et les règles de gestion de la mémoire COM, veuillez consulter [AGENTS.md](AGENTS.md).

### Scripts de développement

Le projet inclut des scripts PowerShell dans le répertoire `scripts/` pour automatiser les tâches courantes de développement :

*   **`build.ps1`** : Arrête tout daemon exécuté en arrière-plan afin d'éviter les verrous de fichiers, puis compile la solution.
*   **`cli.ps1`** : Un wrapper pour exécuter les commandes CLI d'`AgentExcel.exe`. Il recompile automatiquement le projet si des fichiers source ont été mis à jour.
*   **`format.ps1`** : Formate les fichiers source C# avec `dotnet format`.
*   **`publish.ps1`** : Publie le projet en tant qu'exécutable autonome en fichier unique dans `skills/use-agent-excel/bin/`.
*   **`start.ps1`** : Démarre le serveur daemon sur le port `4869` via le wrapper CLI.
*   **`stop.ps1`** : Arrête proprement le serveur daemon en cours d'exécution.
*   **`test.ps1`** : Vérifie que Microsoft Excel est en cours d'exécution (le lance si nécessaire) et exécute les tests unitaires/d'intégration avec `dotnet test`. Vous pouvez passer des arguments supplémentaires (par ex. `--filter`).
*   **`version.ps1 <version>`** : Met à jour le numéro de version dans `AgentExcel.csproj` et dans le manifeste de skill `SKILL.md`.

### Publier une nouvelle version

Suivez ces étapes pour publier une nouvelle version d'AgentExcel :

1.  Mettez à jour le numéro de version dans tout le dépôt à l'aide du script de gestion de version :
```powershell
.\scripts\version.ps1 x.y.z
```
2.  Publiez dans le dossier des skills :
```powershell
.\scripts\publish.ps1
```
3.  Indexez les modifications :
```powershell
git add .
```
4.  Commitez les modifications (par ex. avec un message de commit conventionnel) :
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  Créez un tag Git pour la nouvelle version :
```powershell
git tag vx.y.z
```
6.  Poussez le commit et le tag vers le dépôt distant :
```powershell
git push
git push --tags
```
