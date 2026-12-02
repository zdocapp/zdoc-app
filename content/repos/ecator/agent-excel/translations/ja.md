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

AI エージェント向けに設計された、RESTful API 経由で Microsoft Excel を操作するためのローカル HTTP API サービスおよび軽量 CLI クライアントです。

アーキテクチャは以下のとおりです：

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

## 設計思想：What You See Is What AI Sees

AgentExcel は、ライブのスプレッドシート上で人間と AI がシームレスにリアルタイム協調作業を行うという原則に基づいて構築されています：

- **共有 Excel インスタンス**：AI はユーザーが作業しているのと同じ Excel プロセスおよびアクティブなワークブック内で直接動作するため、切り離されたバックグラウンドコピーやファイル同期の問題を排除します。
- **視覚的透明性（`Visible = true`）**：意図的に `Visible = true` で動作させることで、AI が Excel 上で行うすべての操作をリアルタイムで視覚的に確認できます。これにより完全な透明性と即時フィードバックが得られ、いつでもシームレスに介入したり操作を引き継いだりできます。

## インストール

[use-agent-excel.zip](https://github.com/ecator/agent-excel/releases/latest) をダウンロードし、エージェントの skills フォルダ（例：`.agents/skills`）に展開してください。
インストール後、エージェントに次のような質問ができます：
```
What workbooks are currently open?
```

## コア機能

- **高頻度制御**：AI エージェントが、現在ユーザーが開いて操作している Excel シートを超高速に読み書きできます。
- **クライアント・デーモンアーキテクチャ**：
  - **デーモン**：Excel COM オブジェクトハンドルを長期間保持し、ローカル HTTP エンドポイントを公開する常駐バックグラウンドサービス。
  - **クライアント**：デーモンの起動、停止、ステータス確認を行う軽量 CLI トリガー。
- **COM 安全性**：既存の Excel インスタンスへのアタッチと、メモリリークやゾンビプロセスの防止を重視しています。
- **非アクティブ時の解放**：5 分間操作がない（Excel リクエストがない）場合、Excel COM インスタンスを自動的に解放します。解放前にワークブックが開かれていなければ、Excel プロセスも終了します。これにより、バックグラウンドでゾンビ Excel プロセスが無限に動き続けてシステムシャットダウンを妨げるのを防ぎます。

## 技術スタック

- **言語/フレームワーク**：C# 13 / .NET 10（Windows プラットフォーム専用）
- **フレームワーク**：ASP.NET Core Minimal APIs
- **依存関係**：Microsoft Office Excel COM Interop

## クイックスタート

### CLI ライフサイクル管理

**サービスを起動**（バックグラウンドでデーモンをサイレント実行）：
```powershell
AgentExcel.exe start
```

**ステータスを確認**：
```powershell
AgentExcel.exe status
```

**サービスを停止**：
```powershell
AgentExcel.exe stop
```

**API ドキュメントを表示**：
```powershell
AgentExcel.exe api
```
> API の利用詳細は [SKILL.md](skills/use-agent-excel/SKILL.md) をご覧ください。

## 開発者ガイド

詳細なガイドライン、コードスタイル規約、COM メモリ管理ルールについては、[AGENTS.md](AGENTS.md) を参照してください。

### 開発スクリプト

本プロジェクトには、一般的な開発タスクを自動化するための PowerShell スクリプトが `scripts/` ディレクトリに含まれています：

*   **`build.ps1`**：ファイルロックを防ぐため実行中のバックグラウンドデーモンを停止してからソリューションをビルドします。
*   **`cli.ps1`**：`AgentExcel.exe` CLI コマンドを実行するためのラッパーです。ソースファイルが更新されている場合は自動的にプロジェクトを再ビルドします。
*   **`format.ps1`**：`dotnet format` を使用して C# ソースファイルをフォーマットします。
*   **`publish.ps1`**：自己完結型の単一ファイル実行形式として `skills/use-agent-excel/bin/` にプロジェクトを発行します。
*   **`start.ps1`**：CLI ラッパー経由でポート `4869` 上にデーモンサーバーを起動します。
*   **`stop.ps1`**：実行中のデーモンサーバーを正常に停止します。
*   **`test.ps1`**：Microsoft Excel が起動していることを確認し（必要なら起動）、`dotnet test` で単体/統合テストを実行します。追加の引数（例：`--filter`）を渡すこともできます。
*   **`version.ps1 <version>`**：`AgentExcel.csproj` およびスキルマニフェスト `SKILL.md` のバージョン番号を更新します。

### 新しいバージョンのリリース

AgentExcel の新しいバージョンをリリースするには、以下の手順に従ってください：

1.  バージョニングスクリプトを使ってリポジトリ全体のバージョン番号を更新します：
```powershell
.\scripts\version.ps1 x.y.z
```
2.  スキルフォルダへ発行します：
```powershell
.\scripts\publish.ps1
```
3.  変更をステージングします：
```powershell
git add .
```
4.  変更をコミットします（例：Conventional Commits 形式のメッセージを使用）：
```powershell
git commit -m "chore: bump version to x.y.z"
```
5.  新しいバージョン用の Git タグを作成します：
```powershell
git tag vx.y.z
```
6.  コミットとタグをリモートリポジトリへプッシュします：
```powershell
git push
git push --tags
```
